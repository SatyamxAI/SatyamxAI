import { esc, renderBlueprintShell } from '../svg-theme.mjs';

export function renderFooterCard(data) {
  const { user, stats } = data;
  const latest = stats.latestRepo || {};

  const ackSquares = [];
  for (let i = 0; i < 6; i++) {
    const fill = i >= 4 ? 'var(--accent)' : i >= 2 ? 'var(--accent-2)' : 'var(--border-hi)';
    ackSquares.push(
      `<rect class="sq" x="${756 + i * 9}" y="71" width="6.5" height="6.5" rx="1.5" fill="${fill}" style="animation-delay:${(i * 0.12).toFixed(2)}s"/>`
    );
  }

  const line1 = `SATYANARAYAN NAYAK (@${user.login}) · Python · AI/ML · Node/MySQL · Linux/IT`;
  const line2 = `${stats.totalRepos} repos · Latest: ${latest.name || 'Vanishly'} (${latest.pushedAt || '2026-12-24'}) · satya.runs-on.dev`;

  const body = `
    <g class="term-line" style="animation-delay:0.1s">
      <text x="24" y="52" font-size="11" class="w7 acc">$</text>
      <text x="38" y="52" font-size="11" class="w5 acc2">whoami --verify</text>
      <text x="156" y="52" font-size="11" class="w4 t1">${esc(line1)}</text>
    </g>

    <g class="term-line" style="animation-delay:0.35s">
      <text x="24" y="77" font-size="11" class="w7 acc">$</text>
      <text x="38" y="77" font-size="11" class="w5 acc2">status --next</text>
      <text x="156" y="77" font-size="11" class="w4 t2">${esc(line2)}</text>
    </g>

    <rect class="cursor" x="${Math.min(730, 156 + Math.round(line2.length * 6.6) + 6)}" y="66" width="7" height="13" rx="1.5" fill="var(--accent)"/>

    <text x="750" y="78" font-size="8.5" class="w7 t3" text-anchor="end">ACK</text>
    ${ackSquares.join('\n    ')}
  `;

  return renderBlueprintShell({
    id: 'footer',
    width: 840,
    height: 98,
    durationSec: 10,
    tag: '08 // TERMINAL EOF',
    meta: 'SATYA.RUNS-ON.DEV',
    hasArrow: true,
    title: 'Terminal Footer — satya.runs-on.dev',
    desc: `Terminal footer for Satyanarayan Nayak (@${user.login}). Click to visit https://satya.runs-on.dev/.`,
    hasTopBus: true,
    hasBottomBus: false,
    accentColor: 'var(--accent-2)',
    body,
  });
}
