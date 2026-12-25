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
  '02-experience.svg',
  '03-stack.svg',
  '04-stats.svg',
  '05-languages.svg',
  'project-01.svg',
  'project-02.svg',
  'project-03.svg',
  'project-04.svg',
  'social-huggingface.svg',
  'social-linkedin.svg',
  'social-portfolio.svg',
  'social-instagram.svg',
  '08-footer.svg',
];

let failures = 0;
function check(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    failures++;
  }
}

const readme = fs.readFileSync(README_PATH, 'utf8');
check(!readme.includes('proton.me') && !readme.includes('gmail.com') && !readme.includes('mailto:'), 'README.md must not include email');
check(!/\bSMIT\b|\bBerhampur\b|Infosys Springboard/i.test(readme), 'README.md must not include SMIT, Berhampur, or Infosys Springboard');
check(readme.includes('https://satya.runs-on.dev/'), 'README.md must include https://satya.runs-on.dev/');
check(readme.includes('https://huggingface.co/SatyamxAI'), 'README.md must include https://huggingface.co/SatyamxAI');

for (const file of EXPECTED_CARDS) {
  const fullPath = path.join(CARDS_DIR, file);
  check(fs.existsSync(fullPath), `Missing card ${file}`);
  if (!fs.existsSync(fullPath)) continue;

  const svg = fs.readFileSync(fullPath, 'utf8');
  const sizeKB = Buffer.byteLength(svg, 'utf8') / 1024;

  check(svg.startsWith('<svg ') && svg.trimEnd().endsWith('</svg>'), `${file}: valid root <svg> wrapper`);
  check(/viewBox="0 0 (840|414|201) \d+"/.test(svg), `${file}: canonical width (840, 414, or 201)`);
  check(!svg.includes('<foreignObject'), `${file}: must not use <foreignObject>`);
  check(!svg.includes('<script'), `${file}: must not contain <script>`);
  check(!svg.includes('/* __FONT_FACES__ */'), `${file}: font placeholder replaced`);
  check(!svg.includes('proton.me') && !svg.includes('mailto:'), `${file}: must not contain email`);
  check(!/\bSMIT\b|\bBerhampur\b|Infosys Springboard/i.test(svg), `${file}: must not contain SMIT, Berhampur, or Infosys Springboard`);

  if (file !== 'project-01.svg') {
    check(!/\bKotlin\b|\bJetpack Compose\b|\bFlutter\b|\bDart\b/i.test(svg), `${file}: unexpected mobile-only tech outside Vanishly card`);
  }

  check(svg.includes('@media (prefers-color-scheme: light)'), `${file}: light theme support`);
  check(svg.includes('@media (prefers-reduced-motion: reduce)'), `${file}: reduced-motion support`);
  check(svg.includes('@keyframes sqWave'), `${file}: square sequence animation`);
  check(svg.includes('@keyframes lightSweep'), `${file}: light sweep animation`);

  const durMatch = svg.match(/--dur:\s*(\d+)s/);
  check(Boolean(durMatch), `${file}: --dur variable present`);
  if (durMatch) {
    const dur = Number(durMatch[1]);
    check(dur >= 10 && dur <= 14, `${file}: loop duration ${dur}s must be 10-14s`);
  }

  const byWeight = extractTextCharsByWeight(svg);
  for (const w of [400, 500, 700]) {
    if (byWeight[w].size > 0) {
      check(
        svg.includes(`font-weight:${w};font-display:swap;src:url("data:font/woff2;base64,`),
        `${file}: missing embedded woff2 subset for weight ${w}`
      );
    }
  }

  check(sizeKB < 65, `${file}: size ${sizeKB.toFixed(1)} KB exceeds 65 KB budget`);

  const linkedImgRegex = new RegExp(`<a href="https:\\/\\/[^"]+">[\\s\\S]*?src="\\.\\/cards\\/${file.replace('.', '\\.')}"[^>]*alt="([^"]+)"[\\s\\S]*?<\\/a>`);
  const m = readme.match(linkedImgRegex);
  const alt = m?.[1] || '';
  check(Boolean(m), `README.md: ${file} must be wrapped inside a clickable <a href="https://..."> link`);
  check(alt.length >= 20, `README.md: missing or too-short alt text for ${file}`);

  console.log(`PASS: ${file.padEnd(24)} ${sizeKB.toFixed(1).padStart(5)} KB | dur=${durMatch?.[1]}s | alt="${alt.slice(0, 40)}..."`);
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} error(s).`);
  process.exit(1);
}
console.log(`\nAll ${EXPECTED_CARDS.length} clickable SVG cards and README verified cleanly.`);
