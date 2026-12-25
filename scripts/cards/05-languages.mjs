import { esc, fmtBytesKB, renderCardShell, resolveLangColor } from '../svg-theme.mjs';

export function renderLanguagesCard(data) {
  const { items, totalBytes } = data.languages;
  const top6 = items.slice(0, 6);
  const rest = items.slice(6);
  const otherBytes = rest.reduce((s, r) => s + r.bytes, 0);
  const rows = [
    ...top6,
    ...(otherBytes > 0
      ? [
          {
            name: `Other (${rest.length})`,
            color: 'var(--text-3)',
            bytes: otherBytes,
            pct: Number(((otherBytes / totalBytes) * 100).toFixed(1)),
            repoCount: null,
          },
        ]
      : []),
  ];

  // Stacked proportional distribution bar
  const barTotalW = 374;
  let segX = 20;
  const segs = rows.map((row, idx) => {
    const isLast = idx === rows.length - 1;
    const w = isLast
      ? Math.max(4, 20 + barTotalW - segX)
      : Math.max(6, Math.round((row.bytes / totalBytes) * (barTotalW - (rows.length - 1) * 2)));
    const fill = resolveLangColor(row.name, row.color);
    const out = `<rect class="px-rev" x="${segX}" y="52" width="${w}" height="10" rx="2" fill="${fill}" style="animation-delay:${(idx * 0.1).toFixed(2)}s"/>`;
    segX += w + 2;
    return out;
  });

  const rowsSvg = rows
    .map((row, idx) => {
      const y = 80 + idx * 24;
      const fill = resolveLangColor(row.name, row.color);
      const trackW = 132;
      const fillW = Math.max(4, Math.round((row.bytes / top6[0].bytes) * trackW));
      const sizeStr = fmtBytesKB(row.bytes);
      return `
        <g>
          <rect class="sq" x="20" y="${y - 8}" width="8" height="8" rx="2" fill="${fill}" style="animation-delay:${(idx * 0.12).toFixed(2)}s"/>
          <text x="35" y="${y}" font-size="10.5" class="w5 t1">${esc(row.name)}</text>
          <rect x="132" y="${y - 6}" width="${trackW}" height="5" rx="2" fill="var(--surface-2)"/>
          <rect class="px-rev" x="132" y="${y - 6}" width="${fillW}" height="5" rx="2" fill="${fill}" style="animation-delay:${(idx * 0.12).toFixed(2)}s"/>
          <text x="316" y="${y}" font-size="10.5" class="w7 t1" text-anchor="end">${row.pct.toFixed(1)}%</text>
          <text x="394" y="${y}" font-size="9.5" class="w4 t3" text-anchor="end">${esc(sizeStr)}</text>
        </g>`;
    })
    .join('');

  const body = `
    <!-- Stacked Language Bar -->
    <rect x="20" y="52" width="${barTotalW}" height="10" rx="3" fill="var(--surface-2)"/>
    ${segs.join('\n    ')}
    <line x1="20" y1="68" x2="394" y2="68" class="divider"/>

    <!-- Language Breakdown Rows -->
    ${rowsSvg}

    <!-- Footer Note -->
    <line x1="20" y1="242" x2="394" y2="242" class="divider"/>
    <text x="20" y="256" font-size="9" class="w4 t3">Non-fork owned code · excludes upstream forks</text>
  `;

  return renderCardShell({
    id: 'languages',
    width: 414,
    height: 268,
    durationSec: 12,
    moduleTag: '05 / LANGUAGES',
    metaTag: `${(totalBytes / 1000000).toFixed(2)} MB · ${data.stats.originalRepos} OWN`,
    title: 'Language Distribution — SatyamxAI',
    desc: 'Actual GitHub Linguist byte distribution across 14 owned non-fork repositories.',
    hasTopBus: true,
    hasBottomBus: true,
    body,
  });
}
