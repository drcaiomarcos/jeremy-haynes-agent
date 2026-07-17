# Jeremy Haynes Agent — Consultor de VSL Call Funnel

Agente-persona (padrão MEV Brasil) modelado no **Jeremy Haynes** (founder da Megalodon Marketing; 4.000+ alunos; testado em 41+ negócios). Foco **exclusivo em VSL call funnels** — a máquina completa: anúncio → landing com VSL → application → scheduler → call de vendas → close.

O pipeline faz scrape do canal do YouTube `@JeremyHaynesTraining` e do blog `jeremyhaynes.com`, destila o conteúdo por tema (etapa in-session pelo Claude) e compila um **skill + slash command** em PT-BR (`/vsl-call-funnel-advisor`), além de um `knowledge-base.json` estruturado para retrieval/citação.

## Pipeline

Todos os scripts são **Node.js CommonJS puro, zero dependências npm, sem `.env`/API key**. Dependem apenas de CLIs no PATH: `yt-dlp`, `ffmpeg` e (fallback) whisper.cpp.

| # | Script | O que faz | Depende de |
|---|--------|-----------|------------|
| 01 | `01-discover-videos.js` | Crawl das abas do canal via `yt-dlp --flat-playlist`; prioriza por duração. → `data/video-urls.json` | `yt-dlp` |
| 02 | `02-download-captions.js` | Baixa captions em inglês (manual→auto), converte VTT→Markdown. Sem captions → `data/needs-whisper.json`. → `transcripts/processed/*.md` | `yt-dlp` |
| 02b | `02b-whisper-fallback.js` | Só para vídeos sem caption: `yt-dlp -x` → WAV 16k → whisper.cpp `large-v3-turbo`. | `yt-dlp`, `ffmpeg`, whisper.cpp |
| 03 | `03-scrape-sources.js` | Descobre e baixa os posts do blog: crawl de `/skills/` + long-form curados. `https` nativo. Pula os já baixados. → `articles/*.md` | Node built-ins |
| 04 | `04-clean-transcripts.js` | Corrige jargão (`NAME_CORRECTIONS`), deduplica, tagueia 6 temas, mede qualidade. → `data/content-manifest.json` | Node built-ins |
| — | **Distilação** (in-session) | Claude lê o corpus por tema e produz `data/distillation-raw.json` + `data/persona-kit.json`. | Claude Code |
| 05 | `05-build-knowledge-base.js` | Renderiza `distilled/batch-*.md` + `synthesis.md` + `knowledge-base.json`. | Node built-ins |
| 06 | `06-build-skill.js` | Renderiza `skill/vsl-call-funnel-advisor.md` (persona em PT-BR). | Node built-ins |

## Temas (escopo VSL call funnel)

1. `vsl-craft` — estrutura/roteiro do VSL, hooks, retenção, copy.
2. `call-funnel-architecture` — landing, application, scheduler, confirmation pages, qualificação.
3. `paid-traffic-ads` — Meta ads, pixel, creative testing, "Hammer Them", "Venus Fly Trap", scaling.
4. `offer-economics` — offer architecture, offer math/pricing, LTV, CAC, ROAS, high-ticket.
5. `sales-team-closing` — setters, closers, pipeline triage, close rate, show-up rate.
6. `scaling-operations` — 100k→1m, operating cadence, múltiplos funis, plateau.

## Como rodar

```bash
node scripts/01-discover-videos.js
node scripts/02-download-captions.js
node scripts/02b-whisper-fallback.js   # só se needs-whisper.json não vazio
node scripts/03-scrape-sources.js       # re-rodável; pula os já baixados
node scripts/04-clean-transcripts.js
# --- distilação in-session pelo Claude → data/distillation-raw.json + data/persona-kit.json ---
node scripts/05-build-knowledge-base.js
node scripts/06-build-skill.js
# instalar:
cp skill/vsl-call-funnel-advisor.md ~/.claude/skills/
cp skill/vsl-call-funnel-advisor.md ~/.claude/commands/
```

## Uso

`/vsl-call-funnel-advisor` (slash command) ou auto-trigger quando o assunto for VSL call funnel. A persona responde em PT-BR, preservando termos técnicos e frases-assinatura em inglês, e cita frameworks com a fonte.

## Conformidade

Conteúdo público (YouTube + blog). Frases-assinatura verbatim são atribuídas à fonte. O agente é ferramenta de estudo/aplicação da metodologia, não redistribui o conteúdo bruto.
