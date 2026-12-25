import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractTextCharsByWeight } from './font-embedder.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CARDS_DIR = path.join(ROOT, 'cards');
const README_PATH = path.join(ROOT, 'README.md');

const EXPECTED_CARDS = [
  '01-hero.svg',
  '02-timeline.svg',
  '03-stack.svg',
  '04-stats.svg',
  '05-languages.svg',
  '06-contributions.svg',
  '07-projects.svg',
  '08-social.svg',
  '09-footer.svg',
];

let failures = 0;
function check(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    failures++;
  }
}

const readme = fs.readFileSync(README_PATH, 'utf8');

for (const file of EXPECTED_CARDS) {
  const fullPath = path.join(CARDS_DIR, file);
  check(fs.existsSync(fullPath), `Missing card ${file}`);
  if (!fs.existsSync(fullPath)) continue;

  const svg = fs.readFileSync(fullPath, 'utf8');
  const sizeKB = Buffer.byteLength(svg, 'utf8') / 1024;

  // XML / SVG structural checks
  check(svg.startsWith('<svg ') && svg.trimEnd().endsWith('</svg>'), `${file}: valid root <svg> wrapper`);
  check(/viewBox="0 0 (840|414) \d+"/.test(svg), `${file}: canonical width (840 or 414)`);
  check(!svg.includes('<foreignObject'), `${file}: must not use <foreignObject>`);
  check(!svg.includes('<script'), `${file}: must not contain <script>`);
  check(!svg.includes('/* __FONT_FACES__ */'), `${file}: font placeholder replaced`);

  // Required CSS features
  check(svg.includes('@media (prefers-color-scheme: light)'), `${file}: light theme support`);
  check(svg.includes('@media (prefers-reduced-motion: reduce)'), `${file}: reduced-motion support`);
  check(svg.includes('@keyframes sqWave'), `${file}: square sequence animation`);
  check(svg.includes('@keyframes lightSweep'), `${file}: light sweep animation`);

  // Duration check (10-14s)
  const durMatch = svg.match(/--dur:\s*(\d+)s/);
  check(Boolean(durMatch), `${file}: --dur variable present`);
  if (durMatch) {
    const dur = Number(durMatch[1]);
    check(dur >= 10 && dur <= 14, `${file}: loop duration ${dur}s must be 10-14s`);
  }

  // Embedded WOFF2 font subset check per weight used
  const byWeight = extractTextCharsByWeight(svg);
  for (const w of [400, 500, 700]) {
    if (byWeight[w].size > 0) {
      check(
        svg.includes(`font-weight:${w};font-display:swap;src:url("data:font/woff2;base64,`),
        `${file}: missing embedded woff2 subset for weight ${w}`
      );
    }
  }

  // Lightweight check (< 85 KB per SVG)
  check(sizeKB < 85, `${file}: size ${sizeKB.toFixed(1)} KB exceeds 85 KB budget`);

  // README reference + meaningful alt text
  const altMatch = readme.match(new RegExp(`src="\\.\\/cards\\/${file.replace('.', '\\.')}"[^>]*alt="([^"]+)"|alt="([^"]+)"[^>]*src="\\.\\/cards\\/${file.replace('.', '\\.')}"`));
  const alt = altMatch?.[1] || altMatch?.[2] || '';
  check(alt.length >= 20, `README.md: missing or too-short alt text for ${file}`);

  console.log(`PASS: ${file.padEnd(20)} ${sizeKB.toFixed(1).padStart(5)} KB | dur=${durMatch?.[1]}s | alt="${alt.slice(0, 48)}..."`);
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} error(s).`);
  process.exit(1);
}
console.log('\nAll 9 SVG cards and README verified cleanly.');
