const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const DATA_DIR = path.join(__dirname, '..', 'data');
const PROCESSED_DIR = path.join(__dirname, '..', 'transcripts', 'processed');
const NEEDS_WHISPER_FILE = path.join(DATA_DIR, 'needs-whisper.json');
const TMP_DIR = path.join(os.tmpdir(), 'jeremy-whisper');

// whisper.cpp (installed per memory: audio-transcription-workflow)
const WHISPER_BIN = path.join(os.homedir(), 'projects/whisper.cpp/build/bin/whisper-cli');
const WHISPER_MODEL = path.join(os.homedir(), '.cache/whisper-models/ggml-large-v3-turbo.bin');

function markdownWrap(rawText, m) {
  // Collapse whisper's line-per-segment output into ~10-line paragraphs
  const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
  const paragraphs = [];
  for (let i = 0; i < lines.length; i += 10) paragraphs.push(lines.slice(i, i + 10).join(' '));

  const duration = m.duration ? `${Math.floor(m.duration / 60)}min ${m.duration % 60}s` : 'unknown';
  const header = [
    `# ${m.title}`,
    '',
    `- **Channel:** ${m.channel}`,
    `- **URL:** ${m.url}`,
    `- **Duration:** ${duration}`,
    `- **Date:** ${m.upload_date || 'unknown'}`,
    `- **Caption source:** whisper (large-v3-turbo)`,
    `- **Authored by Jeremy:** ${m.authored === false ? 'no (guest appearance)' : 'yes'}`,
    '', '---', '',
  ].join('\n');
  return header + paragraphs.join('\n\n');
}

function transcribe(v) {
  const wavBase = path.join(TMP_DIR, v.id);
  const wavFile = `${wavBase}.wav`;
  const outPrefix = path.join(TMP_DIR, `${v.id}-out`);
  const txtFile = `${outPrefix}.txt`;

  try {
    // 1. Extract audio as 16kHz mono WAV (whisper.cpp requirement) directly via yt-dlp postproc
    console.log(`    Extracting audio...`);
    execSync(
      `yt-dlp -x --audio-format wav --audio-quality 0 ` +
      `--postprocessor-args "ffmpeg:-ar 16000 -ac 1" ` +
      `--no-warnings -o "${wavBase}.%(ext)s" "${v.url}" 2>/dev/null`,
      { encoding: 'utf-8', timeout: 15 * 60 * 1000 }
    );
    if (!fs.existsSync(wavFile)) throw new Error('audio extraction produced no wav');

    // 2. Transcribe with whisper.cpp
    console.log(`    Transcribing (whisper large-v3-turbo)...`);
    execSync(
      `"${WHISPER_BIN}" -m "${WHISPER_MODEL}" -f "${wavFile}" -l en -otxt -of "${outPrefix}" -t ${Math.max(4, os.cpus().length - 2)}`,
      { encoding: 'utf-8', timeout: 3 * 60 * 60 * 1000, stdio: ['ignore', 'ignore', 'ignore'] }
    );
    if (!fs.existsSync(txtFile)) throw new Error('whisper produced no txt output');

    const raw = fs.readFileSync(txtFile, 'utf-8');
    const md = markdownWrap(raw, v);
    fs.writeFileSync(path.join(PROCESSED_DIR, `${v.id}.md`), md);
    return true;
  } catch (err) {
    console.log(`    ERROR: ${err.message.split('\n')[0]}`);
    return false;
  } finally {
    // Cleanup temp audio (can be large for long videos)
    for (const f of [wavFile, txtFile]) { try { fs.unlinkSync(f); } catch (e) {} }
  }
}

function main() {
  if (!fs.existsSync(NEEDS_WHISPER_FILE)) {
    console.log('No needs-whisper.json — nothing to transcribe. (Run 02 first.)');
    return;
  }
  if (!fs.existsSync(WHISPER_BIN)) {
    console.error(`ERROR: whisper-cli not found at ${WHISPER_BIN}`);
    process.exit(1);
  }
  if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true });

  const pending = JSON.parse(fs.readFileSync(NEEDS_WHISPER_FILE, 'utf-8'));
  console.log(`=== Jeremy Haynes Whisper Fallback ===\n`);
  console.log(`${pending.length} videos to transcribe.\n`);

  let done = 0, fail = 0;
  const stillFailing = [];
  for (let i = 0; i < pending.length; i++) {
    const v = pending[i];
    const processedFile = path.join(PROCESSED_DIR, `${v.id}.md`);
    if (fs.existsSync(processedFile)) { console.log(`  [${i + 1}/${pending.length}] SKIP (exists)`); done++; continue; }
    console.log(`  [${i + 1}/${pending.length}] "${(v.title || v.id).slice(0, 55)}"`);
    if (transcribe(v)) { done++; console.log(`    Saved: ${v.id}.md`); }
    else { fail++; stillFailing.push(v); }
  }

  // Rewrite needs-whisper with only the ones that still failed
  fs.writeFileSync(NEEDS_WHISPER_FILE, JSON.stringify(stillFailing, null, 2));

  console.log(`\n=== Whisper Fallback Complete ===`);
  console.log(`  Transcribed: ${done}`);
  console.log(`  Failed: ${fail}`);
}

main();
