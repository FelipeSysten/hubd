import "server-only";
import { generateText as geminiText, googleConfigured } from "./google";
import { HttpError } from "./hf";
import { pollinationsKey } from "./free";

// IA de texto do hubd ("Melhorar com IA" e agente do Canvas), com alternativas grátis em cadeia:
// Gemini (GEMINI_API_KEY) → Groq (GROQ_API_KEY) → OpenRouter (OPENROUTER_API_KEY) → Pollinations.
// A Pollinations funciona sem chave (Classic API, ~100 respostas por dia), então sempre há uma opção.
// Se um provedor falhar (cota, fora do ar), o próximo é tentado.

type Opts = { system?: string; schema?: object };

type TextProvider = { name: string; ready: () => boolean; run: (input: string, opts: Opts) => Promise<string> };

/** Chat completions no formato OpenAI (Groq, OpenRouter e Pollinations seguem esse formato). */
function openAiCompatible(
  name: string,
  url: string,
  key: () => string | null,
  model: () => string | null,
  jsonMode = true,
): TextProvider["run"] {
  return async (input, opts) => {
    const system = [opts.system, opts.schema ? `Responda SOMENTE com um objeto JSON válido (sem markdown) que siga este JSON Schema:\n${JSON.stringify(opts.schema)}` : null]
      .filter(Boolean)
      .join("\n\n");
    const k = key();
    const m = model();
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(k ? { Authorization: `Bearer ${k}` } : {}) },
      body: JSON.stringify({
        ...(m ? { model: m } : {}),
        messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: input }],
        ...(opts.schema && jsonMode ? { response_format: { type: "json_object" } } : {}),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(45_000),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = data?.error?.message ?? data?.error ?? `HTTP ${res.status}`;
      throw new HttpError(res.status, `${name}: ${String(typeof msg === "string" ? msg : JSON.stringify(msg)).slice(0, 200)}`);
    }
    const text = String(data?.choices?.[0]?.message?.content ?? "").trim();
    if (!text) throw new HttpError(502, `${name} não retornou texto.`);
    return opts.schema ? extractJson(text, name) : text;
  };
}

/** Modelos fora do Gemini às vezes embrulham o JSON em ```json … ``` ou comentários. */
function extractJson(text: string, name: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) throw new HttpError(502, `${name} não retornou JSON.`);
  const json = text.slice(start, end + 1);
  JSON.parse(json); // valida; se falhar, o próximo provedor é tentado
  return json;
}

const env = (name: string) => () => process.env[name]?.trim() || null;

const PROVIDERS: TextProvider[] = [
  { name: "Gemini", ready: googleConfigured, run: (input, opts) => geminiText(input, opts) },
  {
    name: "Groq",
    ready: () => !!env("GROQ_API_KEY")(),
    run: openAiCompatible("Groq", "https://api.groq.com/openai/v1/chat/completions", env("GROQ_API_KEY"), () => env("GROQ_MODEL")() ?? "openai/gpt-oss-20b"),
  },
  {
    name: "OpenRouter",
    ready: () => !!env("OPENROUTER_API_KEY")(),
    // "openrouter/free" escolhe um dos modelos :free disponíveis no momento.
    run: openAiCompatible("OpenRouter", "https://openrouter.ai/api/v1/chat/completions", env("OPENROUTER_API_KEY"), () => env("OPENROUTER_MODEL")() ?? "openrouter/free"),
  },
  {
    name: "Pollinations",
    ready: () => true,
    run: (input, opts) =>
      pollinationsKey()
        ? openAiCompatible("Pollinations", "https://gen.pollinations.ai/v1/chat/completions", pollinationsKey, () => env("POLLINATIONS_TEXT_MODEL")() ?? "openai/gpt-oss-20b")(input, opts)
        : // Classic API: grátis e sem chave (GPT-OSS 20B), uma requisição por vez.
          openAiCompatible("Pollinations", "https://text.pollinations.ai/openai", () => null, () => null, false)(input, opts),
  },
];

/** Nome do provedor de texto principal (o primeiro configurado). */
export function textProviderName(): string {
  return PROVIDERS.find((p) => p.ready())!.name;
}

export async function generateText(input: string, opts: Opts = {}): Promise<string> {
  const errors: string[] = [];
  for (const p of PROVIDERS) {
    if (!p.ready()) continue;
    try {
      return await p.run(input, opts);
    } catch (e) {
      errors.push(e instanceof Error ? e.message : `${p.name}: erro`);
    }
  }
  throw new HttpError(502, `Nenhuma IA de texto respondeu. ${errors.join(" · ")}`.slice(0, 600));
}
