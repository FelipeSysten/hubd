// Catálogo de APIs e ferramentas de IA com algum acesso gratuito.
// Os termos de gratuidade mudam com frequência: revise as entradas a cada poucos meses.

export const FREE_AIS_VERIFIED_AT = "nov/2026";

export type FreeAiCategory = "imagem" | "video" | "texto" | "codigo" | "audio";

export const FREE_AI_CATEGORY_LABELS: Record<FreeAiCategory, string> = {
  imagem: "Imagem",
  video: "Vídeo",
  texto: "Texto/LLM",
  codigo: "Código",
  audio: "Áudio",
};

/**
 * Tipo de gratuidade, do mais ao menos generoso.
 * - recorrente: cota grátis que renova (diária/mensal).
 * - sem-chave: dá para chamar sem cadastro nem API key.
 * - user-pays: grátis para quem desenvolve; o usuário final paga o próprio uso.
 * - creditos: saldo grátis único no cadastro.
 * - programa: créditos só mediante inscrição (startups, programa de devs).
 * - app: grátis apenas no app web; a API é paga.
 * - pago: a API não tem nenhum acesso grátis hoje.
 */
export type FreeTier = "recorrente" | "sem-chave" | "user-pays" | "creditos" | "programa" | "app" | "pago";

export const FREE_TIER_LABELS: Record<FreeTier, string> = {
  recorrente: "Grátis Recorrente",
  "sem-chave": "Sem API Key",
  "user-pays": "Grátis p/ o dev",
  creditos: "Créditos Grátis",
  programa: "Créditos via programa",
  app: "Grátis só no app",
  pago: "API paga",
};

/** Tiers em que a própria API pode ser usada de graça, sem inscrição. */
export const REAL_FREE_TIERS: FreeTier[] = ["recorrente", "sem-chave", "user-pays", "creditos"];

export type FreeAi = {
  id: string;
  name: string;
  provider: string;
  categories: FreeAiCategory[];
  description: string;
  /** O primeiro item é o tier principal (badge de destaque). */
  freeTier: FreeTier[];
  freeQuota: string;
  models: string[];
  url: string;
  docsUrl?: string;
  requiresApiKey: boolean;
  requiresCard?: boolean;
  openSource?: boolean;
  /** Já integrado como provedor no hubd. */
  inHubd?: boolean;
  /** Onde usar no hubd e o que configurar. */
  hubdNote?: string;
  /** Ressalva importante: o que muda ou o que não é grátis. */
  caveat?: string;
  tags?: string[];
};

export const FREE_AIS: FreeAi[] = [
  // ---------- Imagem ----------
  {
    id: "cloudflare-workers-ai",
    name: "Cloudflare Workers AI",
    provider: "Cloudflare",
    categories: ["imagem", "texto"],
    description: "Inferência serverless via API REST, com modelos de imagem e LLMs rodando na rede da Cloudflare.",
    freeTier: ["recorrente"],
    freeQuota: "10.000 Neurons por dia, renovados diariamente. Rende cerca de 100 a 170 imagens/dia em FLUX.1 [schnell], conforme resolução e passos.",
    models: ["FLUX.1 [schnell]", "Stable Diffusion XL", "Lucid Origin", "Llama"],
    url: "https://developers.cloudflare.com/workers-ai/",
    docsUrl: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    requiresApiKey: true,
    tags: ["rest", "serverless", "neurons"],
    inHubd: true,
    hubdNote: "Imagem → FLUX.1 schnell, Lucid Origin ou Phoenix · Cloudflare. Configure CLOUDFLARE_ACCOUNT_ID e CLOUDFLARE_API_TOKEN.",
  },
  {
    id: "pollinations",
    name: "Pollinations.ai",
    provider: "Pollinations",
    categories: ["imagem", "texto"],
    description: "API aberta de imagem e texto: uma URL com o prompt já devolve a imagem. Projeto open source.",
    freeTier: ["sem-chave", "creditos"],
    freeQuota: "Endpoint legado (image.pollinations.ai) sem chave, limitado a cerca de 1 pedido a cada 15 s. A API nova (gen.pollinations.ai) usa chave gratuita e créditos Pollen.",
    models: ["FLUX", "Z-Image", "LLMs compatíveis com OpenAI"],
    url: "https://pollinations.ai",
    docsUrl: "https://github.com/pollinations/pollinations",
    requiresApiKey: false,
    openSource: true,
    caveat: "O endpoint sem chave pode aplicar marca d'água e fila longa; para uso real, gere uma chave em enter.pollinations.ai.",
    tags: ["url", "sem cadastro", "pollen"],
    inHubd: true,
    hubdNote: "Imagem → Pollinations Classic (funciona sem chave). Com POLLINATIONS_API_KEY: FLUX.1 schnell e Z-Image Turbo. Também é a IA de texto reserva.",
  },
  {
    id: "modelscope",
    name: "ModelScope API-Inference",
    provider: "Alibaba Cloud",
    categories: ["imagem", "video", "texto"],
    description: "Hub de modelos da Alibaba com API de inferência compatível com OpenAI para modelos abertos.",
    freeTier: ["recorrente"],
    freeQuota: "Cota diária grátis de chamadas, renovada à meia-noite (UTC+8). Historicamente 2.000/dia; hoje o limite é dinâmico por modelo.",
    models: ["Wan", "FLUX", "Qwen-Image", "Qwen"],
    url: "https://modelscope.cn",
    docsUrl: "https://modelscope.cn/docs",
    requiresApiKey: true,
    caveat: "Exige conta Alibaba Cloud vinculada e verificação de identidade.",
    tags: ["魔搭", "open source models", "openai compatible"],
  },
  {
    id: "together-ai",
    name: "Together AI",
    provider: "Together AI",
    categories: ["imagem", "texto"],
    description: "API compatível com OpenAI para modelos abertos de texto e imagem, com fine-tuning e endpoints dedicados.",
    freeTier: ["pago"],
    freeQuota: "Sem trial grátis desde jul/2025: é preciso comprar no mínimo US$ 15 em créditos. Startups com investimento podem pedir créditos no Startup Accelerator.",
    models: ["FLUX.1 [schnell]", "FLUX.1 [dev]", "Stable Diffusion", "Llama", "DeepSeek"],
    url: "https://together.ai",
    docsUrl: "https://docs.together.ai",
    requiresApiKey: true,
    requiresCard: true,
    caveat: "Guias antigos ainda citam US$ 5 a 25 de bônus no cadastro; a documentação oficial diz que isso acabou.",
    tags: ["openai compatible"],
  },
  {
    id: "fal-ai",
    name: "Fal.ai",
    provider: "fal",
    categories: ["imagem", "video"],
    description: "API REST assíncrona unificada para centenas de modelos de imagem e vídeo, com fila e webhooks.",
    freeTier: ["creditos", "programa"],
    freeQuota: "Créditos promocionais no cadastro, por tempo limitado e sem valor fixo divulgado. Startups e criadores podem pedir mais créditos nos programas da fal.",
    models: ["FLUX.1", "FLUX.2", "Recraft", "Ideogram", "Kling", "Veo", "Wan", "MiniMax", "PixVerse"],
    url: "https://fal.ai",
    docsUrl: "https://fal.ai/docs",
    requiresApiKey: true,
    caveat: "Não existe tier grátis permanente; depois dos créditos, é pré-pago e cobra só gerações concluídas.",
    tags: ["rest", "assíncrona", "webhook", "text-to-video", "image-to-video"],
    inHubd: true,
    hubdNote: "Imagem → FLUX.1 schnell/dev · fal.ai. Vídeo → MiniMax H3, Wan 3.0 Prime e LTX 2.5 Fast. Configure FAL_KEY.",
  },
  {
    id: "puter-js",
    name: "Puter.js",
    provider: "Puter",
    categories: ["imagem", "texto"],
    description: "SDK front-end: uma tag <script> dá acesso a modelos de imagem e texto sem backend nem API key própria.",
    freeTier: ["user-pays"],
    freeQuota: "Grátis para quem desenvolve: cada usuário final entra com a própria conta Puter e paga o próprio uso.",
    models: ["GPT Image", "FLUX", "Stable Diffusion", "GPT", "Claude", "Gemini"],
    url: "https://puter.com",
    docsUrl: "https://docs.puter.com",
    requiresApiKey: false,
    openSource: true,
    caveat: "O usuário do seu site precisa fazer login no Puter na primeira chamada.",
    tags: ["sdk", "javascript", "frontend", "sem backend"],
  },

  // ---------- Vídeo ----------
  {
    id: "runway-api",
    name: "Runway API",
    provider: "Runway",
    categories: ["video", "imagem"],
    description: "API REST assíncrona dos modelos Gen da Runway, com image-to-video e controle de câmera.",
    freeTier: ["app", "programa"],
    freeQuota: "Os 125 créditos grátis valem só no app web. A API exige compra mínima de US$ 10 (US$ 0,01 por crédito). Startups (Seed a Series C) podem pedir até 500 mil créditos no Runway Builders.",
    models: ["Gen-4", "Gen-4 Turbo", "Gen-3 Alpha Turbo"],
    url: "https://runwayml.com/product/builders",
    docsUrl: "https://docs.dev.runwayml.com",
    requiresApiKey: true,
    requiresCard: true,
    tags: ["rest", "assíncrona", "camera control"],
  },
  {
    id: "kling-api",
    name: "Kling AI API",
    provider: "Kuaishou",
    categories: ["video"],
    description: "Text-to-video, image-to-video e lipsync dos modelos Kling via API oficial.",
    freeTier: ["app"],
    freeQuota: "Créditos grátis recorrentes só no app web (plano Basic). A API oficial é pré-paga por pacotes; não há trial de API confirmado.",
    models: ["Kling 3.0", "Kling 4.0"],
    url: "https://klingai.com",
    docsUrl: "https://app.klingai.com/global/dev",
    requiresApiKey: true,
    caveat: "Os créditos do app não valem na API. No hubd, o Kling 3.0 já roda pela Higgsfield.",
    tags: ["text-to-video", "image-to-video", "lipsync"],
  },
  {
    id: "luma-dream-machine",
    name: "Luma Labs (Dream Machine API)",
    provider: "Luma AI",
    categories: ["video", "imagem"],
    description: "API de vídeo com keyframes (imagem inicial e final), loop e controle de câmera.",
    freeTier: ["app"],
    freeQuota: "O plano grátis do Dream Machine tem créditos de teste no app. A API cobra créditos por modelo e resolução, e não tem trial grátis confirmado.",
    models: ["Ray 2", "Ray 3", "Ray3.2"],
    url: "https://lumalabs.ai/dream-machine/api",
    docsUrl: "https://docs.lumalabs.ai",
    requiresApiKey: true,
    tags: ["keyframes", "camera control", "image-to-video"],
  },
  {
    id: "minimax-hailuo",
    name: "MiniMax (Hailuo AI API)",
    provider: "MiniMax",
    categories: ["video", "audio"],
    description: "Clipes curtos com alta consistência de personagem, além de TTS, pela plataforma de API da MiniMax.",
    freeTier: ["programa", "app"],
    freeQuota: "O MiniMax Developer Program dá até US$ 100 em crédito de teste, mediante inscrição. O app Hailuo tem créditos grátis de entrada. A API em si é pay-as-you-go.",
    models: ["MiniMax H3", "Hailuo 2.3"],
    url: "https://www.minimax.io",
    docsUrl: "https://platform.minimax.io/docs",
    requiresApiKey: true,
    tags: ["text-to-video", "image-to-video", "personagem", "tts"],
  },
  {
    id: "vertex-ai-veo",
    name: "Google Cloud Vertex AI (Veo)",
    provider: "Google Cloud",
    categories: ["video", "imagem", "texto"],
    description: "Veo, Imagen e Gemini via Vertex AI. O Veo gera vídeo com áudio nativo.",
    freeTier: ["creditos"],
    freeQuota: "Contas novas do Google Cloud ganham US$ 300 em créditos, válidos por 90 dias, que cobrem a Vertex AI.",
    models: ["Veo 3.1", "Veo 3.1 Fast", "Imagen 4", "Gemini"],
    url: "https://cloud.google.com/free",
    docsUrl: "https://cloud.google.com/vertex-ai/generative-ai/docs",
    requiresApiKey: true,
    requiresCard: true,
    caveat: "O Veo custa por segundo de vídeo; os US$ 300 acabam rápido em 1080p/4K.",
    tags: ["gcp", "áudio nativo", "free trial"],
  },

  // ---------- Texto, LLM e código ----------
  {
    id: "gemini-api",
    name: "Google Gemini API (AI Studio)",
    provider: "Google",
    categories: ["texto", "codigo", "imagem"],
    description: "API dos modelos Gemini e Gemma via REST ou SDK, com playground grátis no AI Studio.",
    freeTier: ["recorrente"],
    freeQuota: "Tier grátis recorrente com limites por minuto e por dia (RPM/RPD) nos modelos Flash e Gemma. O playground do AI Studio é grátis.",
    models: ["Gemini Flash", "Gemini Flash-Lite", "Gemma 3", "Nano Banana", "Imagen 4"],
    url: "https://aistudio.google.com",
    docsUrl: "https://ai.google.dev/gemini-api/docs",
    requiresApiKey: true,
    caveat: "Geração de imagem (Nano Banana, Imagen) e vídeo (Veo) pela API exige faturamento ativo. No tier grátis, os dados podem ser usados para melhorar os produtos do Google.",
    tags: ["google ai studio", "gemma", "multimodal", "sdk"],
    inHubd: true,
    hubdNote: "Melhorar com IA, agente do Canvas, Nano Banana (Imagem) e Veo 3.1 (Vídeo). Configure GEMINI_API_KEY.",
  },
  {
    id: "groq",
    name: "Groq Cloud API",
    provider: "Groq",
    categories: ["texto", "audio"],
    description: "Inferência ultrarrápida em LPUs, compatível com OpenAI, para LLMs abertos e transcrição com Whisper.",
    freeTier: ["recorrente"],
    freeQuota: "Tier grátis recorrente com rate limit por modelo (requisições e tokens por minuto e por dia). Sem cartão.",
    models: ["Llama", "Qwen", "GPT-OSS", "DeepSeek", "Whisper"],
    url: "https://console.groq.com",
    docsUrl: "https://console.groq.com/docs",
    requiresApiKey: true,
    caveat: "A Groq troca o catálogo com frequência (vários Llama e Qwen 3 foram descontinuados em 2026); confira os modelos ativos no console.",
    tags: ["openai compatible", "rápido", "stt", "whisper"],
    inHubd: true,
    hubdNote: "IA de texto alternativa (Melhorar com IA, agente do Canvas). Configure GROQ_API_KEY.",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    provider: "OpenRouter",
    categories: ["texto", "codigo"],
    description: "Roteador unificado compatível com OpenAI: uma chave para centenas de modelos, vários com variante :free.",
    freeTier: ["recorrente"],
    freeQuota: "Modelos com sufixo :free sem custo: 20 req/min e 50 req/dia, ou 1.000 req/dia depois de comprar US$ 10 em créditos.",
    models: ["Llama :free", "DeepSeek :free", "Qwen :free", "Mistral :free"],
    url: "https://openrouter.ai",
    docsUrl: "https://openrouter.ai/docs",
    requiresApiKey: true,
    caveat: "Pedidos que falham também contam no limite diário; os modelos :free podem guardar prompts para treino.",
    tags: ["openai compatible", "roteador", "free models"],
    inHubd: true,
    hubdNote: "IA de texto alternativa com modelos :free. Configure OPENROUTER_API_KEY.",
  },
  {
    id: "mistral",
    name: "Mistral AI (La Plateforme)",
    provider: "Mistral AI",
    categories: ["texto", "codigo"],
    description: "API dos modelos Mistral, incluindo Codestral para código e Pixtral para visão.",
    freeTier: ["recorrente"],
    freeQuota: "Plano Experiment grátis, com rate limit, para testar todos os modelos via API. Pede só verificação por telefone.",
    models: ["Mistral Small", "Mistral Medium", "Codestral", "Pixtral"],
    url: "https://console.mistral.ai",
    docsUrl: "https://docs.mistral.ai",
    requiresApiKey: true,
    caveat: "No plano Experiment, os dados podem ser usados para treinar os modelos.",
    tags: ["codestral", "visão", "europa"],
  },
  {
    id: "cerebras",
    name: "Cerebras Inference API",
    provider: "Cerebras",
    categories: ["texto"],
    description: "Inferência com altíssima velocidade de tokens/s em chips wafer-scale, compatível com OpenAI.",
    freeTier: ["creditos"],
    freeQuota: "Trial com US$ 5 em créditos válidos por 30 dias, com até 1 milhão de tokens por dia por modelo.",
    models: ["GPT-OSS 120B", "Qwen", "Llama"],
    url: "https://cloud.cerebras.ai",
    docsUrl: "https://inference-docs.cerebras.ai",
    requiresApiKey: true,
    requiresCard: true,
    caveat: "O tier grátis sem cartão e com renovação diária acabou em jul/2026; guias antigos ainda o citam.",
    tags: ["openai compatible", "rápido"],
  },
  {
    id: "github-models",
    name: "GitHub Models",
    provider: "GitHub",
    categories: ["texto", "codigo"],
    description: "Playground e API integrados à conta GitHub para comparar modelos de vários fornecedores.",
    freeTier: ["recorrente"],
    freeQuota: "Grátis com rate limit diário por modelo para toda conta GitHub. O token de acesso pessoal serve como chave.",
    models: ["OpenAI GPT", "Llama", "Mistral", "DeepSeek"],
    url: "https://github.com/marketplace/models",
    docsUrl: "https://docs.github.com/en/github-models",
    requiresApiKey: true,
    tags: ["github", "playground", "pat"],
  },

  // ---------- Áudio ----------
  {
    id: "elevenlabs",
    name: "ElevenLabs API",
    provider: "ElevenLabs",
    categories: ["audio"],
    description: "Text-to-speech realista e multilíngue, efeitos sonoros e speech-to-text.",
    freeTier: ["recorrente"],
    freeQuota: "10.000 créditos por mês (cerca de 10 min de fala), renovados mensalmente e sem acúmulo.",
    models: ["Eleven v3", "Multilingual v2", "Flash v2.5", "Scribe"],
    url: "https://elevenlabs.io",
    docsUrl: "https://elevenlabs.io/docs",
    requiresApiKey: true,
    caveat: "O plano grátis não inclui clonagem de voz (só Voice Design) nem uso comercial, e exige atribuição.",
    tags: ["tts", "voz", "dublagem"],
  },
  {
    id: "deepgram",
    name: "Deepgram API",
    provider: "Deepgram",
    categories: ["audio"],
    description: "Speech-to-text em tempo real e pré-gravado, além de text-to-speech para agentes de voz.",
    freeTier: ["creditos"],
    freeQuota: "US$ 200 em créditos grátis no cadastro, sem cartão.",
    models: ["Nova-3", "Aura-2"],
    url: "https://deepgram.com",
    docsUrl: "https://developers.deepgram.com",
    requiresApiKey: true,
    tags: ["stt", "tts", "transcrição", "tempo real"],
  },
  {
    id: "assemblyai",
    name: "AssemblyAI",
    provider: "AssemblyAI",
    categories: ["audio"],
    description: "Transcrição de áudio com diarização de falantes, análise de sentimentos e resumos.",
    freeTier: ["creditos"],
    freeQuota: "US$ 50 em créditos grátis no cadastro, sem cartão e sem prazo de validade.",
    models: ["Universal", "Universal-Streaming"],
    url: "https://www.assemblyai.com",
    docsUrl: "https://www.assemblyai.com/docs",
    requiresApiKey: true,
    caveat: "Os créditos grátis não valem para o LLM Gateway.",
    tags: ["stt", "diarização", "sentimento", "transcrição"],
  },
];
