import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderStatsCard(data) {
  const { stats, user } = data;
  const latest = stats.latestRepo || {};

  const body = `
    <!-- Clean 2x2 Automated Counters (no streak/yearly matrix) -->
    <text x="22" y="54" font-size="9" class="w7 t3" letter-spacing="0.5">REPOSITORIES</text>
    <text x="22" y="84" font-size="28" class="w7 acc">${stats.totalRepos}</text>
    <text x="22" y="100" font-size="9" class="w4 t2">${stats.originalRepos} coding · ${stats.forkRepos} forks</text>

    <line x1="207" y1="42" x2="207" y2="162" class="divider"/>

    <text x="224" y="54" font-size="9" class="w7 t3" letter-spacing="0.5">OWN COMMITS</text>
    <text x="224" y="84" font-size="28" class="w7 acc2">${stats.originalCommits}</text>
    <text x="224" y="100" font-size="9" class="w4 t2">original repo branches</text>

    <line x1="22" y1="112" x2="392" y2="112" class="divider"/>

    <text x="22" y="130" font-size="9" class="w7 t3" letter-spacing="0.5">STARS RECEIVED</text>
    <text x="22" y="152" font-size="20" class="w7 amb">${stats.totalStars}</text>
    <text x="52" y="152" font-size="9.5" class="w4 t2">across repos · ${user.starredCount} starred</text>

    <text x="224" y="130" font-size="9" class="w7 t3" letter-spacing="0.5">CORE LANGUAGES</text>
    <text x="224" y="152" font-size="13" class="w7 vio">Python · C · JS · SQL</text>

    <!-- Dynamic Latest Activity Strip -->
    <line x1="22" y1="168" x2="392" y2="168" class="divider"/>
    <rect x="22" y="178" width="370" height="36" rx="5" class="surface"/>
    <rect class="sq" x="32" y="193" width="6" height="6" rx="1.5" fill="var(--accent)"/>
    <text x="45" y="199" font-size="9.5" class="w7 t3">LATEST</text>
    <text x="92" y="199" font-size="10.5" class="w7 t1">${esc(latest.name || 'Vanishly')}</text>
    <text x="382" y="199" font-size="9.5" class="w5 acc" text-anchor="end">${esc(latest.pushedAt || '')}</text>
  `;

  return renderBlueprintShell({
    id: 'stats',
    width: 414,
    height: 230,
    durationSec: 11,
    tag: '04 // LIVE GITHUB STATS',
    meta: 'AUTO API v4',
    hasArrow: true,
    title: 'Live GitHub Metrics — SatyamxAI',
    desc: `Live automated GitHub metrics for SatyamxAI: ${stats.totalRepos} repositories, ${stats.originalCommits} original commits, ${stats.totalStars} stars, latest push ${latest.name}.`,
    hasTopBus: true,
    hasBottomBus: true,
    body,
  });
}
