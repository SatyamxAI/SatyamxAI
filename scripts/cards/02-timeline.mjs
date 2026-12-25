import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderTimelineCard(data) {
  const { timeline, stats } = data;
  const xs = [104, 260, 416, 572, 728];
  const mainY = 132;

  const branchesSvg = timeline
    .map((item, idx) => {
      const cx = xs[idx];
      const above = idx % 2 === 0;
      const branchY = above ? 64 : 196;
      const tone =
        idx === timeline.length - 1
          ? 'accent'
          : idx >= 3
            ? 'accent-2'
            : idx === 2
              ? 'amber'
              : 'text-2';
      const delay = (idx * 0.24).toFixed(2);

      // Smooth git-graph curve out from mainY to branchY
      const startX = cx - 44;
      const curvePath = `M ${startX} ${mainY} C ${startX + 20} ${mainY}, ${cx - 22} ${branchY}, ${cx} ${branchY} L ${cx + 52} ${branchY}`;

      // Mini commit-intensity square pips (1..5 squares)
      const pipsCount = Math.min(5, Math.max(1, Math.ceil(item.contribs / 8)));
      const pips = [];
      for (let p = 0; p < 5; p++) {
        const filled = p < pipsCount;
        const px = cx - 42 + p * 8;
        const py = above ? branchY + 34 : branchY - 40;
        pips.push(
          `<rect class="sq" x="${px}" y="${py}" width="6" height="6" rx="1.2" fill="${filled ? `var(--${tone})` : 'var(--surface-2)'}" style="animation-delay:${(Number(delay) + p * 0.06).toFixed(2)}s"/>`
        );
      }

      const labelTop = above ? branchY - 22 : branchY + 18;
      const subTop = above ? branchY - 9 : branchY + 31;
      const repoTop = above ? branchY + 16 : branchY - 12;
      const statX = cx + 4;
      const statY = above ? branchY + 40 : branchY - 34;

      return `
        <g>
          <!-- Git Branch Curve -->
          <path d="${curvePath}" fill="none" stroke="var(--${tone})" stroke-width="2" stroke-opacity="0.85" class="trace-anim" style="animation-delay:${delay}s"/>

          <!-- Main Spine Junction Dot -->
          <circle cx="${startX}" cy="${mainY}" r="3.5" fill="var(--bg)" stroke="var(--${tone})" stroke-width="1.8"/>

          <!-- Branch Commit Square Node -->
          <rect class="sq" x="${cx - 6}" y="${branchY - 6}" width="12" height="12" rx="3" fill="var(--bg)" stroke="var(--${tone})" stroke-width="2" style="animation-delay:${delay}s"/>
          <rect class="sq" x="${cx - 2.5}" y="${branchY - 2.5}" width="5" height="5" rx="1" fill="var(--${tone})" style="animation-delay:${delay}s"/>

          <!-- Period & Title -->
          <text x="${cx - 42}" y="${labelTop}" font-size="9" class="w7" fill="var(--${tone})">${esc(item.period)} · ${esc(item.tag)}</text>
          <text x="${cx - 42}" y="${subTop}" font-size="11.5" class="w7 t1">${esc(item.title)}</text>

          <!-- Repos -->
          <text x="${cx - 42}" y="${repoTop}" font-size="9.5" class="w5 t2">${esc(item.repos.length > 22 ? item.repos.slice(0, 21) + '…' : item.repos)}</text>

          <!-- Intensity Squares + Contribs -->
          ${pips.join('\n          ')}
          <text x="${statX}" y="${statY}" font-size="9.5" class="w7 t1">${item.contribs} <tspan class="w4 t3">contribs</tspan></text>
        </g>`;
    })
    .join('');

  const styleExtra = `
    @keyframes gitHeadPacket {
      0% { transform: translateX(0px); opacity: 0; }
      7% { opacity: 1; }
      88% { transform: translateX(732px); opacity: 1; }
      95%, 100% { transform: translateX(732px); opacity: 0; }
    }
    .head-pkt { animation: gitHeadPacket var(--dur) linear infinite; }
  `;

  const body = `
    <!-- Main Branch Rail -->
    <text x="24" y="${mainY + 4}" font-size="9.5" class="w7 acc">main</text>
    <line x1="56" y1="${mainY}" x2="788" y2="${mainY}" stroke="var(--border-hi)" stroke-width="2.2" stroke-dasharray="5 3"/>
    <circle class="head-pkt" cx="56" cy="${mainY}" r="4.5" fill="var(--accent)"/>
    <text x="816" y="${mainY + 4}" font-size="9.5" class="w7 acc" text-anchor="end">HEAD</text>

    <!-- Branching Milestones -->
    ${branchesSvg}

    <!-- Click hint -->
    <g class="c-t3" transform="translate(804, 226) scale(0.85)">${ICONS.arrowUpRight}</g>
  `;

  return renderBlueprintShell({
    id: 'timeline',
    width: 840,
    height: 254,
    durationSec: 13,
    tag: '02 // ABOUT ME — GIT COMMIT TIMELINE',
    meta: `2023.08 -> 2026.12 · ${stats.allTimeContributions} TOTAL CONTRIBS`,
    title: 'About Me — Git Commit-History Timeline',
    desc: 'Branching git timeline tracking SatyamxAI evolution from profile init and web/ML foundations to industrial ERP, computer vision, and native Android.',
    hasTopBus: true,
    hasBottomBus: true,
    accentColor: 'var(--accent-2)',
    styleExtra,
    body,
  });
}
