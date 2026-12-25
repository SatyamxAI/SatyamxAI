import { esc, ICONS, renderCardShell } from '../svg-theme.mjs';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function levelClass(count) {
  if (count <= 0) return 'l0';
  if (count <= 2) return 'l1';
  if (count <= 4) return 'l2';
  if (count <= 7) return 'l3';
  return 'l4';
}

export function renderContributionsCard(data) {
  const { calendar, stats } = data;
  const weeks = calendar.weeks.slice(-53);
  const startX = 64;
  const startY = 136;
  const cell = 11;
  const step = 14;

  // Month labels above week columns
  const monthLabels = [];
  let lastMonth = -1;
  let lastLabelX = -100;
  weeks.forEach((w, wi) => {
    const firstDay = w.contributionDays[0];
    if (!firstDay) return;
    const m = Number(firstDay.date.slice(5, 7)) - 1;
    const lx = startX + wi * step;
    if (m !== lastMonth) {
      if (lx - lastLabelX >= 28) {
        monthLabels.push(`<text x="${lx}" y="127" font-size="9" class="w5 t3">${MONTHS[m]}</text>`);
        lastLabelX = lx;
      }
      lastMonth = m;
    }
  });

  // Heatmap squares with sequenced column-by-column reveal
  const cellsSvg = [];
  weeks.forEach((w, wi) => {
    const x = startX + wi * step;
    w.contributionDays.forEach((d) => {
      const di = d.weekday ?? 0;
      const y = startY + di * step;
      const cls = levelClass(d.contributionCount);
      const delay = (wi * 0.042 + di * 0.025).toFixed(2);
      cellsSvg.push(
        `<rect class="sq hc ${cls}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2.5" style="animation-delay:${delay}s"/>`
      );
    });
  });

  // 4 Top Telemetry Cards
  const kpis = [
    {
      label: 'PAST 12 MONTHS',
      val: String(stats.pastYearContributions),
      sub: `${stats.pastYearCommits} commits · ${stats.pastYearRestricted} priv`,
      tone: 'accent',
      icon: ICONS.commit,
    },
    {
      label: 'LONGEST STREAK',
      val: `${stats.longestStreak.length} days`,
      sub: `${stats.longestStreak.start.slice(5)} -> ${stats.longestStreak.end.slice(5)} · ${stats.longestStreak.contributions} total`,
      tone: 'amber',
      icon: ICONS.flame,
    },
    {
      label: 'CURRENT STREAK',
      val: `${stats.currentStreak.length} day`,
      sub: `Last active ${stats.currentStreak.end.slice(5)} · ${stats.currentStreak.contributions} total`,
      tone: 'accent-2',
      icon: ICONS.flame,
    },
    {
      label: 'PEAK DAY',
      val: `${stats.bestDay.count}/day`,
      sub: `${stats.bestDay.date} · ${stats.activeDaysPastYear}d active`,
      tone: 'violet',
      icon: ICONS.star,
    },
  ];

  const kpiW = 190;
  const kpiGap = 12;
  const kpisSvg = kpis
    .map((k, idx) => {
      const x = 22 + idx * (kpiW + kpiGap);
      return `
        <g>
          <rect x="${x}" y="48" width="${kpiW}" height="60" rx="7" class="surface tile-focus" style="animation-delay:${(idx * 2.8).toFixed(1)}s"/>
          <g transform="translate(${x + 11}, 56) scale(0.75)" style="color:var(--${k.tone});fill:var(--${k.tone})">${k.icon}</g>
          <text x="${x + 28}" y="65" font-size="8.5" class="w7 t3" letter-spacing="0.4">${esc(k.label)}</text>
          <text x="${x + 12}" y="84" font-size="15" class="w7" fill="var(--${k.tone})">${esc(k.val)}</text>
          <text x="${x + 12}" y="99" font-size="8.5" class="w4 t3">${esc(k.sub)}</text>
        </g>`;
    })
    .join('');

  // Legend squares
  const legendLevels = ['var(--c0)', 'var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];
  const legendSvg = legendLevels
    .map(
      (c, i) =>
        `<rect class="sq" x="${722 + i * 14}" y="248" width="10" height="10" rx="2" fill="${c}" style="animation-delay:${(2.1 + i * 0.1).toFixed(2)}s"/>`
    )
    .join('');

  const windowStart = weeks[0]?.contributionDays?.[0]?.date || calendar.startedAt;
  const windowEnd = weeks[weeks.length - 1]?.contributionDays?.slice(-1)?.[0]?.date || calendar.endedAt;

  const body = `
    ${kpisSvg}

    <!-- Heatmap Panel -->
    <rect x="22" y="116" width="796" height="124" rx="8" class="surface"/>
    ${monthLabels.join('\n    ')}
    <text x="34" y="${startY + 1 * step + 9}" font-size="8.5" class="w5 t3">Mon</text>
    <text x="34" y="${startY + 3 * step + 9}" font-size="8.5" class="w5 t3">Wed</text>
    <text x="34" y="${startY + 5 * step + 9}" font-size="8.5" class="w5 t3">Fri</text>

    ${cellsSvg.join('\n    ')}

    <!-- Legend -->
    <text x="24" y="256" font-size="9" class="w4 t3">Includes ${stats.pastYearRestricted} private contributions · ${stats.pastYearRepos} repos created</text>
    <text x="714" y="256" font-size="9" class="w4 t3" text-anchor="end">Less</text>
    ${legendSvg}
    <text x="796" y="256" font-size="9" class="w4 t3">More</text>
  `;

  return renderCardShell({
    id: 'contributions',
    width: 840,
    height: 274,
    durationSec: 14,
    moduleTag: '06 / CONTRIBUTION CALENDAR & STREAK',
    metaTag: `53 WEEKS · ${windowStart} -> ${windowEnd}`,
    title: 'Contribution Calendar and Streak — SatyamxAI',
    desc: `GitHub contribution calendar showing ${stats.pastYearContributions} contributions over the past year, longest streak of ${stats.longestStreak.length} days, and current streak of ${stats.currentStreak.length} day.`,
    hasTopBus: true,
    hasBottomBus: true,
    styleExtra: `
      .l0 { fill: var(--c0); }
      .l1 { fill: var(--c1); stroke: var(--border); stroke-width: 0.35; }
      .l2 { fill: var(--c2); stroke: var(--border); stroke-width: 0.35; }
      .l3 { fill: var(--c3); stroke: var(--border); stroke-width: 0.35; }
      .l4 { fill: var(--c4); stroke: var(--border); stroke-width: 0.35; }
    `,
    body,
  });
}
