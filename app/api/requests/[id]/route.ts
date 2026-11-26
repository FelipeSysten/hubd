import { errorResponse, HttpError, hfJson, isUuid } from "@/lib/hf";
import { checkVideo } from "@/lib/google";
import { falCheck, isFalRef } from "@/lib/free";
import { applyStatus, type HfStatus } from "@/lib/jobs";
import { TERMINAL } from "@/lib/models";
import { getJob, saveJob } from "@/lib/store";

// Ao terminar, a mídia do Veo e da fal.ai é baixada e copiada para o storage dentro desta requisição.
export const maxDuration = 60;

/** Consulta gerações com `ref`: operação do Veo ("models/...") ou fila da fal.ai ("fal:..."). */
async function checkRef(id: string, ref: string): Promise<HfStatus> {
  if (isFalRef(ref)) {
    const r = await falCheck(ref);
    if (!r.done) return { status: r.queued ? "queued" : "in_progress", request_id: id };
    if (!r.ok) return { status: r.status, request_id: id, error: r.error };
    return { status: "completed", request_id: id, images: r.images?.map((url) => ({ url })), video: r.video ? { url: r.video } : undefined };
  }
  const r = await checkVideo(ref);
  if (!r.done) return { status: "in_progress", request_id: id };
  return r.ok ? { status: "completed", request_id: id, video: { url: r.url } } : { status: r.status, request_id: id, error: r.error };
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!isUuid(id)) throw new HttpError(400, "ID inválido.");
    const job = await getJob(id).catch(() => null);
    // `ref` vem do navegador quando o histórico não está no servidor.
    const ref = job?.ref ?? new URL(req.url).searchParams.get("ref");

    // Veo/fal já finalizado e gravado: não consulta (nem copia a mídia) de novo.
    if (job?.ref && TERMINAL.includes(job.status)) {
      return Response.json({
        status: job.status,
        request_id: id,
        images: job.images?.map((url) => ({ url })),
        video: job.video ? { url: job.video } : undefined,
        error: job.error,
      } satisfies HfStatus);
    }

    const status: HfStatus = ref ? await checkRef(id, ref) : await hfJson<HfStatus>(`/requests/${id}/status`);

    // Mantém o histórico do servidor em dia (status final, URLs dos resultados).
    try {
      if (job && (job.status !== status.status || (!job.video && status.video) || (!job.images?.length && status.images?.length))) {
        const next = applyStatus(job, status);
        await saveJob(ref && status.status !== "completed" && status.status !== "in_progress" && status.status !== "queued" ? { ...next, usd: null } : next);
      }
    } catch (e) {
      console.error("Falha ao atualizar histórico:", e instanceof Error ? e.message : e);
    }

    return Response.json(status);
  } catch (err) {
    return errorResponse(err);
  }
}
