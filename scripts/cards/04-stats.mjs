import { esc, renderCardShell } from '../svg-theme.mjs';

export function renderStatsCard(data) {
  const { stats } = data;

  const tiles = [
    {
      label: 'ALL-TIME CONTRIBS',
      value: String(stats.allTimeContributions),
      sub: `${stats.pastYearContributions} in 12m · ${stats.activeDaysAllTime}d active`,
      tone: 'accent',
    },
    {
      label: 'REPOSITORIES',
      value: String(stats.totalRepos),
      sub: `${stats.originalRepos} own · ${stats.forkRepos} forks · ${stats.privateRepos} priv`,
      tone: 'accent-2',
    },
    {
      label: 'OWN COMMITS',
      value: String(stats.originalCommits),
      sub: stats.forkAuthoredNote || 'default branches',
      tone: 'amber',
    },
    {
      label: 'STARS & REACH',
      value: String(stats.totalStars),
      sub: `${data.user.followers} follower · ${data.user.starredCount} starred`,
      tone: 'violet',
    },
  ];

  const tileW = 181;
  const tileH = 74;
  const tilesSvg = tiles
    .map((t, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 20 + col * (tileW + 12);
      const y = 52 + row * (tileH + 10);
      const d = (idx * 0.22).toFixed(2);
      return `
        <g>
          <rect x="${x}" y="${y}" width="${tileW}" height="${tileH}" rx="8" class="surface tile-focus" style="animation-delay:${(idx * 2.3).toFixed(1)}s"/>
          <text x="${x + 12}" y="${y + 18}" font-size="9" class="w7 t3" letter-spacing="0.5">${esc(t.label)}</text>
          <rect class="sq" x="${x + tileW - 18}" y="${y + 11}" width="5" height="5" rx="1" fill="var(--${t.tone})" style="animation-delay:${d}s"/>
          <rect class="sq" x="${x + tileW - 25}" y="${y + 11}" width="5" height="5" rx="1" fill="var(--border-hi)" style="animation-delay:${(Number(d) + 0.08).toFixed(2)}s"/>
          <text x="${x + 12}" y="${y + 46}" font-size="24" class="w7" fill="var(--${t.tone})">${esc(t.value)}</text>
          <text x="${x + 12}" y="${y + 63}" font-size="9" class="w4 t2">${esc(t.sub)}</text>
        </g>`;
    })
    .join('');

  // Yearly velocity bar strip
  const years = Object.entries(stats.yearlyContributions).sort((a, b) => a[0].localeCompare(b[0]));
  const maxY = Math.max(...years.map(([, v]) => v), 1);
  const yearColsSvg = years
    .map(([yr, count], idx) => {
      const x = 32 + idx * 89;
      const maxW = 76;
      const barW = Math.max(4, Math.round((count / maxW) * 0 + (count / maxY) * 76));
      const tone = idx === years.length - 1 ? 'accent' : idx === years.length - 2 ? 'accent-2' : 'text-3';
      return `
        <g>
          <text x="${x}" y="232" font-size="9" class="w5 t3">${esc(yr)}</text>
          <text x="${x + 76}" y="232" font-size="9.5" class="w7 t1" text-anchor="end">${count}</text>
          <rect x="${x}" y="237" width="76" height="5" rx="2" fill="var(--surface-2)"/>
          <rect class="px-rev" x="${x}" y="237" width="${barW}" height="5" rx="2" fill="var(--${tone})" style="animation-delay:${(idx * 0.16).toFixed(2)}s"/>
        </g>`;
    })
    .join('');

  const body = `
    ${tilesSvg}
    <rect x="20" y="216" width="374" height="36" rx="7" class="surface"/>
    ${yearColsSvg}
  `;

  return renderCardShell({
    id: 'stats',
    width: 414,
    height: 268,
    durationSec: 11,
    moduleTag: '04 / GITHUB STATS',
    metaTag: 'VERIFIED API v4',
    title: 'GitHub Statistics — SatyamxAI',
    desc: `Real GitHub account metrics for SatyamxAI: ${stats.allTimeContributions} all-time contributions, ${stats.totalRepos} repositories (${stats.originalRepos} original), ${stats.originalCommits} commits, and ${stats.totalStars} stars.`,
    hasTopBus: true,
    hasBottomBus: true,
    body,
  });
}
