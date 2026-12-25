import { esc, renderCardShell } from '../svg-theme.mjs';

export function renderTimelineCard(data) {
  const { timeline, stats } = data;
  const maxContribs = Math.max(...timeline.map((t) => t.contribs), 1);

  const startX = 24;
  const colW = 150;
  const gap = 11.5;

  const nodesSvg = timeline
    .map((item, idx) => {
      const x = startX + idx * (colW + gap);
      const cx = x + colW / 2;
      const tone =
        idx === timeline.length - 1
          ? 'accent'
          : idx >= 3
            ? 'accent-2'
            : idx === 2
              ? 'amber'
              : 'text-2';
      const delay = (idx * 0.25).toFixed(2);
      const barW = Math.max(8, Math.round((item.contribs / maxContribs) * (colW - 24)));

      return `
        <g>
          <!-- Period label -->
          <text x="${cx}" y="60" font-size="10" class="w7" fill="var(--${tone})" text-anchor="middle">${esc(item.period)}</text>

          <!-- Commit Node on Spine -->
          <rect class="sq" x="${cx - 7}" y="69" width="14" height="14" rx="3" fill="var(--bg)" stroke="var(--${tone})" stroke-width="2" style="animation-delay:${delay}s"/>
          <rect class="sq" x="${cx - 3}" y="73" width="6" height="6" rx="1" fill="var(--${tone})" style="animation-delay:${delay}s"/>

          <!-- Vertical connector -->
          <line x1="${cx}" y1="83" x2="${cx}" y2="96" stroke="var(--border-hi)" stroke-width="1"/>

          <!-- Era Card -->
          <rect x="${x}" y="96" width="${colW}" height="142" rx="8" class="surface tile-focus" style="animation-delay:${(idx * 2.1).toFixed(1)}s"/>

          <!-- Era Tag Pill -->
          <rect x="${x + 10}" y="106" width="${Math.round(item.tag.length * 5.6 + 14)}" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="${x + 17}" y="118.5" font-size="9" class="w7" fill="var(--${tone})">${esc(item.tag)}</text>

          <!-- Title & Repos -->
          <text x="${x + 10}" y="142" font-size="11.5" class="w7 t1">${esc(item.title)}</text>
          <text x="${x + 10}" y="160" font-size="9.5" class="w5 acc2">${esc(item.repos.length > 22 ? item.repos.slice(0, 21) + '…' : item.repos)}</text>
          <text x="${x + 10}" y="177" font-size="9" class="w4 t3">${esc(item.detail.length > 23 ? item.detail.slice(0, 22) + '…' : item.detail)}</text>

          <!-- Bottom Era Contribution Bar -->
          <line x1="${x + 10}" y1="196" x2="${x + colW - 10}" y2="196" class="divider"/>
          <text x="${x + 10}" y="213" font-size="10.5" class="w7 t1">${item.contribs} <tspan class="w4 t3" font-size="9.5">contribs</tspan></text>
          <rect x="${x + 10}" y="221" width="${colW - 20}" height="6" rx="2" fill="var(--surface-2)"/>
          <rect class="px-rev" x="${x + 10}" y="221" width="${barW}" height="6" rx="2" fill="var(--${tone})" style="animation-delay:${delay}s"/>
        </g>`;
    })
    .join('');

  // Proportional trajectory bar at bottom
  let segX = 166;
  const totalBarEnd = 742;
  const totalBarW = totalBarEnd - segX;
  const trajSvg = timeline
    .map((item, idx) => {
      const isLast = idx === timeline.length - 1;
      const w = isLast
        ? Math.max(18, totalBarEnd - segX)
        : Math.max(18, Math.round((item.contribs / stats.allTimeContributions) * (totalBarW - (timeline.length - 1) * 4)));
      const tone =
        idx === timeline.length - 1
          ? 'accent'
          : idx >= 3
            ? 'accent-2'
            : idx === 2
              ? 'amber'
              : 'text-3';
      const el = `<rect class="px-rev" x="${segX}" y="261" width="${w}" height="10" rx="2" fill="var(--${tone})" style="animation-delay:${(idx * 0.18).toFixed(2)}s"/>`;
      segX += w + 4;
      return el;
    })
    .join('');

  const styleExtra = `
    @keyframes railPacket {
      0% { transform: translateX(0px); opacity: 0; }
      8% { opacity: 1; }
      85% { transform: translateX(638px); opacity: 1; }
      94%, 100% { transform: translateX(638px); opacity: 0; }
    }
    .packet { animation: railPacket var(--dur) linear infinite; }
  `;

  const body = `
    <!-- Git-log Horizontal Spine -->
    <line x1="99" y1="76" x2="741" y2="76" stroke="var(--border-hi)" stroke-width="2" stroke-dasharray="4 3"/>
    <circle class="packet" cx="99" cy="76" r="4" fill="var(--accent)"/>

    <!-- 5 Era Milestone Columns -->
    ${nodesSvg}

    <!-- Bottom Trajectory Bar -->
    <rect x="24" y="250" width="792" height="32" rx="6" class="surface"/>
    <text x="36" y="270" font-size="10" class="w7 t2" letter-spacing="0.4">COMMIT TRAJECTORY</text>
    ${trajSvg}
    <text x="804" y="270" font-size="10" class="w7 acc" text-anchor="end">${stats.allTimeContributions} TOTAL</text>
  `;

  return renderCardShell({
    id: 'timeline',
    width: 840,
    height: 300,
    durationSec: 13,
    moduleTag: '02 / ABOUT ME — COMMIT TIMELINE',
    metaTag: `GIT HISTORY · 2023.08 -> 2026.12 · ${stats.allTimeContributions} CONTRIBS`,
    title: 'About Me — Commit-History Timeline (2023 to 2026)',
    desc: 'Chronological commit history showing SatyamxAI progression from HTML/CSS and Python ML to industrial MySQL ERP, YOLOv8 computer vision, and Kotlin Jetpack Compose.',
    hasTopBus: true,
    hasBottomBus: true,
    styleExtra,
    body,
  });
}
