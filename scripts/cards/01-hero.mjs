import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderHeroCard(data) {
  const { user, stats } = data;
  const latest = stats.latestRepo || {};

  // 7x7 Pixel Monogram ("S")
  const matrixPattern = [
    [0, 1, 1, 1, 1, 1, 0],
    [1, 1, 0, 0, 0, 1, 1],
    [1, 0, 0, 1, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 0, 0, 1],
    [1, 1, 0, 0, 0, 1, 1],
    [0, 1, 1, 1, 1, 1, 0],
  ];

  const matrixSvg = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const active = matrixPattern[r][c] === 1;
      const fill = !active
        ? 'var(--surface-2)'
        : r === 3 && c === 3
          ? 'var(--amber)'
          : (r + c) % 2 === 0
            ? 'var(--accent)'
            : 'var(--accent-2)';
      const delay = ((r * 7 + c) * 0.032).toFixed(2);
      matrixSvg.push(
        `<rect class="sq" x="${578 + c * 9}" y="${50 + r * 9}" width="7" height="7" rx="1.5" fill="${fill}" opacity="${active ? '1' : '0.42'}" style="animation-delay:${delay}s"/>`
      );
    }
  }

  const body = `
    <!-- Live Status & Degree Pill -->
    <g transform="translate(24, 38)">
      <circle cx="6" cy="10" r="4.5" fill="var(--accent)" class="pulse-ring"/>
      <circle cx="6" cy="10" r="3" fill="var(--accent)"/>
      <text x="18" y="14" font-size="10.5" class="w7 acc">@${esc(user.login)}</text>
      <text x="98" y="14" font-size="10.5" class="w4 t3">·</text>
      <text x="110" y="14" font-size="10" class="w5 t2">${esc(user.education)}  ·  ${esc(user.location)}</text>
    </g>

    <!-- Primary Display Identity -->
    <text x="24" y="88" font-size="29" class="w7 t1" letter-spacing="-0.5">${esc(user.name)}</text>
    <text x="24" y="111" font-size="12" class="w5 acc2">${esc(user.role)}</text>

    <!-- Concise Resume Summary -->
    <text x="24" y="136" font-size="10.8" class="w4 t2">Shipping Python AI/ML (LLMs, OCR, CV), Node.js/MySQL APIs &amp; Linux/IT systems.</text>

    <!-- Inline Automated Telemetry Strip -->
    <line x1="24" y1="154" x2="552" y2="154" class="divider"/>
    <text x="24" y="174" font-size="10.5" class="w7 t1">${stats.totalRepos} <tspan class="w4 t3">REPOS</tspan></text>
    <text x="104" y="174" font-size="10.5" class="w4 t3">/</text>
    <text x="120" y="174" font-size="10.5" class="w7 acc">${stats.originalCommits} <tspan class="w4 t3">COMMITS</tspan></text>
    <text x="214" y="174" font-size="10.5" class="w4 t3">/</text>
    <text x="230" y="174" font-size="10.5" class="w7 amb">${stats.totalStars} <tspan class="w4 t3">STARS</tspan></text>
    <text x="304" y="174" font-size="10.5" class="w4 t3">/</text>
    <text x="320" y="174" font-size="10.5" class="w5 acc2">satya.runs-on.dev</text>

    <g class="c-acc" transform="translate(24, 182) scale(0.75)">${ICONS.commit}</g>
    <text x="42" y="191" font-size="9.5" class="w5 t3">LATEST PUSH: <tspan class="w7 t2">${esc(latest.name)}</tspan> (${esc(latest.pushedAt)}) · auto-synced</text>

    <!-- Right Minimal Spec Console -->
    <line x1="564" y1="36" x2="564" y2="188" class="divider"/>
    ${matrixSvg.join('\n    ')}

    <text x="652" y="61" font-size="9" class="w7 t3">CORE</text>
    <text x="816" y="61" font-size="9.5" class="w7 t1" text-anchor="end">Python · C · JS · SQL</text>

    <text x="652" y="79" font-size="9" class="w7 t3">AI/ML</text>
    <text x="816" y="79" font-size="9.5" class="w7 acc" text-anchor="end">LLMs · OCR · CV</text>

    <text x="652" y="97" font-size="9" class="w7 t3">WEB</text>
    <text x="816" y="97" font-size="9.5" class="w7 acc2" text-anchor="end">Node · Express · SQL</text>

    <text x="652" y="115" font-size="9" class="w7 t3">IT OPS</text>
    <text x="816" y="115" font-size="9.5" class="w7 amb" text-anchor="end">Linux · Docker · Net</text>

    <line x1="578" y1="136" x2="816" y2="136" class="divider"/>
    <text x="578" y="155" font-size="9" class="w7 t3">STATUS</text>
    <text x="816" y="155" font-size="9.5" class="w7 acc" text-anchor="end">OPEN TO ROLES</text>
    <text x="578" y="176" font-size="9" class="w5 t3">GITHUB.COM/SATYAMXAI</text>
    <g class="c-acc" transform="translate(802, 165) scale(0.85)">${ICONS.arrowUpRight}</g>
  `;

  return renderBlueprintShell({
    id: 'hero',
    width: 840,
    height: 204,
    durationSec: 12,
    tag: '01 // IDENTITY',
    meta: 'AUTO-SYNCED VIA GITHUB ACTIONS',
    title: `${user.name} (@${user.login}) — Software Developer & AI/ML`,
    desc: 'Minimal blueprint identity card for Satyanarayan Nayak (@SatyamxAI), Software Developer, AI/ML, and IT & Technical Support.',
    hasTopBus: false,
    hasBottomBus: true,
    body,
  });
}
