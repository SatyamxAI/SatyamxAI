import { esc, ICONS, renderBentoCard } from '../svg-theme.mjs';

export function renderStatsCard(data) {
  const { stats } = data;
  const latest = stats.latestRepo || {};

  const body = `
    <text x="24" y="30" font-size="9.5" class="w7 t3" letter-spacing="1.1">GITHUB SNAPSHOT</text>
    <text x="366" y="30" font-size="9.5" class="w5 t3" text-anchor="end">Auto-Synced</text>
    <g class="c-acc" transform="translate(374, 19.5) scale(0.85)">${ICONS.arrowUpRight}</g>
    <line x1="24" y1="39" x2="390" y2="39" class="divider"/>

    <!-- Clean 3-Column Display Numbers -->
    <text x="24" y="92" font-size="34" class="w7 t1">${stats.totalRepos}</text>
    <text x="24" y="112" font-size="10" class="w5 t2">Repositories</text>
    <text x="24" y="126" font-size="9" class="w4 t3">${stats.originalRepos} original</text>

    <line x1="146" y1="54" x2="146" y2="128" class="divider"/>

    <text x="164" y="92" font-size="34" class="w7 acc">${stats.originalCommits}</text>
    <text x="164" y="112" font-size="10" class="w5 t2">Commits</text>
    <text x="164" y="126" font-size="9" class="w4 t3">own branches</text>

    <line x1="280" y1="54" x2="280" y2="128" class="divider"/>

    <text x="298" y="92" font-size="34" class="w7 amb">${stats.totalStars}</text>
    <text x="298" y="112" font-size="10" class="w5 t2">Stars</text>
    <text x="298" y="126" font-size="9" class="w4 t3">total earned</text>

    <!-- Bottom Live Repo Capsule -->
    <rect x="24" y="144" width="366" height="34" rx="8" class="surface"/>
    <rect class="sq" x="36" y="158" width="6" height="6" rx="1.5" fill="var(--accent)"/>
    <text x="50" y="164.5" font-size="9.5" class="w5 t3">LATEST</text>
    <text x="98" y="164.5" font-size="10.5" class="w7 t1">${esc(latest.name || 'Vanishly')}</text>
    <text x="378" y="164.5" font-size="9.5" class="w5 acc" text-anchor="end">${esc(latest.pushedAt || '')}</text>
  `;

  return renderBentoCard({
    id: 'stats',
    width: 414,
    height: 196,
    durationSec: 11,
    glowCorner: 'tr',
    title: 'Live GitHub Metrics — SatyamxAI',
    desc: `Automated GitHub metrics: ${stats.totalRepos} repositories, ${stats.originalCommits} commits, ${stats.totalStars} stars, latest push ${latest.name}.`,
    body,
  });
}
