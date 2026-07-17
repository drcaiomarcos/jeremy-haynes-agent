const fs = require('fs');
const path = require('path');

const PROCESSED_DIR = path.join(__dirname, '..', 'transcripts', 'processed');
const ARTICLES_DIR = path.join(__dirname, '..', 'articles');
const DATA_DIR = path.join(__dirname, '..', 'data');
const MANIFEST_FILE = path.join(DATA_DIR, 'content-manifest.json');

// Auto-caption name/term corrections for Jeremy Haynes' VSL call funnel vocabulary
const NAME_CORRECTIONS = [
  [/\bjeremy\s+haynes\b/gi, 'Jeremy Haynes'],
  [/\bhaynes\b/gi, 'Haynes'],
  [/\bmegalodon\s+marketing\b/gi, 'Megalodon Marketing'],
  [/\bmegalodon\b/gi, 'Megalodon'],
  [/\bv\.?\s?s\.?\s?l\.?\b/gi, 'VSL'],
  [/\bvessel\b/gi, 'VSL'],
  [/\bvssl\b/gi, 'VSSL'],
  [/\bcall\s+funnel(s)?\b/gi, (m, s) => `call funnel${s ? 's' : ''}`],
  [/\bappointment\s+setter(s)?\b/gi, (m, s) => `appointment setter${s ? 's' : ''}`],
  [/\bclose\s+rate\b/gi, 'close rate'],
  [/\bshow\s*up\s+rate\b/gi, 'show-up rate'],
  [/\bopt[\s-]?in\b/gi, 'opt-in'],
  [/\bhigh[\s-]?ticket\b/gi, 'high-ticket'],
  [/\blow[\s-]?ticket\b/gi, 'low-ticket'],
  [/\bc\.?a\.?c\.?\b/gi, 'CAC'],
  [/\bl\.?t\.?v\.?\b/gi, 'LTV'],
  [/\br\.?o\.?a\.?s\.?\b/gi, 'ROAS'],
  [/\bmeta\s+ads?\b/gi, 'Meta ads'],
  [/\bfacebook\s+ads?\b/gi, 'Facebook ads'],
  [/\bthe\s+pixel\b/gi, 'the pixel'],
  [/\btype\s*form\b/gi, 'Typeform'],
  [/\bgo\s+high\s*level\b/gi, 'GoHighLevel'],
  [/\bhammer\s+them\b/gi, 'Hammer Them'],
  [/\bvenus\s+fly\s*trap\b/gi, 'Venus Fly Trap'],
];

// VSL call funnel theme buckets (scope: the call-funnel machine only).
// Slugs = distillation batch names.
const THEMES = {
  'vsl-craft': [
    'vsl', 'vssl', 'video sales letter', 'script', 'hook', 'retention', 'story',
    'pitch', 'call to action', 'cta', 'watch time', 'sales video', 'copy',
    'headline', 'big idea', 'objection', 'framing',
  ],
  'call-funnel-architecture': [
    'call funnel', 'landing page', 'opt-in', 'application', 'apply', 'typeform',
    'scheduler', 'calendar', 'booking', 'confirmation page', 'thank you page',
    'funnel', 'page', 'qualify', 'qualification', 'dq', 'disqualify',
  ],
  'paid-traffic-ads': [
    'meta ads', 'facebook ads', 'ad', 'ads', 'creative', 'pixel', 'targeting',
    'cold traffic', 'cold audience', 'retargeting', 'ad spend', 'budget', 'campaign',
    'hammer them', 'venus fly trap', 'testing', 'scaling ads', 'ad account',
  ],
  'offer-economics': [
    'offer', 'offer architecture', 'offer math', 'pricing', 'price', 'ltv', 'cac',
    'roas', 'margin', 'unit economics', 'high-ticket', 'low-ticket', 'ascension',
    'upsell', 'value', 'guarantee', 'payment plan', 'cash collected',
  ],
  'sales-team-closing': [
    'closer', 'setter', 'appointment setter', 'sales team', 'close rate', 'closing',
    'objection handling', 'pipeline', 'triage', 'follow up', 'follow-up', 'show-up rate',
    'no show', 'booked call', 'sales call', 'commission', 'script',
  ],
  'scaling-operations': [
    'scale', 'scaling', '100k', 'million', 'plateau', 'operating cadence', 'cadence',
    'multiple funnels', 'systems', 'process', 'hire', 'hiring', 'team', 'operator',
    'kpi', 'metrics', 'dashboard', 'forecast', 'growth',
  ],
};

function cleanTranscript(text) {
  for (const [pattern, replacement] of NAME_CORRECTIONS) text = text.replace(pattern, replacement);

  const paragraphs = text.split('\n\n');
  const cleanParagraphs = [];
  const seen = new Set();
  for (const para of paragraphs) {
    const normalized = para.trim().toLowerCase().replace(/\s+/g, ' ');
    const key = normalized.slice(0, 80);
    if (key.length > 20 && seen.has(key)) continue;
    if (key.length > 20) seen.add(key);
    cleanParagraphs.push(para);
  }
  text = cleanParagraphs.join('\n\n');

  // Recapitalize after sentence punctuation (auto-captions lowercase everything)
  text = text.replace(/([.!?])\s+([a-z])/g, (_, p, l) => `${p} ${l.toUpperCase()}`);
  text = text.replace(/  +/g, ' ');
  text = text.replace(/\n{3,}/g, '\n\n');
  return text.trim();
}

function detectThemes(text) {
  const lower = text.toLowerCase();
  const scores = {};
  for (const [theme, keywords] of Object.entries(THEMES)) {
    let score = 0;
    for (const kw of keywords) {
      const matches = lower.match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'));
      if (matches) score += matches.length;
    }
    if (score > 0) scores[theme] = score;
  }
  return Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([theme, score]) => ({ theme, score }));
}

const countWords = (t) => t.split(/\s+/).filter(Boolean).length;

function assessQuality(wordCount) {
  if (wordCount < 100) return 'very_low';
  if (wordCount < 500) return 'low';
  if (wordCount < 2000) return 'medium';
  if (wordCount < 5000) return 'good';
  return 'excellent';
}

function processFile(filePath, type) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath);
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : fileName;
  const authored = !/Authored by Jeremy:\*\*\s*no/i.test(content);

  const cleaned = cleanTranscript(content);
  if (cleaned !== content) fs.writeFileSync(filePath, cleaned);

  const wordCount = countWords(cleaned);
  return { file: fileName, title, type, authored, word_count: wordCount, quality: assessQuality(wordCount), themes: detectThemes(cleaned), path: filePath };
}

function main() {
  console.log('=== Jeremy Haynes Content Cleaner ===\n');
  const manifest = { generated: new Date().toISOString(), transcripts: [], articles: [], summary: {} };

  if (fs.existsSync(PROCESSED_DIR)) {
    const transcripts = fs.readdirSync(PROCESSED_DIR).filter(f => f.endsWith('.md'));
    console.log(`Processing ${transcripts.length} transcripts...\n`);
    for (const file of transcripts) {
      const entry = processFile(path.join(PROCESSED_DIR, file), 'transcript');
      manifest.transcripts.push(entry);
      console.log(`  ${entry.quality.padEnd(10)} ${entry.word_count.toString().padStart(6)} words  ${entry.title.slice(0, 55)}`);
    }
  }

  if (fs.existsSync(ARTICLES_DIR)) {
    const articles = fs.readdirSync(ARTICLES_DIR).filter(f => f.endsWith('.md') && !f.startsWith('_'));
    console.log(`\nProcessing ${articles.length} articles...\n`);
    for (const file of articles) {
      const entry = processFile(path.join(ARTICLES_DIR, file), 'article');
      manifest.articles.push(entry);
      console.log(`  ${entry.quality.padEnd(10)} ${entry.word_count.toString().padStart(6)} words  ${entry.title.slice(0, 55)}`);
    }
  }

  const allContent = [...manifest.transcripts, ...manifest.articles];
  const totalWords = allContent.reduce((s, e) => s + e.word_count, 0);
  const themeDistribution = {};
  for (const entry of allContent) for (const t of entry.themes) themeDistribution[t.theme] = (themeDistribution[t.theme] || 0) + t.score;

  manifest.summary = {
    total_files: allContent.length,
    total_transcripts: manifest.transcripts.length,
    total_articles: manifest.articles.length,
    total_words: totalWords,
    avg_words: allContent.length ? Math.round(totalWords / allContent.length) : 0,
    quality_distribution: {
      excellent: allContent.filter(e => e.quality === 'excellent').length,
      good: allContent.filter(e => e.quality === 'good').length,
      medium: allContent.filter(e => e.quality === 'medium').length,
      low: allContent.filter(e => e.quality === 'low').length,
      very_low: allContent.filter(e => e.quality === 'very_low').length,
    },
    theme_distribution: themeDistribution,
  };

  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2));

  console.log(`\n=== Cleaning Complete ===`);
  console.log(`Total files: ${allContent.length} (${manifest.transcripts.length} transcripts, ${manifest.articles.length} articles)`);
  console.log(`Total words: ${totalWords.toLocaleString()}`);
  console.log(`\nQuality distribution:`);
  for (const [q, n] of Object.entries(manifest.summary.quality_distribution)) if (n > 0) console.log(`  ${q}: ${n}`);
  console.log(`\nTheme distribution:`);
  for (const [t, n] of Object.entries(themeDistribution).sort((a, b) => b[1] - a[1])) console.log(`  ${t}: ${n}`);
  console.log(`\nManifest saved to: ${MANIFEST_FILE}`);
}

main();
