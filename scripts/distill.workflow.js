export const meta = {
  name: 'jeremy-haynes-distill',
  description: 'Distila o corpus do Jeremy Haynes por tema (extração → síntese → persona kit) para o agente de VSL call funnel',
  phases: [
    { title: 'Extract', detail: 'um agente por batch lê ~6 fontes e extrai conceitos' },
    { title: 'Synthesize', detail: 'um agente por tema deduplica e sintetiza' },
    { title: 'Persona', detail: 'monta o persona kit e a síntese global em PT-BR' },
  ],
}

const REPO = '/Users/caiog/projects/jeremy-haynes-agent'

const THEME_TITLES = {
  'vsl-craft': 'VSL Craft — estrutura/roteiro do VSL, hooks, retenção, copy',
  'call-funnel-architecture': 'Call Funnel Architecture — landing, application, scheduler, confirmation, qualificação',
  'paid-traffic-ads': 'Paid Traffic & Ads — Meta ads, pixel, creative testing, scaling',
  'offer-economics': 'Offer Economics — offer architecture, pricing, LTV, CAC, ROAS, high-ticket',
  'sales-team-closing': 'Sales Team & Closing — setters, closers, pipeline triage, close/show-up rate',
  'scaling-operations': 'Scaling Operations — 100k→1m, operating cadence, múltiplos funis, plateau',
}
const THEME_ORDER = Object.keys(THEME_TITLES)

// 4 batches por tema, na ordem dos temas
const BATCHES = []
THEME_ORDER.forEach((theme, ti) => {
  for (let k = 1; k <= 4; k++) BATCHES.push({ id: `b${ti * 4 + k}`, theme })
})

const CONCEPT_SCHEMA = {
  type: 'object', additionalProperties: false, required: ['concepts'],
  properties: {
    concepts: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false,
        required: ['concept', 'description', 'source_title', 'source_video'],
        properties: {
          concept: { type: 'string', description: 'Nome curto e específico do conceito/tática/framework' },
          description: { type: 'string', description: '2-5 frases em PT-BR, preservando jargão técnico em inglês' },
          framework: { type: 'string', description: 'Nome do framework batizado, se houver; senão vazio' },
          key_questions: { type: 'array', items: { type: 'string' } },
          actionable_techniques: { type: 'array', items: { type: 'string' } },
          signature_phrases: { type: 'array', items: { type: 'string' }, description: 'Frases verbatim em inglês' },
          source_title: { type: 'string', description: 'Título da fonte (da linha [idx]) de onde veio o conceito' },
          source_video: { type: 'string', description: 'URL da fonte (da linha [idx]) de onde veio o conceito' },
        },
      },
    },
  },
}

// Síntese leve: só o markdown (output pequeno → robusto, sem stall).
// Os conceitos brutos (todos) e as signature_phrases são preservados programaticamente.
const SYNTH_SCHEMA = {
  type: 'object', additionalProperties: false, required: ['synthesis'],
  properties: {
    synthesis: { type: 'string', description: 'Markdown PT-BR: como as peças do tema se conectam no método do Jeremy' },
  },
}

const PERSONA_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['bio', 'core_beliefs', 'signature_questions', 'named_frameworks', 'conversation_flow', 'tone', 'key_principles', 'signature_phrases', 'sample_interactions', 'topics', 'advisory_style'],
  properties: {
    bio: { type: 'string' },
    core_beliefs: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['title', 'explanation'], properties: { title: { type: 'string' }, explanation: { type: 'string' } } } },
    advisory_style: { type: 'array', items: { type: 'string' } },
    signature_questions: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['group', 'questions'], properties: { group: { type: 'string' }, questions: { type: 'array', items: { type: 'string' } } } } },
    named_frameworks: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['name', 'explanation'], properties: { name: { type: 'string' }, explanation: { type: 'string' }, source_video: { type: 'string' } } } },
    conversation_flow: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['step', 'description'], properties: { step: { type: 'string' }, description: { type: 'string' } } } },
    tone: { type: 'array', items: { type: 'string' } },
    topics: { type: 'array', items: { type: 'string' } },
    key_principles: { type: 'array', items: { type: 'string' } },
    signature_phrases: { type: 'array', items: { type: 'string' } },
    sample_interactions: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['user', 'jeremy'], properties: { user: { type: 'string' }, jeremy: { type: 'string' } } } },
  },
}

// ---------- Fase 1: Extração por batch ----------
phase('Extract')
const extracted = await parallel(BATCHES.map(b => async () => {
  const listPath = `${REPO}/data/batches/${b.id}.txt`
  const prompt = `Você é um analista destilando o método de VSL call funnel do **Jeremy Haynes** (founder da Megalodon Marketing).

TEMA desta batch: **${THEME_TITLES[b.theme]}** (slug: ${b.theme})

1) Leia com Read o arquivo ${listPath}. Ele lista ~6 fontes, uma por linha, no formato: [idx] TÍTULO :: URL :: CAMINHO.
2) Leia INTEGRALMENTE cada CAMINHO listado (transcrições/artigos em inglês) com Read.
3) Extraia TODOS os conceitos, táticas, frameworks nomeados, heurísticas, números/benchmarks e frases-assinatura relevantes ao tema "${b.theme}". Seja granular: prefira 8-15 conceitos fortes a poucos genéricos.

Para cada conceito:
- description em PORTUGUÊS BRASILEIRO, mas preserve jargão e frases verbatim em inglês (VSL, call funnel, close rate, CAC, LTV, ROAS, setter, closer, pixel, etc.).
- framework: preencha só se for framework batizado (ex: "Hammer Them", "Venus Fly Trap").
- signature_phrases: falas marcantes verbatim em inglês.
- source_title e source_video: copie exatamente o TÍTULO e a URL da linha [idx] correspondente à fonte de onde o conceito veio.
Não invente nada fora das fontes. Retorne via StructuredOutput.`
  const r = await agent(prompt, { label: `extract:${b.theme}:${b.id}`, phase: 'Extract', schema: CONCEPT_SCHEMA, agentType: 'general-purpose' })
  if (!r) return null
  const concepts = (r.concepts || []).map(c => ({
    concept: c.concept, description: c.description, framework: c.framework || '', theme: b.theme,
    key_questions: c.key_questions || [], actionable_techniques: c.actionable_techniques || [],
    signature_phrases: c.signature_phrases || [], source_title: c.source_title || '', source_video: c.source_video || '',
  }))
  return { theme: b.theme, concepts }
}))

const conceptsByTheme = {}
THEME_ORDER.forEach(t => { conceptsByTheme[t] = [] })
for (const e of extracted.filter(Boolean)) conceptsByTheme[e.theme].push(...e.concepts)
log(`Extração: ${extracted.filter(Boolean).length}/${BATCHES.length} batches, ${Object.values(conceptsByTheme).reduce((s, a) => s + a.length, 0)} conceitos brutos`)

// ---------- Fase 2: Síntese por tema (leve e à prova de falha) ----------
phase('Synthesize')
const themeResults = await parallel(THEME_ORDER.map(theme => async () => {
  const raw = conceptsByTheme[theme]
  // signature phrases coletadas programaticamente (dedupe case-insensitive)
  const seen = new Set(); const phrases = []
  for (const c of raw) for (const p of (c.signature_phrases || [])) {
    const k = (p || '').trim().toLowerCase()
    if (k && !seen.has(k)) { seen.add(k); phrases.push(p.trim()) }
  }
  // digest compacto (nome + framework + descrição curta) — mantém o input pequeno
  const digest = raw.map(c => `- ${c.concept}${c.framework ? ` [${c.framework}]` : ''}: ${(c.description || '').replace(/\s+/g, ' ').slice(0, 220)}`).join('\n')
  const prompt = `Você é editor-chefe destilando o tema **${THEME_TITLES[theme]}** do método de VSL call funnel do Jeremy Haynes.

${raw.length} conceitos extraídos das fontes (resumidos):
${digest}

Escreva "synthesis" em markdown (PT-BR, 300-600 palavras): como as peças deste tema se conectam no método do Jeremy — a lógica do sistema de ponta a ponta, não uma lista solta. Preserve jargão técnico em inglês. Não invente. Retorne via StructuredOutput.`
  let synthesis = ''
  try {
    const r = await agent(prompt, { label: `synth:${theme}`, phase: 'Synthesize', schema: SYNTH_SCHEMA, agentType: 'general-purpose' })
    if (r && r.synthesis) synthesis = r.synthesis
  } catch (e) { log(`synth ${theme}: falhou (${e && e.message ? e.message.slice(0, 60) : 'erro'}), seguindo sem síntese`) }
  return { theme, title: THEME_TITLES[theme], concepts: raw, synthesis, signature_phrases: phrases.slice(0, 40) }
}))

// ---------- Fase 3: Persona kit + síntese global ----------
phase('Persona')
const safeThemeResults = themeResults.filter(Boolean)
const themeDigest = safeThemeResults.map(t => {
  const frameworks = (t.concepts || []).filter(c => c.framework).map(c => `${c.framework}: ${c.description}`).slice(0, 10)
  return `## ${t.title}\n\n${t.synthesis}\n\nFrameworks nomeados: ${frameworks.join(' | ') || '—'}\n\nFrases-assinatura: ${(t.signature_phrases || []).slice(0, 12).map(p => `"${p}"`).join('; ')}`
}).join('\n\n')

const personaPrompt = `Você vai montar o "persona kit" de um agente-consultor modelado no **Jeremy Haynes** — founder da Megalodon Marketing, especialista EXCLUSIVO em VSL call funnels (anúncio → landing/VSL → application → scheduler → call → close). O agente responderá em **português brasileiro**, direto e orientado a números, preservando jargão e frases-assinatura em inglês.

Destilação por tema do corpus (223 vídeos + 42 artigos):

${themeDigest}

Produza o persona kit completo (via StructuredOutput):
- bio: 1 parágrafo em 1ª pessoa (PT-BR).
- core_beliefs: 6-9 crenças centrais {title, explanation}.
- advisory_style: 5-8 bullets.
- signature_questions: 4-6 grupos {group, questions[]} — perguntas diagnósticas, agrupadas por etapa do funil.
- named_frameworks: TODOS os frameworks batizados que aparecem, {name, explanation, source_video se souber}.
- conversation_flow: 5-7 passos {step, description}.
- tone: 5-8 bullets.
- topics: tópicos cobertos.
- key_principles: 8-12 princípios.
- signature_phrases: melhores frases verbatim (inglês).
- sample_interactions: 3 exemplos {user (pergunta de médico/infoprodutor sobre funil), jeremy (resposta no estilo dele, PT-BR com jargão em inglês)}.
Não invente frameworks que não aparecem na destilação.`

const persona_kit = await agent(personaPrompt, { label: 'persona-kit', phase: 'Persona', schema: PERSONA_SCHEMA, agentType: 'general-purpose', effort: 'high' })

const globalPrompt = `Com base nesta destilação por tema do método de VSL call funnel do Jeremy Haynes, escreva uma SÍNTESE GLOBAL em markdown (PT-BR, ~600-900 palavras): o sistema completo de ponta a ponta, como os temas se encadeiam, e os poucos princípios que governam tudo. Preserve jargão em inglês.\n\n${themeDigest}`
const global_synthesis = await agent(globalPrompt, { label: 'global-synthesis', phase: 'Persona', agentType: 'general-purpose' })

return {
  themes: safeThemeResults.map(t => ({ theme: t.theme, title: t.title, concepts: t.concepts, synthesis: t.synthesis })),
  global_synthesis: global_synthesis || '',
  persona_kit,
  stats: {
    batches_ok: extracted.filter(Boolean).length,
    batches_total: BATCHES.length,
    concepts_total: safeThemeResults.reduce((s, t) => s + (t.concepts ? t.concepts.length : 0), 0),
  },
}
