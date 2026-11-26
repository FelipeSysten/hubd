import "server-only";
import { HttpError, storeBytes } from "./hf";

// Integração com APIs de IA grátis (ou com créditos grátis). Chaves só no servidor.
// - Pollinations: Classic API sem chave (image.pollinations.ai); com POLLINATIONS_API_KEY, gen.pollinations.ai.
//   Docs: https://gen.pollinations.ai/docs · catálogo: https://gen.pollinations.ai/image/models
// - Cloudflare Workers AI: CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN (10 mil Neurons grátis por dia).
//   Docs: https://developers.cloudflare.com/workers-ai/models/
// - fal.ai: FAL_KEY, fila assíncrona (https://fal.ai/docs/model-apis/model-endpoints/queue).
// As mídias geradas são copiadas para o storage da Higgsfield, como as do Google.

export const pollinationsKey = () => process.env.POLLINATIONS_API_KEY?.trim() || null;
export const cloudflareConfigured = () => !!(process.env.CLOUDFLARE_ACCOUNT_ID?.trim() && process.env.CLOUDFLARE_API_TOKEN?.trim());
export const falConfigured = () => !!process.env.FAL_KEY?.trim();

export type FreeImageResult = { ok: true; urls: string[] } | { ok: false; status: "nsfw" | "failed"; error: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const SAFETY = /safety|nsfw|blocked|moderat|content policy|flagged/i;

function promptOf(input: Record<string, unknown>): string {
  const prompt = String(input.prompt ?? "").trim();
  if (!prompt) throw new HttpError(400, "prompt: obrigatório.");
  return prompt.slice(0, 2000);
}

/** Largura e altura para a proporção, com o lado maior em `longSide` (múltiplos de 16). */
export function dimensions(aspect: unknown, longSide: number): { width: number; height: number } {
  const [w, h] = String(aspect ?? "1:1")
    .split(":")
    .map(Number);
  const ratio = w > 0 && h > 0 ? w / h : 1;
  const round = (n: number) => Math.max(256, Math.round(n / 16) * 16);
  return ratio >= 1 ? { width: round(longSide), height: round(longSide / ratio) } : { width: round(longSide * ratio), height: round(longSide) };
}

const longSideFor = (resolution: unknown) => (String(resolution).toUpperCase() === "2K" ? 2048 : 1024);
const randomSeed = () => Math.floor(Math.random() * 2_147_483_647);

/** Detecta o tipo pela assinatura dos bytes (as APIs nem sempre mandam content-type). */
function sniffImage(bytes: Uint8Array): string {
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return "image/png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "image/jpeg";
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[8] === 0x57) return "image/webp";
  return "image/png";
}

async function readError(res: Response): Promise<string> {
  const text = await res.text().catch(() => "");
  try {
    const data = JSON.parse(text);
    const e = data?.error ?? data?.errors?.[0] ?? data?.detail ?? data;
    if (typeof e === "string") return e;
    if (Array.isArray(e)) return e.map((d) => d?.msg ?? d?.message ?? JSON.stringify(d)).join("; ");
    if (typeof e?.message === "string") return e.message;
  } catch {
    // texto puro
  }
  return text.slice(0, 300) || `HTTP ${res.status}`;
}

// ---------- Pollinations ----------

const CLASSIC_URL = "https://image.pollinations.ai/prompt/";
const GEN_URL = "https://gen.pollinations.ai/image/";

/** Gera uma imagem na Pollinations (síncrono). `model` = "classic" ou um id do catálogo gen. */
export async function pollinationsImage(model: string, input: Record<string, unknown>): Promise<FreeImageResult> {
  const prompt = promptOf(input);
  const seed = randomSeed();

  if (model === "classic") {
    // Classic API: grátis e sem chave, até 768×768, uma requisição por vez. Responde 503/429 quando lota.
    const { width, height } = dimensions(input.aspect_ratio, 768);
    const url = `${CLASSIC_URL}${encodeURIComponent(prompt)}?width=${width}&height=${height}&seed=${seed}&nologo=true`;
    let res: Response | null = null;
    for (const wait of [0, 10_000, 15_000, 20_000]) {
      if (wait) await sleep(wait);
      res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(60_000) });
      if (res.status !== 503 && res.status !== 429) break;
    }
    return pollinationsResult(res!, true);
  }

  const key = pollinationsKey();
  if (!key) throw new HttpError(503, "POLLINATIONS_API_KEY não configurada no servidor (crie uma chave grátis em enter.pollinations.ai).");
  const { width, height } = dimensions(input.aspect_ratio, longSideFor(input.resolution));
  const url = `${GEN_URL}${encodeURIComponent(prompt)}?model=${encodeURIComponent(model)}&width=${width}&height=${height}&seed=${seed}&nologo=true`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(100_000) });
  return pollinationsResult(res, false);
}

async function pollinationsResult(res: Response, classic: boolean): Promise<FreeImageResult> {
  const type = res.headers.get("content-type")?.split(";")[0] ?? "";
  if (res.ok && type.startsWith("image/")) {
    const bytes = new Uint8Array(await res.arrayBuffer());
    return { ok: true, urls: [await storeBytes(bytes, type === "image/jpg" ? "image/jpeg" : type)] };
  }
  const msg = res.ok ? `resposta sem imagem (${type || "sem tipo"})` : await readError(res);
  if (SAFETY.test(msg)) return { ok: false, status: "nsfw", error: msg };
  if (res.status === 401 || res.status === 403) throw new HttpError(401, "Chave da Pollinations inválida.");
  if (res.status === 402) throw new HttpError(402, "Saldo Pollen insuficiente. Veja os créditos grátis em enter.pollinations.ai.");
  if (res.status === 429 || res.status === 503) {
    throw new HttpError(
      429,
      classic
        ? "A Pollinations Classic (grátis) está lotada agora. Espere cerca de 1 minuto e tente de novo, ou configure POLLINATIONS_API_KEY para usar a fila com chave."
        : "Limite de uso da Pollinations atingido. Tente de novo em alguns segundos.",
    );
  }
  return { ok: false, status: "failed", error: `Pollinations: ${msg}` };
}

// ---------- Cloudflare Workers AI ----------

/** Corpo da requisição de cada modelo (schemas em developers.cloudflare.com/workers-ai/models). */
function cloudflareBody(model: string, input: Record<string, unknown>): Record<string, unknown> {
  const prompt = promptOf(input);
  const seed = randomSeed();
  // FLUX.1 schnell: só prompt, passos (máx. 8) e seed; sempre 1024×1024.
  if (model.endsWith("/flux-1-schnell")) return { prompt, steps: 4, seed };
  const max = model.endsWith("/phoenix-1.0") ? 2048 : 2500;
  const { width, height } = dimensions(input.aspect_ratio, Math.min(longSideFor(input.resolution), max));
  return { prompt, width, height, seed };
}

export async function cloudflareImage(model: string, input: Record<string, unknown>): Promise<FreeImageResult> {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const token = process.env.CLOUDFLARE_API_TOKEN?.trim();
  if (!account || !token) throw new HttpError(503, "CLOUDFLARE_ACCOUNT_ID e CLOUDFLARE_API_TOKEN não configurados no servidor.");
  if (!/^[\w-]+$/.test(account)) throw new HttpError(500, "CLOUDFLARE_ACCOUNT_ID inválido.");

  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(cloudflareBody(model, input)),
    cache: "no-store",
    signal: AbortSignal.timeout(100_000),
  });

  const type = res.headers.get("content-type")?.split(";")[0] ?? "";
  // Alguns modelos devolvem a imagem crua; outros, JSON com a imagem em base64.
  if (res.ok && type.startsWith("image/")) {
    const bytes = new Uint8Array(await res.arrayBuffer());
    return { ok: true, urls: [await storeBytes(bytes, sniffImage(bytes))] };
  }
  if (res.ok) {
    const data = await res.json().catch(() => null);
    const b64: unknown = data?.result?.image ?? data?.image;
    if (typeof b64 === "string" && b64) {
      const bytes = new Uint8Array(Buffer.from(b64.replace(/^data:image\/\w+;base64,/, ""), "base64"));
      return { ok: true, urls: [await storeBytes(bytes, sniffImage(bytes))] };
    }
    return { ok: false, status: "failed", error: "A Cloudflare não retornou imagem." };
  }

  const msg = await readError(res);
  if (res.status === 401 || res.status === 403) throw new HttpError(401, "Token da Cloudflare inválido ou sem a permissão Workers AI.");
  if (res.status === 429 || /neuron|quota|daily|limit/i.test(msg)) {
    throw new HttpError(429, "Cota grátis diária da Cloudflare (10 mil Neurons) esgotada ou limite de requisições atingido. A cota renova à meia-noite (UTC).");
  }
  if (SAFETY.test(msg)) return { ok: false, status: "nsfw", error: msg };
  throw new HttpError(res.status >= 400 && res.status < 600 ? res.status : 502, `Cloudflare: ${msg}`);
}

// ---------- fal.ai (fila assíncrona) ----------

const FAL_QUEUE = "https://queue.fal.run";
const FAL_REF = /^fal:([\w.-]+\/[\w.-]+):([0-9a-f-]{36})$/i;

function falKey(): string {
  const key = process.env.FAL_KEY?.trim();
  if (!key) throw new HttpError(503, "FAL_KEY não configurada no servidor.");
  return key;
}

async function falFetch(url: string, init: RequestInit = {}): Promise<Response> {
  return fetch(url, {
    ...init,
    headers: { Authorization: `Key ${falKey()}`, ...(init.body ? { "Content-Type": "application/json" } : {}) },
    cache: "no-store",
  });
}

async function falError(res: Response): Promise<HttpError> {
  const msg = await readError(res);
  if (res.status === 401) return new HttpError(401, "Chave da fal.ai inválida.");
  if (res.status === 402 || res.status === 403 || /balance|credit|billing|locked/i.test(msg)) {
    return new HttpError(402, "Saldo da fal.ai insuficiente. Adicione créditos em fal.ai/dashboard/billing.");
  }
  return new HttpError(res.status >= 400 && res.status < 600 ? res.status : 502, `fal.ai: ${msg}`);
}

/** Converte o input padrão de imagem do hubd para o schema do FLUX da fal. Vídeos já chegam no formato da fal. */
function falInput(model: string, input: Record<string, unknown>): Record<string, unknown> {
  if (!model.startsWith("fal-ai/flux/")) return input;
  return {
    prompt: promptOf(input),
    image_size: dimensions(input.aspect_ratio, longSideFor(input.resolution)),
    num_images: Math.min(4, Math.max(1, Number(input.batch_size) || 1)),
    enable_safety_checker: true,
    output_format: "png",
  };
}

/** Envia para a fila da fal e devolve o id e a referência usada no polling. */
export async function falSubmit(model: string, input: Record<string, unknown>): Promise<{ id: string; ref: string }> {
  const res = await falFetch(`${FAL_QUEUE}/${model}`, { method: "POST", body: JSON.stringify(falInput(model, input)) });
  if (!res.ok) throw await falError(res);
  const data = await res.json();
  const id = String(data.request_id ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new HttpError(502, "A fal.ai não retornou o id da geração.");
  // As URLs de status e resultado usam só "dono/app" do id do modelo.
  const app = model.split("/").slice(0, 2).join("/");
  return { id, ref: `fal:${app}:${id}` };
}

export const isFalRef = (ref: string) => ref.startsWith("fal:");

function parseFalRef(ref: string): { base: string } {
  const m = ref.match(FAL_REF);
  if (!m) throw new HttpError(400, "Referência da fal.ai inválida.");
  return { base: `${FAL_QUEUE}/${m[1]}/requests/${m[2]}` };
}

export type FalCheck =
  | { done: false; queued: boolean }
  | { done: true; ok: true; images?: string[]; video?: string }
  | { done: true; ok: false; status: "nsfw" | "failed"; error: string };

/** Copia a mídia para o storage; se a cópia falhar, mantém a URL da fal (melhor do que perder o resultado). */
async function copyMedia(url: string, fallbackType: string): Promise<string> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return url;
    const type = res.headers.get("content-type")?.split(";")[0] || fallbackType;
    return await storeBytes(new Uint8Array(await res.arrayBuffer()), type);
  } catch {
    return url;
  }
}

export async function falCheck(ref: string): Promise<FalCheck> {
  const { base } = parseFalRef(ref);
  const st = await falFetch(`${base}/status`);
  if (!st.ok) throw await falError(st);
  const status = (await st.json())?.status;
  if (status === "IN_QUEUE" || status === "IN_PROGRESS") return { done: false, queued: status === "IN_QUEUE" };

  const res = await falFetch(base);
  if (!res.ok) {
    const msg = await readError(res);
    return { done: true, ok: false, status: SAFETY.test(msg) ? "nsfw" : "failed", error: `fal.ai: ${msg}` };
  }
  const data = await res.json();
  if (data?.video?.url) return { done: true, ok: true, video: await copyMedia(data.video.url, "video/mp4") };

  const images: { url?: string }[] = Array.isArray(data?.images) ? data.images : [];
  const flags: boolean[] = Array.isArray(data?.has_nsfw_concepts) ? data.has_nsfw_concepts : [];
  const safe = images.filter((img, i) => img?.url && !flags[i]);
  if (safe.length) return { done: true, ok: true, images: await Promise.all(safe.map((img) => copyMedia(img.url!, "image/png"))) };
  if (images.length) return { done: true, ok: false, status: "nsfw", error: "Bloqueado pelo filtro de segurança da fal.ai." };
  return { done: true, ok: false, status: "failed", error: "A fal.ai não retornou mídia." };
}

export async function falCancel(ref: string): Promise<void> {
  const { base } = parseFalRef(ref);
  const res = await falFetch(`${base}/cancel`, { method: "PUT" });
  if (res.status === 400) throw new HttpError(400, "A geração já terminou e não pode mais ser cancelada.");
  if (!res.ok) throw await falError(res);
}
