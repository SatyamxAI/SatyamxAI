import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchLiveProfileSnapshot, loadSnapshotFile } from './github-data.mjs';
import { embedOptimizedFontSubsets } from './font-embedder.mjs';
import { renderHeroCard } from './cards/01-hero.mjs';
import { renderTimelineCard } from './cards/02-timeline.mjs';
import { renderStackCard } from './cards/03-stack.mjs';
import { renderStatsCard } from './cards/04-stats.mjs';
import { renderLanguagesCard } from './cards/05-languages.mjs';
import { renderContributionsCard } from './cards/06-contributions.mjs';
import { renderProjectCards } from './cards/07-projects.mjs';
import { renderSocialCards } from './cards/08-social.mjs';
import { renderFooterCard } from './cards/09-footer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SNAPSHOT_PATH = path.join(ROOT, 'data', 'profile-snapshot.json');
const CARDS_DIR = path.join(ROOT, 'cards');

async function main() {
  const shouldFetch = process.argv.includes('--fetch');
  let data;

  if (shouldFetch) {
    console.log('Fetching live GitHub profile data via GraphQL...');
    data = await fetchLiveProfileSnapshot();
    fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(data, null, 2));
  } else {
    data = loadSnapshotFile(SNAPSHOT_PATH);
  }

  fs.mkdirSync(CARDS_DIR, { recursive: true });

  const outputs = [
    { file: '01-hero.svg', raw: renderHeroCard(data) },
    { file: '02-timeline.svg', raw: renderTimelineCard(data) },
    { file: '03-stack.svg', raw: renderStackCard(data) },
    { file: '04-stats.svg', raw: renderStatsCard(data) },
    { file: '05-languages.svg', raw: renderLanguagesCard(data) },
    { file: '06-contributions.svg', raw: renderContributionsCard(data) },
    ...renderProjectCards(data).map((p) => ({ file: p.file, raw: p.svg })),
    ...renderSocialCards(data).map((s) => ({ file: s.file, raw: s.svg })),
    { file: '09-footer.svg', raw: renderFooterCard(data) },
  ];

  // Clean out stale SVG files before writing fresh set
  const expectedSet = new Set(outputs.map((o) => o.file));
  for (const existing of fs.readdirSync(CARDS_DIR)) {
    if (existing.endsWith('.svg') && !expectedSet.has(existing)) {
      fs.unlinkSync(path.join(CARDS_DIR, existing));
    }
  }

  let totalSvgBytes = 0;
  let totalFontBytes = 0;

  for (const { file, raw } of outputs) {
    const { svg, totalFontBytes: fontBytes, weights } = await embedOptimizedFontSubsets(raw);
    const outPath = path.join(CARDS_DIR, file);
    fs.writeFileSync(outPath, svg, 'utf8');
    const fileBytes = Buffer.byteLength(svg, 'utf8');
    totalSvgBytes += fileBytes;
    totalFontBytes += fontBytes;
    console.log(
      `${file.padEnd(24)} total=${(fileBytes / 1024).toFixed(1).padStart(5)} KB | font=${(fontBytes / 1024).toFixed(1).padStart(5)} KB | glyphs(400/500/700)=${weights[400]}/${weights[500]}/${weights[700]}`
    );
  }

  console.log(
    `Generated ${outputs.length} SVG cards: total ${(totalSvgBytes / 1024).toFixed(1)} KB (embedded fonts ${(totalFontBytes / 1024).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
