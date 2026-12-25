import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderStackCard(data) {
  const { stack } = data;
  const tones = ['accent', 'accent-2', 'amber', 'violet'];

  const rowsSvg = stack
    .map((pillar, idx) => {
      const y = 44 + idx * 49;
      const tone = tones[idx] || 'accent';
      const iconPath = ICONS[pillar.id] || ICONS.tooling;

      // 5-square sequenced level meter
      const meter = [];
      for (let s = 0; s < 5; s++) {
        const filled = s < pillar.level;
        meter.push(
          `<rect class="sq" x="${198 + s * 8}" y="${y + 16}" width="5.5" height="5.5" rx="1" fill="${filled ? `var(--${tone})` : 'var(--surface-2)'}" style="animation-delay:${(idx * 0.18 + s * 0.07).toFixed(2)}s"/>`
        );
      }

      // Single-row clean token pills on right (x=250..816)
      let px = 250;
      const maxX = 816;
      const pills = [];
      for (let p = 0; p < pillar.items.length; p++) {
        const item = pillar.items[p];
        const pw = Math.round(item.length * 5.75 + 14);
        if (px + pw > maxX) break;
        pills.push(`
          <g transform="translate(${px}, ${y + 9})">
            <rect width="${pw}" height="21" rx="4" class="surface-2"/>
            <text x="7" y="14" font-size="9.5" class="w5 t1">${esc(item)}</text>
          </g>`);
        px += pw + 6;
      }

      const divider =
        idx < stack.length - 1
          ? `<line x1="22" y1="${y + 42}" x2="818" y2="${y + 42}" class="divider"/>`
          : '';

      return `
        <g>
          <g transform="translate(22, ${y + 11})" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
          <text x="45" y="${y + 19}" font-size="10.5" class="w7 t1" letter-spacing="0.4">${esc(pillar.label)}</text>
          <text x="45" y="${y + 32}" font-size="9" class="w4 t3">${esc(pillar.evidence)}</text>
          ${meter.join('\n          ')}
          <line x1="242" y1="${y + 6}" x2="242" y2="${y + 34}" class="divider"/>
          ${pills.join('')}
          ${divider}
        </g>`;
    })
    .join('');

  return renderBlueprintShell({
    id: 'stack',
    width: 840,
    height: 244,
    durationSec: 12,
    tag: '03 // TECHNOLOGY STACK (MANIFEST PINOUT)',
    meta: 'EXTRACTED FROM GRADLE · PIP · NPM · PUBSPEC',
    title: 'Technology Stack — Based on Repository Analysis',
    desc: 'Hardware pinout-style specification of verified technologies extracted from SatyamxAI repository manifests.',
    hasTopBus: true,
    hasBottomBus: true,
    body: rowsSvg,
  });
}
