const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const TRANSCRIPTS_DIR = path.join(__dirname, '..', 'transcripts');
const PROCESSED_DIR = path.join(TRANSCRIPTS_DIR, 'processed');
const VIDEO_URLS_FILE = path.join(DATA_DIR, 'video-urls.json');
const NEEDS_WHISPER_FILE = path.join(DATA_DIR, 'needs-whisper.json');

function loadVideos() {
  if (!fs.existsSync(VIDEO_URLS_FILE)) {
    console.error('ERROR: video-urls.json not found. Run 01-discover-videos.js first.');
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(VIDEO_URLS_FILE, 'utf-8'));
  return data.videos || [];
}

function downloadCaptions(videoId, url) {
  const outputTemplate = path.join(TRANSCRIPTS_DIR, videoId);

  // Tier 1: Manual (human) English subtitles — highest quality when present
  try {
    execSync(
      `yt-dlp --write-sub --sub-lang "en.*,en" --skip-download --sub-format vtt ` +
      `--no-warnings -o "${outputTemplate}" "${url}" 2>/dev/null`,
      { encoding: 'utf-8', timeout: 60000 }
    );
    const files = fs.readdirSync(TRANSCRIPTS_DIR).filter(f => f.startsWith(videoId) && f.endsWith('.vtt'));
    if (files.length > 0) return { tier: 1, file: files[0], lang: 'en-manual' };
  } catch (e) { /* fall through */ }

  // Tier 2: Auto-generated English subtitles
  try {
    execSync(
      `yt-dlp --write-auto-sub --sub-lang "en.*" --skip-download --sub-format vtt ` +
      `--no-warnings -o "${outputTemplate}" "${url}" 2>/dev/null`,
      { encoding: 'utf-8', timeout: 60000 }
    );
    const files = fs.readdirSync(TRANSCRIPTS_DIR).filter(f => f.startsWith(videoId) && f.endsWith('.vtt'));
    if (files.length > 0) return { tier: 2, file: files[0], lang: 'en-auto' };
  } catch (e) { /* fall through */ }

  // Tier 3: No captions — needs Whisper (script 02b)
  return { tier: 3, file: null, lang: null };
}

function vttToMarkdown(vttContent, metadata) {
  let text = vttContent;

  // Remove VTT headers
  text = text.replace(/^WEBVTT[\s\S]*?\n\n/m, '');
  text = text.replace(/^Kind:.*\n/gm, '');
  text = text.replace(/^Language:.*\n/gm, '');

  // Remove timestamps and cue positioning
  text = text.replace(/^\d{2}:\d{2}:\d{2}\.\d{3}\s*-->.*$/gm, '');
  // Remove cue IDs
  text = text.replace(/^\d+\s*$/gm, '');
  // Remove inline caption tags (<c>, </c>, timestamp tags)
  text = text.replace(/<[^>]+>/g, '');
  // Remove sound markers
  text = text.replace(/\[(?:Music|Applause|Laughter|Cheering)\]/gi, '');

  let lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  // Deduplicate consecutive identical lines (auto-caption artifact)
  const deduped = [];
  for (const line of lines) {
    if (deduped.length === 0 || deduped[deduped.length - 1] !== line) deduped.push(line);
  }
  lines = deduped;

  // Group into ~10-line paragraphs
  const paragraphs = [];
  for (let i = 0; i < lines.length; i += 10) {
    paragraphs.push(lines.slice(i, i + 10).join(' '));
  }

  const duration = metadata.duration
    ? `${Math.floor(metadata.duration / 60)}min ${metadata.duration % 60}s`
    : 'unknown';

  const header = [
    `# ${metadata.title}`,
    '',
    `- **Channel:** ${metadata.channel}`,
    `- **URL:** ${metadata.url}`,
    `- **Duration:** ${duration}`,
    `- **Date:** ${metadata.upload_date || 'unknown'}`,
    `- **Caption source:** ${metadata.caption_lang || 'auto-detected'}`,
    `- **Authored by Jeremy:** ${metadata.authored === false ? 'no (guest appearance)' : 'yes'}`,
    '',
    '---',
    '',
  ].join('\n');

  return header + paragraphs.join('\n\n');
}

function main() {
  if (!fs.existsSync(TRANSCRIPTS_DIR)) fs.mkdirSync(TRANSCRIPTS_DIR, { recursive: true });
  if (!fs.existsSync(PROCESSED_DIR)) fs.mkdirSync(PROCESSED_DIR, { recursive: true });

  const videos = loadVideos();
  console.log(`=== Jeremy Haynes Caption Download ===\n`);
  console.log(`Processing ${videos.length} videos...\n`);

  const needsWhisper = [];
  let success = 0, skipped = 0, failed = 0;

  for (let i = 0; i < videos.length; i++) {
    const v = videos[i];
    const processedFile = path.join(PROCESSED_DIR, `${v.id}.md`);

    if (fs.existsSync(processedFile)) {
      console.log(`  [${i + 1}/${videos.length}] SKIP (exists): "${v.title.slice(0, 55)}"`);
      skipped++;
      continue;
    }

    console.log(`  [${i + 1}/${videos.length}] Downloading: "${v.title.slice(0, 55)}"`);
    const result = downloadCaptions(v.id, v.url);

    if (result.tier === 3) {
      console.log(`    WARN: No captions available (needs Whisper)`);
      needsWhisper.push({ id: v.id, url: v.url, title: v.title, channel: v.channel, duration: v.duration, upload_date: v.upload_date, authored: v.authored });
      failed++;
      continue;
    }

    console.log(`    OK: Tier ${result.tier} (${result.lang}): ${result.file}`);

    const vttPath = path.join(TRANSCRIPTS_DIR, result.file);
    const vttContent = fs.readFileSync(vttPath, 'utf-8');
    const markdown = vttToMarkdown(vttContent, {
      title: v.title,
      channel: v.channel,
      url: v.url,
      duration: v.duration,
      upload_date: v.upload_date,
      caption_lang: result.lang,
      authored: v.authored,
    });

    fs.writeFileSync(processedFile, markdown);
    success++;
    console.log(`    Saved: ${v.id}.md (${markdown.split('\n').length} lines)`);
  }

  if (needsWhisper.length > 0) {
    fs.writeFileSync(NEEDS_WHISPER_FILE, JSON.stringify(needsWhisper, null, 2));
    console.log(`\nVideos needing Whisper transcription saved to: ${NEEDS_WHISPER_FILE}`);
  }

  console.log(`\n=== Caption Download Complete ===`);
  console.log(`  Success: ${success}`);
  console.log(`  Skipped (existing): ${skipped}`);
  console.log(`  Needs Whisper: ${failed}`);
  console.log(`\nProcessed transcripts in: ${PROCESSED_DIR}`);
}

module.exports = { vttToMarkdown };

if (require.main === module) main();
