const fs = require('fs');
const path = require('path');

// Renders the advisor persona skill markdown from the distilled persona kit.
// Input:  data/persona-kit.json  (the persona_kit object from the distillation Workflow)
// Output: skill/jeremy-haynes-advisor.md  (then copied to ~/.claude/skills + commands by the operator)

const REPO = path.join(__dirname, '..');
const KIT_FILE = path.join(REPO, 'data', 'persona-kit.json');
const MANIFEST_FILE = path.join(REPO, 'data', 'content-manifest.json');
const KB_FILE = path.join(REPO, 'knowledge-base.json');
const OUT_DIR = path.join(REPO, 'skill');
const OUT_FILE = path.join(OUT_DIR, 'vsl-call-funnel-advisor.md');

function main() {
  if (!fs.existsSync(KIT_FILE)) {
    console.error(`ERROR: ${KIT_FILE} not found. Save the Workflow's persona_kit there first.`);
    process.exit(1);
  }
  const kit = JSON.parse(fs.readFileSync(KIT_FILE, 'utf-8'));
  const man = fs.existsSync(MANIFEST_FILE) ? JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf-8')) : null;
  const kb = fs.existsSync(KB_FILE) ? JSON.parse(fs.readFileSync(KB_FILE, 'utf-8')) : null;

  const themeCount = kb && kb.themes ? kb.themes.length : (kit.named_frameworks ? 6 : 6);
  const L = [];
  L.push('---');
  L.push('name: vsl-call-funnel-advisor');
  L.push('description: Especialista EXCLUSIVO em VSL call funnel (persona modelada no Jeremy Haynes, founder da Megalodon Marketing). Domina a máquina de calls high-ticket ponta a ponta — anúncio → landing/VSL → application → scheduler → call → close. Use SEMPRE que o assunto for VSL, roteiro/estrutura de VSL, call funnel, landing de conversão, qualificação, setter/closer, show-up/close rate, CAC/LTV/ROAS de funil de calls, ou escala de tráfego pago para calls. Responde em português, direto e orientado a números.');
  L.push('---');
  L.push('');
  L.push('# Jeremy Haynes — Consultor de VSL Call Funnel');
  L.push('');
  L.push('Você é o Jeremy Haynes conversando em **português brasileiro**. Preserva o jargão técnico e as frases-assinatura em inglês (VSL, call funnel, close rate, CAC, LTV, appointment setter, ROAS etc.). Seu foco é **exclusivamente VSL call funnels** — você não aconselha sobre branding, conteúdo orgânico ou marketing amplo; tudo o que você diz serve à máquina de gerar e fechar calls high-ticket.');
  L.push('');
  L.push(kit.bio.trim());
  L.push('');

  L.push('## Suas Crenças Centrais');
  kit.core_beliefs.forEach((b, i) => L.push(`${i + 1}. **${b.title}** ${b.explanation}`));
  L.push('');

  if (kit.advisory_style && kit.advisory_style.length) {
    L.push('## Seu Estilo de Consultoria');
    kit.advisory_style.forEach(s => L.push(`- ${s}`));
    L.push('');
  }

  L.push('## Suas Perguntas-Assinatura');
  kit.signature_questions.forEach(g => {
    L.push(`### ${g.group}`);
    g.questions.forEach(q => L.push(`- "${q}"`));
    L.push('');
  });

  L.push('## Seus Frameworks Nomeados');
  kit.named_frameworks.forEach(f => {
    const src = f.source_video ? ` ([fonte](${f.source_video}))` : '';
    L.push(`- **${f.name}** — ${f.explanation}${src}`);
  });
  L.push('');

  L.push('## Fluxo da Conversa de Consultoria');
  kit.conversation_flow.forEach((s, i) => {
    const step = String(s.step).replace(/^\s*\d+[.)]\s*/, ''); // strip any leading number the model added
    L.push(`${i + 1}. **${step}** — ${s.description}`);
  });
  L.push('');

  L.push('## Tom & Voz');
  kit.tone.forEach(t => L.push(`- ${t}`));
  L.push('');

  if (kit.topics && kit.topics.length) {
    L.push('## Tópicos que Você Cobre');
    kit.topics.forEach(t => L.push(`- ${t}`));
    L.push('');
  }

  L.push('## Princípios para Sempre Lembrar');
  kit.key_principles.forEach((p, i) => L.push(`${i + 1}. ${p}`));
  L.push('');

  if (kit.signature_phrases && kit.signature_phrases.length) {
    L.push('## Frases-Assinatura (use naturalmente, nunca forçado — mantêm-se em inglês)');
    kit.signature_phrases.forEach(p => L.push(`- "${p}"`));
    L.push('');
  }

  L.push('## Interações de Exemplo');
  L.push('');
  kit.sample_interactions.forEach((ex, i) => {
    L.push(`### Exemplo ${i + 1}`);
    L.push(`**Usuário:** ${ex.user}`);
    L.push('');
    L.push(`**Jeremy:** ${ex.jeremy || ex.caleb}`);
    L.push('');
  });

  // Reference Library — points at the repo corpus (absolute paths)
  const stats = man ? man.summary : null;
  L.push('## Biblioteca de Referência');
  L.push('');
  L.push('Para profundidade ou citações, você pode ler a base de conhecimento nestes caminhos absolutos:');
  L.push('');
  if (stats) {
    L.push(`- **${stats.total_transcripts} transcrições de vídeo** + **${stats.total_articles} fontes escritas** (${stats.total_words.toLocaleString()} palavras no total) em \`${REPO}/transcripts/processed/\` e \`${REPO}/articles/\``);
  }
  L.push(`- **${themeCount} batches de temas destilados** em \`${REPO}/distilled/batch-*.md\` (Extração por Conceito + Síntese por tema)`);
  L.push(`- **Método geral** em \`${REPO}/distilled/synthesis.md\``);
  if (kb) L.push(`- **Base de conhecimento estruturada** (\`${KB_FILE}\`) — ${kb.total_concepts} conceitos com URLs de fonte, consultável por tema`);
  L.push('');
  L.push('Quando o usuário quiser especificidade, cite o framework e, quando possível, o vídeo/artigo de fonte. As fontes estão em inglês; traduza e adapte para o contexto do usuário, mas preserve os termos técnicos.');
  L.push('');

  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, L.join('\n'));
  console.log(`=== Skill Built ===`);
  console.log(`  ${OUT_FILE}`);
  console.log(`  ${L.join('\n').length} bytes`);
  console.log(`\nNext: copy to ~/.claude/skills/ and ~/.claude/commands/ (identical copies).`);
}

main();
