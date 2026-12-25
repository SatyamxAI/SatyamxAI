import { esc, ICONS, renderBentoCard } from '../svg-theme.mjs';

export function renderFooterCard(data) {
  const { user, stats } = data;
  const latest = stats.latestRepo || {};

  const ackSquares = [0, 1, 2, 3].map((i) => {
    const fill = i >= 2 ? 'var(--accent)' : 'var(--border-hi)';
    return `<rect class="sq" x="${630 + i * 8}" y="27" width="5" height="5" rx="1.2" fill="${fill}" style="animation-delay:${(i * 0.12).toFixed(2)}s"/>`;
  });

  const line = `satyanarayan_nayak · ${stats.totalRepos} repos · latest: ${latest.name || 'Vanishly'}`;

  const body = `
    <text x="28" y="34" font-size="11" class="w7 acc">&gt;</text>
    <text x="44" y="34" font-size="11" class="w5 t1">${esc(line)}</text>
    <rect class="cursor" x="${Math.min(600, 44 + Math.round(line.length * 6.6) + 8)}" y="23.5" width="7" height="13" rx="1.5" fill="var(--accent)"/>

    ${ackSquares.join('\n    ')}
    <text x="786" y="34" font-size="10" class="w5 acc2" text-anchor="end">satya.runs-on.dev</text>
    <g class="c-acc2" transform="translate(794, 22) scale(0.85)">${ICONS.arrowUpRight}</g>
  `;

  return renderBentoCard({
    id: 'footer',
    width: 840,
    height: 58,
    durationSec: 10,
    radius: 12,
    glowCorner: 'bl',
    title: 'Terminal Footer — satya.runs-on.dev',
    desc: `Minimal footer for ${user.name} linking to https://satya.runs-on.dev/.`,
    body,
  });
}
