// Catálogo de endpoints Higgsfield usados pelo hubd.
// Fonte: https://docs.higgsfield.ai/docs/llms.txt (schemas por modelo).
// O servidor só aceita endpoints listados aqui.

export type ModuleKey =
  | "explorar"
  | "imagem"
  | "video"
  | "motion"
  | "canvas"
  | "avatar"
  | "genjutsu"
  | "frameflow"
  | "character";

export const MODULE_LABELS: Record<ModuleKey, string> = {
  explorar: "Explorar",
  imagem: "Imagem",
  video: "Vídeo",
  motion: "Motion",
  canvas: "Canvas",
  avatar: "Avatar",
  genjutsu: "Genjutsu",
  frameflow: "Frame Flow",
  character: "Character",
};

export const ENDPOINTS = {
  soulStandard: "higgsfield-ai/soul/standard",
  soulV2: "higgsfield-ai/soul/v2/standard",
  soulCinema: "higgsfield-ai/soul/cinema",
  zImageTurbo: "z-image/turbo",
  grokImage: "xai/grok-imagine-image-2.0",

  seedanceT2V: "bytedance/seedance-2.5/text-to-video",
  seedanceI2V: "bytedance/seedance-2.5/image-to-video",
  seedanceRef: "bytedance/seedance-2.5/reference-to-video",
  seedanceEdit: "bytedance/seedance-2.5/video-edit",
  seedanceExtend: "bytedance/seedance-2.5/video-extend",
  klingT2V: "kling-video/v3.0/std/text-to-video",
  klingI2V: "kling-video/v3.0/std/image-to-video",
  klingProT2V: "kling-video/v3.0/pro/text-to-video",
  klingProI2V: "kling-video/v3.0/pro/image-to-video",

  klingMotionV3Std: "kling-video/v3/motion-control/std",
  klingMotionV3Pro: "kling-video/v3/motion-control/pro",
  klingMotion26Std: "kling-video/motion-control/std",
  klingMotion26Pro: "kling-video/motion-control/pro",

  genjutsuMotion: "higgsfield/genjutsu/motion-transfer/v1.0",
  genjutsuSwap: "higgsfield/genjutsu/object-swap/v1.0",
  genjutsuRestyle: "higgsfield/genjutsu/restyle/v1.0",

  // Google (Gemini API). O prefixo "google/" direciona a geração para lib/google.ts.
  googleNanoBanana: "google/gemini-nano-banana-2.1",
  googleNanoBananaLite: "google/gemini-3.1-flash-lite-image",
  googleNanoBananaPro: "google/gemini-3-pro-image",
  googleVeo: "google/veo-3.1-generate-preview",
  googleVeoFast: "google/veo-3.1-fast-generate-preview",
  googleVeoLite: "google/veo-3.1-lite-generate-preview",

  // IAs grátis (lib/free.ts). O prefixo define o provedor.
  pollinationsClassic: "pollinations/classic",
  pollinationsFlux: "pollinations/black-forest-labs/flux.1-schnell",
  pollinationsZImage: "pollinations/tongyi-mai/z-image-turbo",
  cloudflareFlux: "cloudflare/@cf/black-forest-labs/flux-1-schnell",
  cloudflareLucid: "cloudflare/@cf/leonardo/lucid-origin",
  cloudflarePhoenix: "cloudflare/@cf/leonardo/phoenix-1.0",
  falFluxSchnell: "fal/fal-ai/flux/schnell",
  falFluxDev: "fal/fal-ai/flux/dev",
  falMiniMaxH3: "fal/minimax/h3/image-to-video",
  falWan3: "fal/alibaba/wan-3.0-prime/image-to-video",
  falLtx: "fal/lightricks/ltx-2.5/image-to-video/fast",
} as const;

export type Endpoint = (typeof ENDPOINTS)[keyof typeof ENDPOINTS];

export const ALLOWED_ENDPOINTS = new Set<string>(Object.values(ENDPOINTS));

export const ENDPOINT_LABELS: Record<Endpoint, string> = {
  [ENDPOINTS.soulStandard]: "Higgsfield Soul",
  [ENDPOINTS.soulV2]: "Soul 2.0",
  [ENDPOINTS.soulCinema]: "Soul Cinema",
  [ENDPOINTS.zImageTurbo]: "Z-Image Turbo",
  [ENDPOINTS.grokImage]: "Grok Image 2.0",
  [ENDPOINTS.seedanceT2V]: "Seedance 2.5",
  [ENDPOINTS.seedanceI2V]: "Seedance 2.5",
  [ENDPOINTS.seedanceRef]: "Seedance 2.5 · Referências",
  [ENDPOINTS.seedanceEdit]: "Seedance 2.5 · Edição",
  [ENDPOINTS.seedanceExtend]: "Seedance 2.5 · Extensão",
  [ENDPOINTS.klingT2V]: "Kling 3.0",
  [ENDPOINTS.klingI2V]: "Kling 3.0",
  [ENDPOINTS.klingProT2V]: "Kling 3.0 Pro",
  [ENDPOINTS.klingProI2V]: "Kling 3.0 Pro",
  [ENDPOINTS.klingMotionV3Std]: "Kling 3.0 Motion Control",
  [ENDPOINTS.klingMotionV3Pro]: "Kling 3.0 Motion Control Pro",
  [ENDPOINTS.klingMotion26Std]: "Kling 2.6 Motion Control",
  [ENDPOINTS.klingMotion26Pro]: "Kling 2.6 Motion Control Pro",
  [ENDPOINTS.genjutsuMotion]: "Genjutsu · Transferência de movimento",
  [ENDPOINTS.genjutsuSwap]: "Genjutsu · Substituir objeto",
  [ENDPOINTS.genjutsuRestyle]: "Genjutsu · Restyle",
  [ENDPOINTS.googleNanoBanana]: "Nano Banana 2.1 · Google",
  [ENDPOINTS.googleNanoBananaLite]: "Nano Banana 2 Lite · Google",
  [ENDPOINTS.googleNanoBananaPro]: "Nano Banana Pro · Google",
  [ENDPOINTS.googleVeo]: "Veo 3.1 · Google",
  [ENDPOINTS.googleVeoFast]: "Veo 3.1 Fast · Google",
  [ENDPOINTS.googleVeoLite]: "Veo 3.1 Lite · Google",
  [ENDPOINTS.pollinationsClassic]: "Pollinations Classic · grátis",
  [ENDPOINTS.pollinationsFlux]: "FLUX.1 schnell · Pollinations",
  [ENDPOINTS.pollinationsZImage]: "Z-Image Turbo · Pollinations",
  [ENDPOINTS.cloudflareFlux]: "FLUX.1 schnell · Cloudflare",
  [ENDPOINTS.cloudflareLucid]: "Lucid Origin · Cloudflare",
  [ENDPOINTS.cloudflarePhoenix]: "Phoenix 1.0 · Cloudflare",
  [ENDPOINTS.falFluxSchnell]: "FLUX.1 schnell · fal.ai",
  [ENDPOINTS.falFluxDev]: "FLUX.1 dev · fal.ai",
  [ENDPOINTS.falMiniMaxH3]: "MiniMax H3 · fal.ai",
  [ENDPOINTS.falWan3]: "Wan 3.0 Prime · fal.ai",
  [ENDPOINTS.falLtx]: "LTX 2.5 Fast · fal.ai",
};

// ---------- Provedores ----------

export type Provider = "higgsfield" | "google" | "pollinations" | "cloudflare" | "fal";

export const PROVIDER_LABELS: Record<Provider, string> = {
  higgsfield: "Higgsfield",
  google: "Google · Gemini API",
  pollinations: "Grátis · Pollinations",
  cloudflare: "Grátis · Cloudflare Workers AI",
  fal: "Créditos grátis · fal.ai",
};

/** O provedor vem do prefixo do endpoint; endpoints sem prefixo conhecido são da Higgsfield. */
export function providerOf(endpoint: string): Provider {
  const p = endpoint.split("/")[0];
  return p === "google" || p === "pollinations" || p === "cloudflare" || p === "fal" ? p : "higgsfield";
}

/** Integração que precisa estar configurada no servidor (flags de /api/providers). */
export type ProviderFlag = "google" | "pollinationsKey" | "cloudflare" | "fal";

export const PROVIDER_ENV: Record<ProviderFlag, string> = {
  google: "GEMINI_API_KEY",
  pollinationsKey: "POLLINATIONS_API_KEY",
  cloudflare: "CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN",
  fal: "FAL_KEY",
};

/** Como o uso das IAs grátis é cobrado (mostrado no lugar da estimativa de créditos). */
export function freeCostNote(endpoint: string): string | null {
  if (endpoint === ENDPOINTS.pollinationsClassic) return "grátis · sem chave";
  switch (providerOf(endpoint)) {
    case "pollinations":
      return "saldo Pollen (grátis)";
    case "cloudflare":
      return endpoint === ENDPOINTS.cloudflareFlux ? "grátis · cota diária" : "cota diária · ~2.500 Neurons";
    case "fal":
      return "créditos da fal.ai";
    default:
      return null;
  }
}

// ---------- Imagem ----------

export type ImageModel = {
  endpoint: Endpoint;
  label: string;
  aspects: string[];
  resolutions: string[];
  batch: boolean; // aceita batch_size 1|4 numa única request
  styles: boolean; // aceita style_id dos estilos Soul
  reference: "image_reference_url" | "image_urls" | null;
  google?: boolean; // gerado pela Gemini API (precisa de GEMINI_API_KEY)
  /** IAs grátis: integração exigida (sem ela, o modelo aparece desabilitado). */
  needs?: ProviderFlag;
  /** Limite de imagens por geração (APIs grátis com rate limit). */
  maxQuantity?: number;
  /** Dica mostrada abaixo do formulário. */
  hint?: string;
};

export const isGoogleEndpoint = (endpoint: string) => endpoint.startsWith("google/");

// Proporções aceitas pelos modelos de imagem do Google.
const GOOGLE_IMAGE_ASPECTS = ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2", "4:5", "5:4", "21:9"];

export const IMAGE_MODELS: ImageModel[] = [
  {
    endpoint: ENDPOINTS.soulStandard,
    label: "Higgsfield Soul",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["720p", "1080p"],
    batch: true,
    styles: true,
    reference: "image_reference_url",
  },
  {
    endpoint: ENDPOINTS.soulV2,
    label: "Soul 2.0",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["720p", "1080p"],
    batch: true,
    styles: false,
    reference: null,
  },
  {
    endpoint: ENDPOINTS.soulCinema,
    label: "Soul Cinema",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["720p", "1080p"],
    batch: true,
    styles: false,
    reference: null,
  },
  {
    endpoint: ENDPOINTS.zImageTurbo,
    label: "Z-Image Turbo",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2", "21:9"],
    resolutions: ["1k", "2k"],
    batch: false,
    styles: false,
    reference: null,
  },
  {
    endpoint: ENDPOINTS.grokImage,
    label: "Grok Image 2.0",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1k", "2k"],
    batch: false,
    styles: false,
    reference: "image_urls",
  },
  {
    endpoint: ENDPOINTS.googleNanoBanana,
    label: "Nano Banana 2.1 · Google",
    aspects: GOOGLE_IMAGE_ASPECTS,
    resolutions: ["1K", "2K", "4K"],
    batch: false,
    styles: false,
    reference: "image_urls",
    google: true,
  },
  {
    endpoint: ENDPOINTS.googleNanoBananaLite,
    label: "Nano Banana 2 Lite · Google",
    aspects: GOOGLE_IMAGE_ASPECTS,
    resolutions: ["1K"],
    batch: false,
    styles: false,
    reference: "image_urls",
    google: true,
  },
  {
    endpoint: ENDPOINTS.googleNanoBananaPro,
    label: "Nano Banana Pro · Google",
    aspects: GOOGLE_IMAGE_ASPECTS,
    resolutions: ["1K", "2K", "4K"],
    batch: false,
    styles: false,
    reference: "image_urls",
    google: true,
  },

  // ---------- Grátis ----------
  {
    endpoint: ENDPOINTS.pollinationsClassic,
    label: "Pollinations Classic · grátis, sem chave",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16"],
    resolutions: ["768px"],
    batch: false,
    styles: false,
    reference: null,
    maxQuantity: 1,
    hint: "Grátis e sem cadastro, mas limitado: uma imagem por vez (intervalo de ~45 s), até 768 px e com a marca da Pollinations. Se a fila estiver cheia, o hubd tenta de novo sozinho.",
  },
  {
    endpoint: ENDPOINTS.pollinationsFlux,
    label: "FLUX.1 schnell · Pollinations",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1K"],
    batch: false,
    styles: false,
    reference: null,
    needs: "pollinationsKey",
    hint: "Usa o saldo Pollen da sua chave (há créditos grátis em enter.pollinations.ai).",
  },
  {
    endpoint: ENDPOINTS.pollinationsZImage,
    label: "Z-Image Turbo · Pollinations",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1K"],
    batch: false,
    styles: false,
    reference: null,
    needs: "pollinationsKey",
    hint: "Usa o saldo Pollen da sua chave (há créditos grátis em enter.pollinations.ai).",
  },
  {
    endpoint: ENDPOINTS.cloudflareFlux,
    label: "FLUX.1 schnell · Cloudflare",
    aspects: ["1:1"],
    resolutions: ["1K"],
    batch: false,
    styles: false,
    reference: null,
    needs: "cloudflare",
    hint: "Cota grátis de 10 mil Neurons por dia: rende cerca de 170 imagens 1024×1024. O FLUX schnell da Cloudflare só gera quadrado.",
  },
  {
    endpoint: ENDPOINTS.cloudflareLucid,
    label: "Lucid Origin · Cloudflare",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1K", "2K"],
    batch: false,
    styles: false,
    reference: null,
    needs: "cloudflare",
    hint: "Mais qualidade, mas gasta ~2.500 Neurons por imagem 1K: a cota grátis diária rende umas 4 imagens.",
  },
  {
    endpoint: ENDPOINTS.cloudflarePhoenix,
    label: "Phoenix 1.0 · Cloudflare",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1K", "2K"],
    batch: false,
    styles: false,
    reference: null,
    needs: "cloudflare",
    hint: "Bom com texto dentro da imagem. Gasta ~2.400 Neurons por imagem 1K: a cota grátis diária rende umas 4 imagens.",
  },
  {
    endpoint: ENDPOINTS.falFluxSchnell,
    label: "FLUX.1 schnell · fal.ai",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1K", "2K"],
    batch: true,
    styles: false,
    reference: null,
    needs: "fal",
    hint: "Cobrado nos créditos da sua conta fal.ai (créditos de boas-vindas, depois pré-pago).",
  },
  {
    endpoint: ENDPOINTS.falFluxDev,
    label: "FLUX.1 dev · fal.ai",
    aspects: ["1:1", "3:4", "4:3", "16:9", "9:16", "2:3", "3:2"],
    resolutions: ["1K", "2K"],
    batch: true,
    styles: false,
    reference: null,
    needs: "fal",
    hint: "Cobrado nos créditos da sua conta fal.ai (créditos de boas-vindas, depois pré-pago).",
  },
];

/** Integração exigida pelo modelo (Google ou uma IA grátis com chave). */
export function modelNeeds(m: { google?: boolean; needs?: ProviderFlag }): ProviderFlag | null {
  return m.needs ?? (m.google ? "google" : null);
}

/** Agrupa os modelos por provedor, na ordem em que aparecem, para os <optgroup> dos seletores. */
export function groupByProvider<T>(items: T[], endpointOf: (item: T) => string): [Provider, T[]][] {
  const groups = new Map<Provider, T[]>();
  for (const item of items) {
    const p = providerOf(endpointOf(item));
    groups.set(p, [...(groups.get(p) ?? []), item]);
  }
  return [...groups.entries()];
}

// ---------- Vídeo ----------

export type VideoModel = {
  key: string;
  label: string;
  t2v: Endpoint;
  i2v: Endpoint;
  durations: number[];
  resolutions: string[] | null; // null = modelo não expõe resolução
  aspects: string[];
  endFrame: "end_image_url" | "last_image_url";
  audio: "generate_audio" | "sound" | "always" | "none"; // "always" = sempre com áudio; "none" = sem controle de áudio
  google?: boolean;
  needs?: ProviderFlag;
  /** Só anima uma imagem (não existe texto → vídeo). */
  i2vOnly?: boolean;
  promptRequired?: boolean;
  /** fal.ai: nome do campo da imagem inicial. */
  imageField?: "image_url" | "start_image_url";
  /** Envia aspect_ratio também em imagem → vídeo. */
  aspectInI2v?: boolean;
  hint?: string;
  /** Veo: 1080p e 4k só existem com 8 s. */
  only8sAbove720?: boolean;
};

const VEO_BASE = {
  durations: [4, 6, 8],
  aspects: ["16:9", "9:16"],
  endFrame: "end_image_url" as const,
  audio: "always" as const,
  google: true,
  only8sAbove720: true,
};

export const VIDEO_MODELS: VideoModel[] = [
  {
    key: "seedance",
    label: "Seedance 2.5",
    t2v: ENDPOINTS.seedanceT2V,
    i2v: ENDPOINTS.seedanceI2V,
    durations: [4, 5, 8, 10, 15, 20, 30],
    resolutions: ["480p", "720p", "1080p"],
    aspects: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"],
    endFrame: "end_image_url",
    audio: "generate_audio",
  },
  {
    key: "kling",
    label: "Kling 3.0",
    t2v: ENDPOINTS.klingT2V,
    i2v: ENDPOINTS.klingI2V,
    durations: [3, 5, 8, 10, 15],
    resolutions: null,
    aspects: ["16:9", "9:16", "1:1"],
    endFrame: "last_image_url",
    audio: "sound",
  },
  {
    key: "kling-pro",
    label: "Kling 3.0 Pro",
    t2v: ENDPOINTS.klingProT2V,
    i2v: ENDPOINTS.klingProI2V,
    durations: [3, 5, 8, 10, 15],
    resolutions: null,
    aspects: ["16:9", "9:16", "1:1"],
    endFrame: "last_image_url",
    audio: "sound",
  },
  { key: "veo", label: "Veo 3.1 · Google", t2v: ENDPOINTS.googleVeo, i2v: ENDPOINTS.googleVeo, resolutions: ["720p", "1080p", "4k"], ...VEO_BASE },
  { key: "veo-fast", label: "Veo 3.1 Fast · Google", t2v: ENDPOINTS.googleVeoFast, i2v: ENDPOINTS.googleVeoFast, resolutions: ["720p", "1080p", "4k"], ...VEO_BASE },
  { key: "veo-lite", label: "Veo 3.1 Lite · Google", t2v: ENDPOINTS.googleVeoLite, i2v: ENDPOINTS.googleVeoLite, resolutions: ["720p", "1080p"], ...VEO_BASE },

  // ---------- fal.ai (créditos de boas-vindas, depois pré-pago) ----------
  {
    key: "fal-minimax-h3",
    label: "MiniMax H3 · fal.ai",
    t2v: ENDPOINTS.falMiniMaxH3,
    i2v: ENDPOINTS.falMiniMaxH3,
    durations: [5, 6, 8, 10, 15],
    resolutions: ["768P", "480P", "2K", "4K"],
    aspects: [],
    endFrame: "end_image_url",
    audio: "none",
    needs: "fal",
    promptRequired: true,
    imageField: "image_url",
    hint: "Personagens consistentes. Sem frame inicial, gera só a partir do texto. Cobrado nos créditos da fal.ai.",
  },
  {
    key: "fal-wan3",
    label: "Wan 3.0 Prime · fal.ai",
    t2v: ENDPOINTS.falWan3,
    i2v: ENDPOINTS.falWan3,
    durations: [3, 5, 8, 10, 15],
    resolutions: ["720p", "480p", "1080p"],
    aspects: ["16:9", "9:16", "1:1", "4:3", "3:4"],
    endFrame: "end_image_url",
    audio: "always",
    needs: "fal",
    i2vOnly: true,
    imageField: "start_image_url",
    aspectInI2v: true,
    hint: "Só anima uma imagem (frame inicial obrigatório) e gera áudio. Cobrado nos créditos da fal.ai.",
  },
  {
    key: "fal-ltx",
    label: "LTX 2.5 Fast · fal.ai",
    t2v: ENDPOINTS.falLtx,
    i2v: ENDPOINTS.falLtx,
    durations: [6, 8, 10],
    resolutions: ["720p", "1080p"],
    aspects: ["16:9", "9:16"],
    endFrame: "end_image_url",
    audio: "generate_audio",
    needs: "fal",
    i2vOnly: true,
    promptRequired: true,
    imageField: "image_url",
    aspectInI2v: true,
    hint: "Rápido e barato. Só anima uma imagem e exige prompt. Cobrado nos créditos da fal.ai.",
  },
];

/** Durações válidas para a resolução escolhida. */
export function videoDurations(m: VideoModel, resolution: string): number[] {
  return m.only8sAbove720 && resolution !== "720p" ? [8] : m.durations;
}

export type VideoParams = {
  model: VideoModel;
  prompt: string;
  imageUrl?: string;
  endImageUrl?: string;
  duration: number;
  resolution: string;
  aspect: string;
  audio: boolean;
};

/** Monta endpoint + input de vídeo respeitando o schema de cada família. */
export function buildVideoRequest(p: VideoParams): { endpoint: Endpoint; input: Record<string, unknown> } {
  const m = p.model;
  if (providerOf(m.t2v) === "fal") {
    // Campos no formato de cada modelo da fal.ai (o servidor repassa sem converter).
    const input: Record<string, unknown> = { duration: p.duration };
    if (p.prompt.trim()) input.prompt = p.prompt.trim();
    if (m.resolutions) input.resolution = p.resolution;
    if (m.audio === "generate_audio") input.generate_audio = p.audio;
    if (p.imageUrl) {
      input[m.imageField ?? "image_url"] = p.imageUrl;
      if (p.endImageUrl) input.end_image_url = p.endImageUrl;
      if (m.aspectInI2v && m.aspects.length) input.aspect_ratio = p.aspect;
      return { endpoint: m.i2v, input };
    }
    if (m.aspects.length) input.aspect_ratio = p.aspect;
    return { endpoint: m.t2v, input };
  }
  if (m.google) {
    // Schema próprio do hubd para o Veo (convertido em lib/google.ts).
    const input: Record<string, unknown> = { prompt: p.prompt.trim(), duration: p.duration, resolution: p.resolution, aspect_ratio: p.aspect };
    if (p.imageUrl) input.image_url = p.imageUrl;
    if (p.imageUrl && p.endImageUrl) input.end_image_url = p.endImageUrl;
    return { endpoint: m.t2v, input };
  }
  const input: Record<string, unknown> = { duration: p.duration };
  if (p.prompt.trim()) input.prompt = p.prompt.trim();
  if (m.resolutions) input.resolution = p.resolution;
  if (m.audio === "generate_audio") input.generate_audio = p.audio;
  else if (m.audio === "sound") input.sound = p.audio ? "on" : "off";

  if (p.imageUrl) {
    input.image_url = p.imageUrl;
    if (p.endImageUrl) input[m.endFrame] = p.endImageUrl;
    return { endpoint: m.i2v, input };
  }
  input.aspect_ratio = p.aspect;
  return { endpoint: m.t2v, input };
}

// ---------- Motion Control ----------

export const RESOLUTIONS = ["480p", "720p", "1080p"] as const;
export type Resolution = (typeof RESOLUTIONS)[number];

export type MotionModel = {
  key: string;
  label: string;
  /** Kling não tem parâmetro de resolução: a qualidade é a variante (Standard = 720p, Pro = 1080p). */
  endpoints: Partial<Record<Resolution, Endpoint>>;
  kling: boolean; // aceita character_orientation e keep_original_sound
  minSeconds: number;
};

export const MOTION_MODELS: MotionModel[] = [
  {
    key: "genjutsu",
    label: "Genjutsu Motion Transfer",
    endpoints: { "480p": ENDPOINTS.genjutsuMotion, "720p": ENDPOINTS.genjutsuMotion, "1080p": ENDPOINTS.genjutsuMotion },
    kling: false,
    minSeconds: 4,
  },
  {
    key: "kling3",
    label: "Kling 3.0 Motion Control",
    endpoints: { "720p": ENDPOINTS.klingMotionV3Std, "1080p": ENDPOINTS.klingMotionV3Pro },
    kling: true,
    minSeconds: 3,
  },
  {
    key: "kling26",
    label: "Kling 2.6 Motion Control",
    endpoints: { "720p": ENDPOINTS.klingMotion26Std, "1080p": ENDPOINTS.klingMotion26Pro },
    kling: true,
    minSeconds: 3,
  },
];

/** Conversão usada pelo /estimate da Higgsfield (constante em todos os modelos). */
export const CREDITS_PER_USD = 16;

// ---------- Status ----------

export type RequestStatus = "queued" | "in_progress" | "completed" | "failed" | "nsfw" | "canceled";

export const TERMINAL: RequestStatus[] = ["completed", "failed", "nsfw", "canceled"];

export const STATUS_LABELS: Record<RequestStatus, string> = {
  queued: "Na fila",
  in_progress: "Gerando…",
  completed: "Concluído",
  failed: "Falhou · reembolsado",
  nsfw: "Bloqueado pela moderação",
  canceled: "Cancelado · reembolsado",
};
