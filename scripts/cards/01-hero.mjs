import { esc, ICONS, renderCardShell } from '../svg-theme.mjs';

export function renderHeroCard(data) {
  const { user, stats } = data;
  const chips = [
    { text: 'Kotlin / Compose', tone: 'acc' },
    { text: 'Python / CV', tone: 'acc2' },
    { text: 'Node / MySQL', tone: 'acc2' },
    { text: 'Flutter / Dart', tone: 't2' },
    { text: 'Hireable', tone: 'amb' },
  ];

  let chipX = 24;
  const chipSvg = chips
    .map((c, idx) => {
      const w = Math.round(c.text.length * 6.2 + 22);
      const cls =
        c.tone === 'acc'
          ? 'badge-acc'
          : c.tone === 'acc2'
            ? 'badge-acc2'
            : c.tone === 'amb'
              ? 'badge-amb'
              : 'surface-2';
      const txtCls =
        c.tone === 'acc'
          ? 'acc'
          : c.tone === 'acc2'
            ? 'acc2'
            : c.tone === 'amb'
              ? 'amb'
              : 't2';
      const out = `
        <g transform="translate(${chipX}, 196)">
          <rect width="${w}" height="24" rx="5" class="${cls}"/>
          <rect class="sq" x="8" y="9" width="6" height="6" rx="1.5" fill="currentColor" style="color:var(--${c.tone === 't2' ? 'text-3' : c.tone === 'acc' ? 'accent' : c.tone === 'acc2' ? 'accent-2' : 'amber'});animation-delay:${(idx * 0.12).toFixed(2)}s"/>
          <text x="19" y="15.5" font-size="10" class="w5 ${txtCls}">${esc(c.text)}</text>
        </g>`;
      chipX += w + 7;
      return out;
    })
    .join('');

  // 7x7 Pixel Matrix forming a geometric "S" / circuit emblem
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
      const delay = ((r * 7 + c) * 0.035).toFixed(2);
      matrixSvg.push(
        `<rect class="sq" x="${594 + c * 10}" y="${90 + r * 10}" width="8" height="8" rx="1.5" fill="${fill}" opacity="${active ? '1' : '0.45'}" style="animation-delay:${delay}s"/>`
      );
    }
  }

  const latestRepo = data.featuredProjects?.[0]?.shortTitle || 'Vanishly';
  const latestDate = data.featuredProjects?.[0]?.pushedAt || '2026-12-24';

  const body = `
    <!-- Live Status Pill -->
    <g transform="translate(24, 54)">
      <rect width="194" height="22" rx="11" class="badge-acc"/>
      <circle cx="13" cy="11" r="4" fill="var(--accent)" class="pulse-ring"/>
      <circle cx="13" cy="11" r="3" fill="var(--accent)"/>
      <text x="24" y="14.5" font-size="10" class="w7 acc" letter-spacing="0.4">@${esc(user.login)} · SHIPPING</text>
    </g>

    <!-- Primary Identity -->
    <text x="24" y="108" font-size="28" class="w7 t1" letter-spacing="-0.4">${esc(user.name)}</text>
    <text x="24" y="132" font-size="12.5" class="w5 acc2">Software Builder — Mobile (Kotlin) · Applied AI/CV · Full-Stack</text>

    <!-- Engineering Summary -->
    <text x="24" y="158" font-size="11.5" class="w4 t2">Building privacy-first Android apps, real-time computer vision</text>
    <text x="24" y="176" font-size="11.5" class="w4 t2">pipelines, and SQL-backed enterprise web systems.</text>

    <!-- Capability Chips -->
    ${chipSvg}

    <!-- Right Build Telemetry Panel -->
    <rect x="578" y="52" width="238" height="172" rx="8" class="surface"/>
    <line x1="578" y1="78" x2="816" y2="78" class="divider"/>
    <text x="594" y="69" font-size="10" class="w7 t2" letter-spacing="0.6">SYS TELEMETRY</text>
    <circle cx="800" cy="65" r="3" fill="var(--accent)"/>

    <!-- Pixel Matrix -->
    ${matrixSvg.join('\n    ')}

    <!-- Telemetry Readout -->
    <text x="676" y="100" font-size="9.5" class="w5 t3">ORIGINAL</text>
    <text x="802" y="100" font-size="10.5" class="w7 t1" text-anchor="end">${stats.originalRepos}/${stats.totalRepos} repos</text>

    <text x="676" y="120" font-size="9.5" class="w5 t3">CONTRIBS</text>
    <text x="802" y="120" font-size="10.5" class="w7 acc" text-anchor="end">${stats.allTimeContributions} total</text>

    <text x="676" y="140" font-size="9.5" class="w5 t3">COMMITS</text>
    <text x="802" y="140" font-size="10.5" class="w7 t1" text-anchor="end">${stats.originalCommits} own</text>

    <text x="676" y="160" font-size="9.5" class="w5 t3">STREAK</text>
    <text x="802" y="160" font-size="10.5" class="w7 amb" text-anchor="end">${stats.longestStreak.length}d peak</text>

    <line x1="594" y1="174" x2="802" y2="174" class="divider"/>
    <g class="c-acc" transform="translate(594, 187) scale(0.8)">${ICONS.commit}</g>
    <text x="612" y="197" font-size="10" class="w7 t1">LATEST PUSH: ${esc(latestRepo)}</text>
    <text x="612" y="212" font-size="9.5" class="w4 t3">${esc(latestDate)} · Kotlin · Compose</text>
  `;

  return renderCardShell({
    id: 'hero',
    width: 840,
    height: 244,
    durationSec: 12,
    moduleTag: '01 / IDENTITY',
    metaTag: `GITHUB.COM/${user.login.toUpperCase()} · MEMBER SINCE ${user.createdAt.slice(0, 7)}`,
    title: `${user.name} (@${user.login}) — Software Builder`,
    desc: 'Identity card for Satyanarayan Nayak (@SatyamxAI), building Android Kotlin apps, computer vision pipelines, and full-stack web systems.',
    hasTopBus: false,
    hasBottomBus: true,
    body,
  });
}
