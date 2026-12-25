import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderStatsCard(data) {
  const { stats } = data;
  const years = Object.entries(stats.yearlyContributions).sort((a, b) => a[0].localeCompare(b[0]));
  const maxY = Math.max(...years.map(([, v]) => v), 1);

  // Pixel equalizer matrix: 4 years x 6 pixel blocks tall
  const eqSvg = years
    .map(([yr, count], yi) => {
      const colX = 28 + yi * 92;
      const blocks = Math.max(1, Math.round((count / maxY) * 6));
      const tone = yi === years.length - 1 ? 'accent' : yi === years.length - 2 ? 'accent-2' : 'text-3';
      const cells = [];
      for (let b = 0; b < 6; b++) {
        const active = b < blocks;
        const cy = 216 - b * 6.5;
        cells.push(
          `<rect class="sq" x="${colX}" y="${cy.toFixed(1)}" width="66" height="4.5" rx="1.2" fill="${active ? `var(--${tone})` : 'var(--surface-2)'}" opacity="${active ? '1' : '0.45'}" style="animation-delay:${(yi * 0.16 + b * 0.05).toFixed(2)}s"/>`
        );
      }
      return `
        <g>
          ${cells.join('\n          ')}
          <text x="${colX}" y="236" font-size="9.5" class="w5 t3">${esc(yr)}</text>
          <text x="${colX + 66}" y="236" font-size="10" class="w7 t1" text-anchor="end">${count}</text>
        </g>`;
    })
    .join('');

  const body = `
    <!-- Top Primary Counters -->
    <text x="22" y="54" font-size="9" class="w7 t3" letter-spacing="0.5">ALL-TIME CONTRIBS</text>
    <text x="22" y="84" font-size="28" class="w7 acc">${stats.allTimeContributions}</text>
    <text x="22" y="100" font-size="9" class="w4 t2">${stats.pastYearContributions} past 12m · ${stats.activeDaysAllTime}d active</text>

    <line x1="207" y1="42" x2="207" y2="146" class="divider"/>

    <text x="224" y="54" font-size="9" class="w7 t3" letter-spacing="0.5">OWN COMMITS</text>
    <text x="224" y="84" font-size="28" class="w7 amb">${stats.originalCommits}</text>
    <text x="224" y="100" font-size="9" class="w4 t2">${esc(stats.forkAuthoredNote)}</text>

    <line x1="22" y1="112" x2="392" y2="112" class="divider"/>

    <!-- Secondary Counters -->
    <text x="22" y="130" font-size="9" class="w7 t3">REPOSITORIES</text>
    <text x="22" y="147" font-size="15" class="w7 acc2">${stats.totalRepos} <tspan font-size="9.5" class="w4 t2">(${stats.originalRepos} own · ${stats.privateRepos} priv)</tspan></text>

    <text x="224" y="130" font-size="9" class="w7 t3">STARS &amp; REACH</text>
    <text x="224" y="147" font-size="15" class="w7 vio">${stats.totalStars} <tspan font-size="9.5" class="w4 t2">stars · ${data.user.starredCount} starred</tspan></text>

    <line x1="22" y1="158" x2="392" y2="158" class="divider"/>
    <text x="22" y="172" font-size="8.5" class="w7 t3" letter-spacing="0.5">YEARLY OUTPUT MATRIX</text>
    <g class="c-t3" transform="translate(380, 162) scale(0.8)">${ICONS.arrowUpRight}</g>

    ${eqSvg}
  `;

  return renderBlueprintShell({
    id: 'stats',
    width: 414,
    height: 254,
    durationSec: 11,
    tag: '04 // GITHUB STATS',
    meta: 'API v4',
    title: 'GitHub Statistics — SatyamxAI',
    desc: `Account statistics for SatyamxAI: ${stats.allTimeContributions} all-time contributions, ${stats.originalCommits} original commits, ${stats.totalRepos} repositories, and ${stats.totalStars} stars.`,
    hasTopBus: true,
    hasBottomBus: true,
    body,
  });
}
