"use client";

import { useMemo, useState } from "react";
import {
  FREE_AIS,
  FREE_AIS_VERIFIED_AT,
  FREE_AI_CATEGORY_LABELS,
  FREE_TIER_LABELS,
  REAL_FREE_TIERS,
  type FreeAi,
  type FreeAiCategory,
  type FreeTier,
} from "@/lib/free-ais";

const CATEGORIES: { key: FreeAiCategory | "all"; label: string }[] = [
  { key: "all", label: "Tudo" },
  ...(Object.keys(FREE_AI_CATEGORY_LABELS) as FreeAiCategory[]).map((k) => ({ key: k, label: FREE_AI_CATEGORY_LABELS[k] })),
];

type TierFilter = "all" | "hubd" | "real" | "recorrente" | "creditos" | "sem-chave" | "open-source";

const TIER_FILTERS: { key: TierFilter; label: string; test: (ai: FreeAi) => boolean }[] = [
  { key: "all", label: "Qualquer acesso", test: () => true },
  { key: "hubd", label: "Já no hubd", test: (ai) => !!ai.inHubd },
  { key: "real", label: "Grátis na API", test: (ai) => ai.freeTier.some((t) => REAL_FREE_TIERS.includes(t)) },
  { key: "recorrente", label: FREE_TIER_LABELS.recorrente, test: (ai) => ai.freeTier.includes("recorrente") },
  { key: "creditos", label: FREE_TIER_LABELS.creditos, test: (ai) => ai.freeTier.includes("creditos") },
  { key: "sem-chave", label: "Sem API Key", test: (ai) => !ai.requiresApiKey },
  { key: "open-source", label: "Open Source", test: (ai) => !!ai.openSource },
];

const TIER_ORDER: FreeTier[] = ["recorrente", "sem-chave", "user-pays", "creditos", "programa", "app", "pago"];

function tierClass(t: FreeTier) {
  if (t === "recorrente" || t === "sem-chave" || t === "user-pays") return "badge lime";
  if (t === "creditos") return "badge";
  return "badge mute";
}

const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function haystack(ai: FreeAi) {
  return normalize(
    [ai.name, ai.provider, ai.description, ai.freeQuota, ...ai.models, ...(ai.tags ?? []), ...ai.categories.map((c) => FREE_AI_CATEGORY_LABELS[c])].join(" "),
  );
}

export default function Gratis() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FreeAiCategory | "all">("all");
  const [tier, setTier] = useState<TierFilter>("all");

  const indexed = useMemo(
    () =>
      FREE_AIS.map((ai) => ({ ai, text: haystack(ai) })).sort(
        (a, b) => TIER_ORDER.indexOf(a.ai.freeTier[0]) - TIER_ORDER.indexOf(b.ai.freeTier[0]),
      ),
    [],
  );

  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const tierTest = TIER_FILTERS.find((t) => t.key === tier)!.test;
  const list = indexed
    .filter(({ ai }) => category === "all" || ai.categories.includes(category))
    .filter(({ ai }) => tierTest(ai))
    .filter(({ text }) => terms.every((t) => text.includes(t)))
    .map(({ ai }) => ai);

  return (
    <main className="page">
      <section className="hero">
        <h1>IAs grátis para testar</h1>
        <p className="sub" style={{ position: "relative", maxWidth: 720 }}>
          APIs e ferramentas de imagem, vídeo, áudio, texto e código com cota gratuita, créditos iniciais ou acesso sem chave. Os termos mudam com frequência; confira sempre no site do fornecedor.
        </p>
        <form className="searchbar" onSubmit={(e) => e.preventDefault()}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nome, modelo ou recurso (ex.: FLUX, whisper, tts)…" aria-label="Buscar IAs" />
          {query && (
            <button type="button" className="btn ghost sm" onClick={() => setQuery("")}>
              Limpar
            </button>
          )}
        </form>
      </section>

      <section className="col" style={{ gap: 12 }}>
        <div className="chips" role="group" aria-label="Categoria">
          {CATEGORIES.map((c) => (
            <button key={c.key} className={`chip ${category === c.key ? "on" : ""}`} onClick={() => setCategory(c.key)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="Tipo de gratuidade">
          {TIER_FILTERS.map((t) => (
            <button key={t.key} className={`chip ${tier === t.key ? "on" : ""}`} onClick={() => setTier(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
        <span className="muted small">
          {list.length} de {FREE_AIS.length} · termos conferidos em {FREE_AIS_VERIFIED_AT}
        </span>
      </section>

      {list.length === 0 ? (
        <div className="card col" style={{ alignItems: "center" }}>
          <b>Nenhuma IA encontrada.</b>
          <span className="small muted">Tente outro termo ou limpe os filtros.</span>
        </div>
      ) : (
        <section className="ai-grid">
          {list.map((ai) => (
            <AiCard key={ai.id} ai={ai} />
          ))}
        </section>
      )}
    </main>
  );
}

function AiCard({ ai }: { ai: FreeAi }) {
  return (
    <article className="ai-card">
      <div className="col" style={{ gap: 4 }}>
        <div className="row between" style={{ alignItems: "flex-start" }}>
          <b style={{ fontSize: 16 }}>{ai.name}</b>
          <span className="muted small" style={{ whiteSpace: "nowrap" }}>
            {ai.categories.map((c) => FREE_AI_CATEGORY_LABELS[c]).join(" · ")}
          </span>
        </div>
        <span className="muted small">{ai.provider}</span>
      </div>

      <div className="row wrap" style={{ gap: 6 }}>
        {ai.freeTier.map((t) => (
          <span key={t} className={tierClass(t)}>
            {FREE_TIER_LABELS[t]}
          </span>
        ))}
        {!ai.requiresApiKey && !ai.freeTier.includes("sem-chave") && <span className="badge lime">Sem API Key</span>}
        {ai.openSource && <span className="badge blue">Open Source</span>}
        {ai.requiresCard && <span className="badge mute">Pede cartão</span>}
        {ai.inHubd && <span className="badge lime">Já no hubd</span>}
      </div>

      <span className="small" style={{ color: "var(--text-2)", lineHeight: 1.45 }}>
        {ai.description}
      </span>
      <div className="quota">{ai.freeQuota}</div>
      {ai.caveat && <span className="caveat">⚠ {ai.caveat}</span>}
      {ai.hubdNote && (
        <span className="small" style={{ color: "var(--accent)", lineHeight: 1.45 }}>
          ✦ No hubd: {ai.hubdNote}
        </span>
      )}

      <div className="models" aria-label="Modelos">
        {ai.models.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <div className="links">
        <a href={ai.url} target="_blank" rel="noopener noreferrer">
          Site ↗
        </a>
        {ai.docsUrl && (
          <a href={ai.docsUrl} target="_blank" rel="noopener noreferrer">
            Documentação ↗
          </a>
        )}
      </div>
    </article>
  );
}
