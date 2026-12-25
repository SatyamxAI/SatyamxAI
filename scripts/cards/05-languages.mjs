import { esc, fmtBytesKB, ICONS, renderBentoCard, resolveLangColor } from '../svg-theme.mjs';

export function renderLanguagesCard(data) {
  const { items, totalBytes } = data.languages;
  const rows = items.slice(0, 5);
  const topBytes = rows[0]?.bytes || 1;

  const barTotalW = 366;
  let segX = 24;
  const segs = rows.map((row, idx) => {
    const isLast = idx === rows.length - 1;
    const w = isLast
      ? Math.max(4, 24 + barTotalW - segX)
      : Math.max(6, Math.round((row.bytes / totalBytes) * (barTotalW - (rows.length - 1) * 3)));
    const fill = resolveLangColor(row.name, row.color);
    const out = `<rect class="px-rev" x="${segX}" y="52" width="${w}" height="6" rx="3" fill="${fill}" style="animation-delay:${(idx * 0.1).toFixed(2)}s"/>`;
    segX += w + 3;
    return out;
  });

  const rowsSvg = rows
    .map((row, idx) => {
      const y = 82 + idx * 22;
      const fill = resolveLangColor(row.name, row.color);
      const trackW = 140;
      const fillW = Math.max(4, Math.round((row.bytes / topBytes) * trackW));
      return `
        <g>
          <rect class="sq" x="24" y="${y - 7}" width="6" height="6" rx="1.5" fill="${fill}" style="animation-delay:${(idx * 0.11).toFixed(2)}s"/>
          <text x="38" y="${y}" font-size="10.2" class="w5 t1">${esc(row.name)}</text>
          <rect x="128" y="${y - 4.5}" width="${trackW}" height="3.5" rx="1.75" fill="var(--surface-2)"/>
          <rect class="px-rev" x="128" y="${y - 4.5}" width="${fillW}" height="3.5" rx="1.75" fill="${fill}" style="animation-delay:${(idx * 0.11).toFixed(2)}s"/>
          <text x="326" y="${y}" font-size="10.2" class="w7 t1" text-anchor="end">${row.pct.toFixed(1)}%</text>
          <text x="390" y="${y}" font-size="9" class="w4 t3" text-anchor="end">${esc(fmtBytesKB(row.bytes))}</text>
        </g>`;
    })
    .join('');

  const body = `
    <text x="24" y="30" font-size="9.5" class="w7 t3" letter-spacing="1.1">LANGUAGES</text>
    <text x="366" y="30" font-size="9.5" class="w5 t3" text-anchor="end">${(totalBytes / 1000000).toFixed(2)} MB</text>
    <g class="c-acc2" transform="translate(374, 19.5) scale(0.85)">${ICONS.arrowUpRight}</g>
    <line x1="24" y1="39" x2="390" y2="39" class="divider"/>

    <rect x="24" y="52" width="${barTotalW}" height="6" rx="3" fill="var(--surface-2)"/>
    ${segs.join('\n    ')}
    ${rowsSvg}
  `;

  return renderBentoCard({
    id: 'languages',
    width: 414,
    height: 196,
    durationSec: 12,
    glowCorner: 'tl',
    title: 'Core Language Distribution — SatyamxAI',
    desc: 'Automated GitHub Linguist breakdown across SatyamxAI Python, JavaScript, HTML, CSS, and C repositories.',
    body,
  });
}
