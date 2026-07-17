const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ARTICLES_DIR = path.join(__dirname, '..', 'articles');

// Jeremy Haynes' own written content on jeremyhaynes.com.
// The bulk lives in the "skills" archive (/skills/) — dozens of tactical posts,
// discovered dynamically below. These curated long-form posts are the deepest
// framework pieces and are always included.
const LONGFORM_SOURCES = [
  { slug: 'longform-build-vsl-call-funnels', url: 'https://jeremyhaynes.com/build-vsl-call-funnels-scale-million-dollar-months/', title: 'How to Build VSL Call Funnels That Scale to Million Dollar Months', source: 'jeremyhaynes.com' },
  { slug: 'longform-vsl-mastery',            url: 'https://jeremyhaynes.com/vsl-mastery-how-to-craft-high-converting-video-sales-letters-that-skyrocket-your-profits/', title: 'VSL Mastery: How to Craft High-Converting Video Sales Letters', source: 'jeremyhaynes.com' },
  { slug: 'longform-hammer-them',            url: 'https://jeremyhaynes.com/hammer-them-advertising-strategy/', title: 'The "Hammer Them" Advertising Strategy', source: 'jeremyhaynes.com' },
  { slug: 'longform-blow-up-call-funnel',    url: 'https://jeremyhaynes.com/how-to-blow-up-your-call-funnel-with-qualified-buyers-fast/', title: 'How To Blow Up Your Call Funnel With Qualified Buyers Fast', source: 'jeremyhaynes.com' },
];

const SKILLS_INDEX = 'https://jeremyhaynes.com/skills/';

function fetch(url, maxRedirects = 5) {
  return new Promise((resolve, reject) => {
    if (maxRedirects <= 0) return reject(new Error('Too many redirects'));
    const protocol = url.startsWith('https') ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    };
    protocol.get(url, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (redirectUrl.startsWith('/')) {
          const parsed = new URL(url);
          redirectUrl = `${parsed.protocol}//${parsed.host}${redirectUrl}`;
        }
        return fetch(redirectUrl, maxRedirects - 1).then(resolve).catch(reject);
      }
      if (res.statusCode >= 400) return reject(new Error(`HTTP ${res.statusCode}`));
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
      res.on('error', reject);
    }).on('error', reject);
  });
}

function extractContent(html) {
  let match = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  if (!match) match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (!match) match = html.match(/<div[^>]*class="[^"]*(?:article-body|post-content|entry-content|story-body|content-text|article__body|article-text|rich-text)[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  if (!match) match = html.match(/<div[^>]*id="(?:content|article|main-content|story)"[^>]*>([\s\S]*?)<\/div>/i);
  if (!match) {
    const paragraphs = html.match(/<p[^>]*>[\s\S]{60,}?<\/p>/gi);
    if (paragraphs && paragraphs.length >= 3) match = [null, paragraphs.join('\n')];
  }
  return match ? match[1] : null;
}

function htmlToMarkdown(html, title, source) {
  let text = html;
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<style[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, c) => `\n# ${c.replace(/<[^>]*>/g, '').trim()}\n`);
  text = text.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, c) => `\n## ${c.replace(/<[^>]*>/g, '').trim()}\n`);
  text = text.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, c) => `\n### ${c.replace(/<[^>]*>/g, '').trim()}\n`);
  text = text.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, c) => `\n#### ${c.replace(/<[^>]*>/g, '').trim()}\n`);
  text = text.replace(/<(strong|b)>([\s\S]*?)<\/(strong|b)>/gi, '**$2**');
  text = text.replace(/<(em|i)>([\s\S]*?)<\/(em|i)>/gi, '*$2*');
  text = text.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');
  text = text.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, c) => `- ${c.replace(/<[^>]*>/g, '').trim()}\n`);
  text = text.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, c) => {
    const clean = c.replace(/<[^>]*>/g, '').trim();
    return clean.split('\n').map(l => `> ${l.trim()}`).join('\n') + '\n';
  });
  text = text.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, c) => `${c.trim()}\n\n`);
  text = text.replace(/<br\s*\/?>/gi, '\n');
  text = text.replace(/<[^>]*>/g, '');
  text = text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/&#x27;/g, "'").replace(/&rsquo;/g, "'").replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"').replace(/&ldquo;/g, '"').replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–').replace(/&hellip;/g, '...').replace(/&#\d+;/g, '');
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  if (text.length < 200) return null;
  return `# ${title}\n\n**Source:** ${source}\n\n---\n\n${text}`;
}

async function downloadSource(src) {
  try {
    // Skip if already downloaded (lets a retry only fetch what's missing after a 429)
    if (fs.existsSync(path.join(ARTICLES_DIR, `${src.slug}.md`))) {
      return true;
    }
    const html = await fetch(src.url);
    const content = extractContent(html);
    if (!content) {
      fs.writeFileSync(path.join(ARTICLES_DIR, `_raw_${src.slug}.html`), html);
      console.log(`  WARN: no content extracted for ${src.slug} (saved raw HTML)`);
      return false;
    }
    const markdown = htmlToMarkdown(content, src.title, src.source);
    if (!markdown) {
      fs.writeFileSync(path.join(ARTICLES_DIR, `_raw_${src.slug}.html`), html);
      console.log(`  WARN: content too short for ${src.slug} (saved raw HTML)`);
      return false;
    }
    fs.writeFileSync(path.join(ARTICLES_DIR, `${src.slug}.md`), markdown);
    return true;
  } catch (err) {
    console.log(`  ERROR: ${src.slug} — ${err.message}`);
    return false;
  }
}

// Crawl the /skills/ archive (and any pagination) to collect every skill post URL.
async function discoverSkillUrls() {
  const found = new Map(); // slug -> url
  const pagesToVisit = [SKILLS_INDEX];
  const visited = new Set();

  while (pagesToVisit.length > 0) {
    const pageUrl = pagesToVisit.shift();
    if (visited.has(pageUrl)) continue;
    visited.add(pageUrl);
    let html;
    try {
      html = await fetch(pageUrl);
    } catch (err) {
      console.log(`  WARN: skills index fetch failed for ${pageUrl} — ${err.message}`);
      continue;
    }
    // Collect individual skill post links: /skills/<slug>/ (slug is not "page")
    const linkRe = /href="(https?:\/\/jeremyhaynes\.com)?\/skills\/([a-z0-9-]+)\/?"/gi;
    let m;
    while ((m = linkRe.exec(html)) !== null) {
      const slug = m[2];
      if (slug === 'page') continue;
      if (!found.has(slug)) found.set(slug, `https://jeremyhaynes.com/skills/${slug}/`);
    }
    // Follow WordPress-style pagination links: /skills/page/N/
    const pageRe = /href="(https?:\/\/jeremyhaynes\.com)?\/skills\/page\/(\d+)\/?"/gi;
    while ((m = pageRe.exec(html)) !== null) {
      const nextUrl = `https://jeremyhaynes.com/skills/page/${m[2]}/`;
      if (!visited.has(nextUrl) && !pagesToVisit.includes(nextUrl)) pagesToVisit.push(nextUrl);
    }
  }
  return Array.from(found.entries()).map(([slug, url]) => ({
    slug: `skill-${slug}`,
    url,
    title: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    source: 'jeremyhaynes.com/skills',
  }));
}

async function main() {
  if (!fs.existsSync(ARTICLES_DIR)) fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  console.log(`=== Jeremy Haynes Source Scraper ===\n`);

  console.log(`Discovering skill posts from ${SKILLS_INDEX} ...`);
  const skillSources = await discoverSkillUrls();
  console.log(`  -> ${skillSources.length} skill posts found\n`);

  const SOURCES = [...LONGFORM_SOURCES, ...skillSources];
  console.log(`Processing ${SOURCES.length} sources (${LONGFORM_SOURCES.length} long-form + ${skillSources.length} skills)...\n`);

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  let success = 0, fail = 0;
  const BATCH_SIZE = 3;
  for (let i = 0; i < SOURCES.length; i += BATCH_SIZE) {
    const batch = SOURCES.slice(i, i + BATCH_SIZE);
    const results = await Promise.all(batch.map(downloadSource));
    results.forEach((ok, j) => {
      const src = batch[j];
      console.log(`  [${i + j + 1}/${SOURCES.length}] ${ok ? 'OK' : 'FAIL'}: ${src.slug}`);
      ok ? success++ : fail++;
    });
    // Gentle pacing to avoid HTTP 429 from the site's bot protection
    if (i + BATCH_SIZE < SOURCES.length) await sleep(1500);
  }

  console.log(`\n=== Scrape Complete ===`);
  console.log(`${success} downloaded, ${fail} failed out of ${SOURCES.length}.`);
  const rawFiles = fs.readdirSync(ARTICLES_DIR).filter(f => f.startsWith('_raw_'));
  if (rawFiles.length > 0) {
    console.log(`\n${rawFiles.length} raw HTML files saved for manual review:`);
    rawFiles.forEach(f => console.log(`  - ${f}`));
  }
}

main();
