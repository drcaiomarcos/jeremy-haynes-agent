const fs = require('fs');
const path = require('path');

// Consumes the structured distillation output (produced by the in-session Workflow and
// saved to data/distillation-raw.json) and emits:
//   - distilled/batch-<theme>.md   (human-readable, for the skill's Reference Library)
//   - distilled/synthesis.md       (cross-theme synthesis)
//   - knowledge-base.json          (flat array of concept entries, prompt format)
//
// Expected shape of data/distillation-raw.json:
// {
//   "generated": "ISO",
//   "themes": [
//     { "theme": "slug", "title": "Human Title",
//       "sources": [{ "title","file","url","authored" }],
//       "concepts": [{ "concept","description","framework","theme",
//                      "key_questions":[], "actionable_techniques":[],
//                      "signature_phrases":[], "source_title","source_video" }],
//       "synthesis": "markdown string" }
//   ],
//   "global_synthesis": "markdown string"
// }

const DATA_DIR = path.join(__dirname, '..', 'data');
const DISTILLED_DIR = path.join(__dirname, '..', 'distilled');
const RAW_FILE = path.join(DATA_DIR, 'distillation-raw.json');
const KB_FILE = path.join(__dirname, '..', 'knowledge-base.json');

function renderBatch(t) {
  const lines = [];
  lines.push(`# Batch: ${t.title}`);
  lines.push('');
  lines.push(`> Theme slug: \`${t.theme}\` — distilled from ${t.sources.length} sources.`);
  lines.push('');
  lines.push('## Extraction by Concept');
  lines.push('');
  t.concepts.forEach((c, i) => {
    lines.push(`### ${i + 1}. ${c.concept}`);
    if (c.framework) lines.push(`**Core Framework:** ${c.framework}`);
    if (c.source_video) lines.push(`**Source:** [${c.source_title || 'video'}](${c.source_video})`);
    lines.push('');
    if (c.description) { lines.push(c.description); lines.push(''); }
    if (c.key_questions && c.key_questions.length) {
      lines.push('**Key Advisory Questions:**');
      c.key_questions.forEach(q => lines.push(`- "${q}"`));
      lines.push('');
    }
    if (c.actionable_techniques && c.actionable_techniques.length) {
      lines.push('**Actionable Techniques:**');
      c.actionable_techniques.forEach((a, k) => lines.push(`${k + 1}. ${a}`));
      lines.push('');
    }
    if (c.signature_phrases && c.signature_phrases.length) {
      lines.push('**Signature Phrases:**');
      c.signature_phrases.forEach(p => lines.push(`- "${p}"`));
      lines.push('');
    }
    lines.push('---');
    lines.push('');
  });
  if (t.synthesis) {
    lines.push('## Cross-Cutting Synthesis');
    lines.push('');
    lines.push(t.synthesis);
    lines.push('');
  }
  lines.push('## Sources');
  lines.push('');
  t.sources.forEach(s => lines.push(`- ${s.authored === false ? '(guest) ' : ''}[${s.title}](${s.url || ''}) — \`${s.file || ''}\``));
  lines.push('');
  return lines.join('\n');
}

function main() {
  if (!fs.existsSync(RAW_FILE)) {
    console.error(`ERROR: ${RAW_FILE} not found. Run the distillation Workflow first and save its output there.`);
    process.exit(1);
  }
  if (!fs.existsSync(DISTILLED_DIR)) fs.mkdirSync(DISTILLED_DIR, { recursive: true });

  const raw = JSON.parse(fs.readFileSync(RAW_FILE, 'utf-8'));
  const kb = [];
  let batchCount = 0;

  for (const t of raw.themes || []) {
    fs.writeFileSync(path.join(DISTILLED_DIR, `batch-${t.theme}.md`), renderBatch(t));
    batchCount++;
    for (const c of t.concepts || []) {
      kb.push({
        concept: c.concept,
        theme: t.theme,
        description: c.description || '',
        framework: c.framework || null,
        key_questions: c.key_questions || [],
        actionable_techniques: c.actionable_techniques || [],
        signature_phrases: c.signature_phrases || [],
        source_title: c.source_title || null,
        source_video: c.source_video || null,
      });
    }
  }

  if (raw.global_synthesis) {
    fs.writeFileSync(path.join(DISTILLED_DIR, 'synthesis.md'),
      `# Síntese entre Temas — Método de VSL Call Funnel do Jeremy Haynes\n\n${raw.global_synthesis}\n`);
  }

  fs.writeFileSync(KB_FILE, JSON.stringify({
    generated: raw.generated || new Date().toISOString(),
    subject: 'Jeremy Haynes',
    domain: 'VSL call funnels',
    total_concepts: kb.length,
    themes: (raw.themes || []).map(t => t.theme),
    concepts: kb,
  }, null, 2));

  console.log(`=== Knowledge Base Built ===`);
  console.log(`  Batches written: ${batchCount}`);
  console.log(`  Concepts in KB: ${kb.length}`);
  console.log(`  KB file: ${KB_FILE}`);
}

main();
