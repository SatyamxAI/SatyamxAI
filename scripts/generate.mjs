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
import { renderProjectsCard } from './cards/07-projects.mjs';
import { renderSocialCard } from './cards/08-social.mjs';
import { renderFooterCard } from './cards/09-footer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SNAPSHOT_PATH = path.join(ROOT, 'data', 'profile-snapshot.json');
const CARDS_DIR = path.join(ROOT, 'cards');

const CARD_BUILDERS = [
  { file: '01-hero.svg', render: renderHeroCard },
  { file: '02-timeline.svg', render: renderTimelineCard },
  { file: '03-stack.svg', render: renderStackCard },
  { file: '04-stats.svg', render: renderStatsCard },
  { file: '05-languages.svg', render: renderLanguagesCard },
  { file: '06-contributions.svg', render: renderContributionsCard },
  { file: '07-projects.svg', render: renderProjectsCard },
  { file: '08-social.svg', render: renderSocialCard },
  { file: '09-footer.svg', render: renderFooterCard },
];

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
  let totalSvgBytes = 0;
  let totalFontBytes = 0;

  for (const { file, render } of CARD_BUILDERS) {
    const rawSvg = render(data);
    const { svg, totalFontBytes: fontBytes, weights } = await embedOptimizedFontSubsets(rawSvg);
    const outPath = path.join(CARDS_DIR, file);
    fs.writeFileSync(outPath, svg, 'utf8');
    const fileBytes = Buffer.byteLength(svg, 'utf8');
    totalSvgBytes += fileBytes;
    totalFontBytes += fontBytes;
    console.log(
      `${file.padEnd(22)} total=${(fileBytes / 1024).toFixed(1).padStart(5)} KB | font=${(fontBytes / 1024).toFixed(1).padStart(5)} KB | glyphs(400/500/700)=${weights[400]}/${weights[500]}/${weights[700]}`
    );
  }

  console.log(
    `Generated ${CARD_BUILDERS.length} SVG cards: total ${(totalSvgBytes / 1024).toFixed(1)} KB (embedded fonts ${(totalFontBytes / 1024).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
