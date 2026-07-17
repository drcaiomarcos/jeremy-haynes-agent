const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const OUTPUT_FILE = path.join(DATA_DIR, 'video-urls.json');

// Jeremy Haynes' training channel (@JeremyHaynesTraining)
const CHANNEL_TABS = [
  'https://www.youtube.com/@JeremyHaynesTraining/videos',
  'https://www.youtube.com/@JeremyHaynesTraining/streams',
  'https://www.youtube.com/@JeremyHaynesTraining/shorts',
];

// Guest appearances live on OTHER channels, so the channel crawl won't catch them.
// These are his richest long-form framework explanations. Tagged authored:false so the
// distiller weights his own-channel voice higher. Verified at run time via metadata.
// (Populate with verified podcast/interview video IDs if/when found; empty is fine.)
const GUEST_VIDEO_IDS = [
];

// Fast bulk discovery: one flat-playlist dump per channel tab.
function enumerateTab(tabUrl) {
  try {
    const cmd = `yt-dlp --flat-playlist --dump-single-json --no-warnings "${tabUrl}" 2>/dev/null`;
    const output = execSync(cmd, { encoding: 'utf-8', timeout: 120000, maxBuffer: 64 * 1024 * 1024 });
    const data = JSON.parse(output.trim());
    const entries = data.entries || [];
    return entries.filter(e => e && e.id).map(e => ({
      id: e.id,
      url: `https://www.youtube.com/watch?v=${e.id}`,
      title: e.title || '',
      channel: e.channel || e.uploader || 'Jeremy Haynes',
      duration: e.duration || 0,
      upload_date: e.upload_date || '',
      description: (e.description || '').slice(0, 500),
      authored: true,
    }));
  } catch (err) {
    console.log(`  WARN: tab failed ${tabUrl}: ${err.message.split('\n')[0]}`);
    return [];
  }
}

// Accurate per-video enrichment (used for guest videos on other channels).
function getVideoMetadata(videoId, authored) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  try {
    const cmd = `yt-dlp --print-json --skip-download --no-warnings "${url}" 2>/dev/null`;
    const output = execSync(cmd, { encoding: 'utf-8', timeout: 60000, maxBuffer: 32 * 1024 * 1024 });
    const data = JSON.parse(output.trim());
    return {
      id: data.id,
      url,
      title: data.title || '',
      channel: data.channel || data.uploader || '',
      duration: data.duration || 0,
      upload_date: data.upload_date || '',
      description: (data.description || '').slice(0, 500),
      authored,
    };
  } catch (err) {
    console.log(`  WARN: Failed metadata for ${videoId}: ${err.message.split('\n')[0]}`);
    return null;
  }
}

function main() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

  console.log('=== Jeremy Haynes Video Discovery ===\n');
  const allVideos = new Map();

  // 1. Enumerate own-channel tabs (fast, one request each)
  for (const tab of CHANNEL_TABS) {
    console.log(`Enumerating: ${tab}`);
    const vids = enumerateTab(tab);
    console.log(`  -> ${vids.length} videos`);
    for (const v of vids) if (!allVideos.has(v.id)) allVideos.set(v.id, v);
  }

  // 2. Enrich curated guest appearances (on other channels)
  console.log(`\nEnriching ${GUEST_VIDEO_IDS.length} guest appearances...`);
  for (const id of GUEST_VIDEO_IDS) {
    if (allVideos.has(id)) continue;
    const meta = getVideoMetadata(id, false);
    if (meta) {
      allVideos.set(meta.id, meta);
      console.log(`  OK: "${meta.title.slice(0, 55)}" — ${meta.channel} (${Math.round(meta.duration / 60)}min)`);
    }
  }

  // Sort by duration desc, assign priority tiers
  const videos = Array.from(allVideos.values())
    .sort((a, b) => (b.duration || 0) - (a.duration || 0));

  for (const v of videos) {
    if (v.duration >= 1800) v.priority = 'high';
    else if (v.duration >= 600) v.priority = 'medium';
    else v.priority = 'low';
  }

  const output = {
    generated: new Date().toISOString(),
    total: videos.length,
    authored_count: videos.filter(v => v.authored).length,
    guest_count: videos.filter(v => !v.authored).length,
    by_priority: {
      high: videos.filter(v => v.priority === 'high').length,
      medium: videos.filter(v => v.priority === 'medium').length,
      low: videos.filter(v => v.priority === 'low').length,
    },
    videos,
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));

  console.log(`\n=== Discovery Complete ===`);
  console.log(`Total unique videos: ${videos.length} (${output.authored_count} authored, ${output.guest_count} guest)`);
  console.log(`  High (30+ min): ${output.by_priority.high}`);
  console.log(`  Medium (10-30 min): ${output.by_priority.medium}`);
  console.log(`  Low (<10 min): ${output.by_priority.low}`);
  console.log(`\nOutput saved to: ${OUTPUT_FILE}`);
}

main();
