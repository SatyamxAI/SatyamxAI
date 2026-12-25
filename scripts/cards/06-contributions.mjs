import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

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
  const startX = 250;
  const startY = 68;
  const cell = 8.6;
  const stepX = 10.6;
  const stepY = 13;

  const monthLabels = [];
  let lastMonth = -1;
  let lastLabelX = -100;
  weeks.forEach((w, wi) => {
    const firstDay = w.contributionDays[0];
    if (!firstDay) return;
    const m = Number(firstDay.date.slice(5, 7)) - 1;
    const lx = startX + wi * stepX;
    if (m !== lastMonth) {
      if (lx - lastLabelX >= 28) {
        monthLabels.push(`<text x="${lx.toFixed(1)}" y="56" font-size="8.5" class="w5 t3">${MONTHS[m]}</text>`);
        lastLabelX = lx;
      }
      lastMonth = m;
    }
  });

  const cellsSvg = [];
  weeks.forEach((w, wi) => {
    const x = (startX + wi * stepX).toFixed(1);
    w.contributionDays.forEach((d) => {
      const di = d.weekday ?? 0;
      const y = (startY + di * stepY).toFixed(1);
      const cls = levelClass(d.contributionCount);
      const delay = (wi * 0.04 + di * 0.025).toFixed(2);
      cellsSvg.push(
        `<rect class="sq ${cls}" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2" style="animation-delay:${delay}s"/>`
      );
    });
  });

  const legendLevels = ['l0', 'l1', 'l2', 'l3', 'l4'];
  const legendSvg = legendLevels
    .map(
      (cls, i) =>
        `<rect class="sq ${cls}" x="${700 + i * 12}" y="179" width="9" height="9" rx="2" style="animation-delay:${(2.1 + i * 0.09).toFixed(2)}s"/>`
    )
    .join('');

  const windowStart = weeks[0]?.contributionDays?.[0]?.date || calendar.startedAt;
  const windowEnd = weeks[weeks.length - 1]?.contributionDays?.slice(-1)?.[0]?.date || calendar.endedAt;

  const body = `
    <!-- Left Streak Monolith -->
    <text x="22" y="50" font-size="8.5" class="w7 t3" letter-spacing="0.5">PAST 12 MONTHS</text>
    <text x="22" y="76" font-size="25" class="w7 acc">${stats.pastYearContributions}</text>
    <text x="22" y="90" font-size="9" class="w4 t2">${stats.pastYearCommits} commits · ${stats.pastYearRestricted} priv</text>

    <line x1="22" y1="101" x2="202" y2="101" class="divider"/>

    <text x="22" y="117" font-size="8.5" class="w7 t3">LONGEST</text>
    <text x="22" y="135" font-size="14" class="w7 amb">${stats.longestStreak.length} days</text>
    <text x="22" y="148" font-size="8.5" class="w4 t3">${esc(stats.longestStreak.start.slice(5))} -> ${esc(stats.longestStreak.end.slice(5))}</text>

    <text x="116" y="117" font-size="8.5" class="w7 t3">CURRENT</text>
    <text x="116" y="135" font-size="14" class="w7 acc2">${stats.currentStreak.length} day</text>
    <text x="116" y="148" font-size="8.5" class="w4 t3">${esc(stats.currentStreak.end.slice(5))} · ${stats.currentStreak.contributions}c</text>

    <line x1="22" y1="158" x2="202" y2="158" class="divider"/>

    <text x="22" y="174" font-size="8.5" class="w7 t3">PEAK OUTPUT</text>
    <text x="22" y="191" font-size="12" class="w7 vio">${stats.bestDay.count}/day</text>
    <text x="202" y="191" font-size="8.5" class="w4 t3" text-anchor="end">${esc(stats.bestDay.date)}</text>

    <!-- Vertical Bus Separator -->
    <line x1="216" y1="36" x2="216" y2="196" class="divider"/>

    <!-- Right 53-Week Matrix -->
    ${monthLabels.join('\n    ')}
    <text x="230" y="${startY + 1 * stepY + 7}" font-size="8.5" class="w5 t3">M</text>
    <text x="230" y="${startY + 3 * stepY + 7}" font-size="8.5" class="w5 t3">W</text>
    <text x="230" y="${startY + 5 * stepY + 7}" font-size="8.5" class="w5 t3">F</text>

    ${cellsSvg.join('\n    ')}

    <!-- Heatmap Footer -->
    <text x="250" y="187" font-size="8.5" class="w4 t3">${stats.activeDaysPastYear} active days · ${stats.pastYearRepos} repos created</text>
    <text x="692" y="187" font-size="8.5" class="w4 t3" text-anchor="end">Less</text>
    ${legendSvg}
    <text x="764" y="187" font-size="8.5" class="w4 t3">More</text>
    <g class="c-t3" transform="translate(804, 178) scale(0.8)">${ICONS.arrowUpRight}</g>
  `;

  return renderBlueprintShell({
    id: 'contributions',
    width: 840,
    height: 214,
    durationSec: 14,
    tag: '06 // CONTRIBUTION MATRIX & STREAK',
    meta: `53W: ${windowStart} -> ${windowEnd}`,
    title: 'Contribution Calendar and Streak — SatyamxAI',
    desc: `Contribution monolith and 53-week GitHub matrix: ${stats.pastYearContributions} contributions in past year, ${stats.longestStreak.length}-day longest streak, ${stats.currentStreak.length}-day current streak.`,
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
