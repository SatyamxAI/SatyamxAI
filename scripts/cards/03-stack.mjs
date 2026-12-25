import { esc, ICONS, renderCardShell } from '../svg-theme.mjs';

export function renderStackCard(data) {
  const { stack } = data;
  const cardW = 390;
  const cardH = 114;
  const gap = 16;

  const pillarsSvg = stack
    .map((pillar, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 22 + col * (cardW + gap);
      const y = 54 + row * (cardH + 14);
      const tone =
        idx === 0 ? 'accent' : idx === 1 ? 'accent-2' : idx === 2 ? 'amber' : 'violet';

      // 5-square sequenced meter
      const meter = [];
      for (let s = 0; s < 5; s++) {
        const filled = s < pillar.level;
        meter.push(
          `<rect class="sq" x="${x + cardW - 60 + s * 9}" y="${y + 14}" width="6" height="6" rx="1" fill="${filled ? `var(--${tone})` : 'var(--surface-2)'}" stroke="${filled ? 'none' : 'var(--border)'}" style="animation-delay:${(idx * 0.2 + s * 0.08).toFixed(2)}s"/>`
        );
      }

      // Lay out pills across 2 clean rows within 366px inner width
      const maxX = x + cardW - 12;
      let px = x + 12;
      let py = y + 52;
      let rowNum = 0;
      const pills = [];

      for (let p = 0; p < pillar.items.length; p++) {
        const item = pillar.items[p];
        const pw = Math.round(item.length * 5.75 + 14);
        if (px + pw > maxX) {
          rowNum += 1;
          if (rowNum > 1) break;
          px = x + 12;
          py += 26;
        }
        pills.push(`
          <g transform="translate(${px}, ${py})">
            <rect width="${pw}" height="20" rx="4" class="surface-2"/>
            <text x="7" y="13.5" font-size="9.5" class="w5 t1">${esc(item)}</text>
          </g>`);
        px += pw + 6;
      }

      const iconPath = ICONS[pillar.id] || ICONS.tooling;

      return `
        <g>
          <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="8" class="surface tile-focus" style="animation-delay:${(idx * 2.5).toFixed(1)}s"/>
          <rect x="${x + 12}" y="${y + 11}" width="26" height="26" rx="6" fill="var(--surface-2)" stroke="var(--${tone})" stroke-opacity="0.45"/>
          <g transform="translate(${x + 17}, ${y + 16})" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
          <text x="${x + 46}" y="${y + 22}" font-size="11" class="w7 t1" letter-spacing="0.4">${esc(pillar.label)}</text>
          <text x="${x + 46}" y="${y + 35}" font-size="9.5" class="w4 t3">${esc(pillar.evidence)}</text>
          ${meter.join('\n          ')}
          <line x1="${x + 12}" y1="${y + 44}" x2="${x + cardW - 12}" y2="${y + 44}" class="divider"/>
          ${pills.join('')}
        </g>`;
    })
    .join('');

  return renderCardShell({
    id: 'stack',
    width: 840,
    height: 304,
    durationSec: 12,
    moduleTag: '03 / TECHNOLOGY STACK',
    metaTag: 'DERIVED FROM REPO MANIFESTS (GRADLE · PIP · NPM · PUBSPEC)',
    title: 'Technology Stack — Based on Repository Analysis',
    desc: 'Verified technologies extracted from SatyamxAI repository manifests across Mobile/Android, AI/ML/Vision, Web/Backend, and Build/Cloud.',
    hasTopBus: true,
    hasBottomBus: true,
    body: pillarsSvg,
  });
}
