import { esc, fmtBytesKB, renderBlueprintShell, resolveLangColor } from '../svg-theme.mjs';

export function renderLanguagesCard(data) {
  const { items, totalBytes } = data.languages;
  const rows = items.slice(0, 5);
  const topBytes = rows[0]?.bytes || 1;

  // Stacked spectrum bar
  const barTotalW = 370;
  let segX = 22;
  const segs = rows.map((row, idx) => {
    const isLast = idx === rows.length - 1;
    const w = isLast
      ? Math.max(4, 22 + barTotalW - segX)
      : Math.max(6, Math.round((row.bytes / totalBytes) * (barTotalW - (rows.length - 1) * 2)));
    const fill = resolveLangColor(row.name, row.color);
    const out = `<rect class="px-rev" x="${segX}" y="44" width="${w}" height="10" rx="2" fill="${fill}" style="animation-delay:${(idx * 0.1).toFixed(2)}s"/>`;
    segX += w + 2;
    return out;
  });

  const rowsSvg = rows
    .map((row, idx) => {
      const y = 78 + idx * 25;
      const fill = resolveLangColor(row.name, row.color);
      const trackW = 142;
      const fillW = Math.max(4, Math.round((row.bytes / topBytes) * trackW));
      return `
        <g>
          <rect class="sq" x="22" y="${y - 8}" width="7.5" height="7.5" rx="1.8" fill="${fill}" style="animation-delay:${(idx * 0.11).toFixed(2)}s"/>
          <text x="36" y="${y}" font-size="10.5" class="w5 t1">${esc(row.name)}</text>
          <rect x="124" y="${y - 5.5}" width="${trackW}" height="4.5" rx="2" fill="var(--surface-2)"/>
          <rect class="px-rev" x="124" y="${y - 5.5}" width="${fillW}" height="4.5" rx="2" fill="${fill}" style="animation-delay:${(idx * 0.11).toFixed(2)}s"/>
          <text x="322" y="${y}" font-size="10.5" class="w7 t1" text-anchor="end">${row.pct.toFixed(1)}%</text>
          <text x="392" y="${y}" font-size="9.5" class="w4 t3" text-anchor="end">${esc(fmtBytesKB(row.bytes))}</text>
        </g>`;
    })
    .join('');

  const body = `
    <rect x="22" y="44" width="${barTotalW}" height="10" rx="3" fill="var(--surface-2)"/>
    ${segs.join('\n    ')}
    <line x1="22" y1="61" x2="392" y2="61" class="divider"/>
    ${rowsSvg}
    <line x1="22" y1="204" x2="392" y2="204" class="divider"/>
    <text x="22" y="218" font-size="8.5" class="w4 t3">${esc(data.languages.scope)}</text>
  `;

  return renderBlueprintShell({
    id: 'languages',
    width: 414,
    height: 230,
    durationSec: 12,
    tag: '05 // CORE LANGUAGES',
    meta: `${(totalBytes / 1000000).toFixed(2)} MB`,
    hasArrow: true,
    title: 'Core Language Distribution — SatyamxAI',
    desc: 'Automated GitHub Linguist breakdown across SatyamxAI Python, JavaScript, Web, and C repositories.',
    hasTopBus: true,
    hasBottomBus: true,
    accentColor: 'var(--accent-2)',
    body,
  });
}
