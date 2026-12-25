import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderHeroCard(data) {
  const { user, stats } = data;
  const latest = data.featuredProjects?.[0]?.shortTitle || 'Vanishly';
  const latestDate = data.featuredProjects?.[0]?.pushedAt || '2026-12-24';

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
        `<rect class="sq" x="${606 + c * 9}" y="${60 + r * 9}" width="7" height="7" rx="1.5" fill="${fill}" opacity="${active ? '1' : '0.45'}" style="animation-delay:${delay}s"/>`
      );
    }
  }

  // Stepped equalizer / pulse bars under monogram
  const waveHeights = [10, 18, 12, 24, 14, 28, 16, 22, 10, 20, 26, 14, 18, 12];
  const waveSvg = waveHeights
    .map((h, i) => {
      const x = 606 + i * 9;
      const y = 166 - h;
      const fill = i === 5 || i === 10 ? 'var(--accent)' : i % 3 === 0 ? 'var(--accent-2)' : 'var(--border-hi)';
      return `<rect class="px-rev-y" x="${x}" y="${y}" width="6" height="${h}" rx="1.5" fill="${fill}" style="animation-delay:${(i * 0.08).toFixed(2)}s"/>`;
    })
    .join('');

  const body = `
    <!-- Live Beacon & Handle -->
    <g transform="translate(24, 42)">
      <circle cx="6" cy="10" r="4.5" fill="var(--accent)" class="pulse-ring"/>
      <circle cx="6" cy="10" r="3" fill="var(--accent)"/>
      <text x="18" y="14" font-size="10.5" class="w7 acc">@${esc(user.login)}</text>
      <text x="98" y="14" font-size="10.5" class="w4 t3">·</text>
      <text x="110" y="14" font-size="10.5" class="w5 t2">SHIPPING SOFTWARE</text>
    </g>

    <!-- Primary Display Identity -->
    <text x="24" y="94" font-size="30" class="w7 t1" letter-spacing="-0.5">${esc(user.name)}</text>
    <text x="24" y="118" font-size="12" class="w5 acc2">Mobile (Kotlin)  /  Computer Vision (Python)  /  Full-Stack (Node · SQL)</text>

    <!-- Concise Builder Statement -->
    <text x="24" y="144" font-size="11" class="w4 t2">Shipping local-first Android tools, YOLOv8 tracking pipelines, and SQL ERPs.</text>

    <!-- Inline Hardware Telemetry Strip -->
    <line x1="24" y1="162" x2="574" y2="162" class="divider"/>
    <text x="24" y="182" font-size="10.5" class="w7 t1">${stats.originalRepos} <tspan class="w4 t3">OWN REPOS</tspan></text>
    <text x="132" y="182" font-size="10.5" class="w4 t3">/</text>
    <text x="148" y="182" font-size="10.5" class="w7 acc">${stats.allTimeContributions} <tspan class="w4 t3">CONTRIBS</tspan></text>
    <text x="256" y="182" font-size="10.5" class="w4 t3">/</text>
    <text x="272" y="182" font-size="10.5" class="w7 amb">${stats.longestStreak.length}D <tspan class="w4 t3">PEAK STREAK</tspan></text>
    <text x="394" y="182" font-size="10.5" class="w4 t3">/</text>
    <text x="410" y="182" font-size="10.5" class="w5 acc2">satya.runs-on.dev</text>

    <!-- Latest Ship Indicator -->
    <g class="c-acc" transform="translate(24, 193) scale(0.75)">${ICONS.commit}</g>
    <text x="42" y="202" font-size="9.5" class="w5 t3">LATEST: <tspan class="w7 t2">${esc(latest)}</tspan> (${esc(latestDate)}) · Click card to view GitHub profile</text>

    <!-- Right Blueprint Telemetry Console -->
    <line x1="590" y1="36" x2="590" y2="202" class="divider"/>
    ${matrixSvg.join('\n    ')}
    <text x="680" y="72" font-size="9" class="w7 t3">COMMITS</text>
    <text x="812" y="72" font-size="10.5" class="w7 t1" text-anchor="end">${stats.originalCommits} own</text>
    <text x="680" y="90" font-size="9" class="w7 t3">STARS</text>
    <text x="812" y="90" font-size="10.5" class="w7 amb" text-anchor="end">${stats.totalStars} total</text>
    <text x="680" y="108" font-size="9" class="w7 t3">ACTIVE</text>
    <text x="812" y="108" font-size="10.5" class="w7 acc" text-anchor="end">${stats.activeDaysAllTime} days</text>
    <text x="680" y="126" font-size="9" class="w7 t3">HIREABLE</text>
    <text x="812" y="126" font-size="10.5" class="w7 acc2" text-anchor="end">YES</text>

    <!-- Signal Wave -->
    <line x1="606" y1="168" x2="812" y2="168" class="divider"/>
    ${waveSvg}
    <text x="742" y="156" font-size="9" class="w7 t3">PULSE</text>
    <text x="812" y="156" font-size="9" class="w7 acc" text-anchor="end">2023-26</text>
    <g class="c-acc" transform="translate(796, 178) scale(0.9)">${ICONS.arrowUpRight}</g>
    <text x="792" y="189" font-size="9" class="w7 t3" text-anchor="end">GITHUB PROFILE</text>
  `;

  return renderBlueprintShell({
    id: 'hero',
    width: 840,
    height: 218,
    durationSec: 12,
    tag: '01 // IDENTITY',
    meta: `MEMBER SINCE ${user.createdAt.slice(0, 7)}`,
    title: `${user.name} (@${user.login}) — GitHub Profile`,
    desc: 'Architectural identity blueprint for Satyanarayan Nayak (@SatyamxAI), building Android Kotlin apps, YOLOv8 computer vision pipelines, and Node.js/SQL systems.',
    hasTopBus: false,
    hasBottomBus: true,
    body,
  });
}
