import { errorResponse, HttpError, hfFetch, isUuid } from "@/lib/hf";
import { falCancel, isFalRef } from "@/lib/free";
import { getJob, saveJob } from "@/lib/store";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!isUuid(id)) throw new HttpError(400, "ID inválido.");
    const job = await getJob(id).catch(() => null);
    // `ref` vem do navegador quando o histórico não está no servidor.
    const body = await req.json().catch(() => ({}));
    const ref: string | null = job?.ref ?? (typeof body?.ref === "string" ? body.ref : null);

    if (ref && isFalRef(ref)) {
      await falCancel(ref);
    } else if (ref) {
      throw new HttpError(400, "Gerações do Google não podem ser canceladas.");
    } else {
      const res = await hfFetch(`/requests/${id}/cancel`, { method: "POST" });
      if (res.status === 400) throw new HttpError(400, "A geração já começou e não pode mais ser cancelada.");
      if (res.status !== 202) throw new HttpError(res.status, `Não foi possível cancelar (HTTP ${res.status}).`);
    }

    if (job) await saveJob({ ...job, status: "canceled", finishedAt: Date.now() }).catch(() => {});
    return Response.json({ canceled: true });
  } catch (err) {
    return errorResponse(err);
  }
}
