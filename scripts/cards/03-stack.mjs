import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderStackCard(data) {
  const { stack } = data;
  const tones = ['accent', 'accent-2', 'amber', 'violet'];

  const rowsSvg = stack
    .map((pillar, idx) => {
      const y = 42 + idx * 48;
      const tone = tones[idx] || 'accent';
      const iconPath = ICONS[pillar.id] || ICONS.tooling;

      const meter = [];
      for (let s = 0; s < 5; s++) {
        const filled = s < pillar.level;
        meter.push(
          `<rect class="sq" x="${200 + s * 8}" y="${y + 15}" width="5.5" height="5.5" rx="1" fill="${filled ? `var(--${tone})` : 'var(--surface-2)'}" style="animation-delay:${(idx * 0.18 + s * 0.07).toFixed(2)}s"/>`
        );
      }

      let px = 252;
      const maxX = 816;
      const pills = [];
      for (let p = 0; p < pillar.items.length; p++) {
        const item = pillar.items[p];
        const pw = Math.round(item.length * 5.75 + 14);
        if (px + pw > maxX) break;
        pills.push(`
          <g transform="translate(${px}, ${y + 8})">
            <rect width="${pw}" height="21" rx="4" class="surface-2"/>
            <text x="7" y="14" font-size="9.5" class="w5 t1">${esc(item)}</text>
          </g>`);
        px += pw + 6;
      }

      const divider =
        idx < stack.length - 1
          ? `<line x1="22" y1="${y + 41}" x2="818" y2="${y + 41}" class="divider"/>`
          : '';

      return `
        <g>
          <g transform="translate(22, ${y + 10})" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
          <text x="45" y="${y + 18}" font-size="10.5" class="w7 t1" letter-spacing="0.4">${esc(pillar.label)}</text>
          <text x="45" y="${y + 31}" font-size="9" class="w4 t3">${esc(pillar.evidence)}</text>
          ${meter.join('\n          ')}
          <line x1="244" y1="${y + 6}" x2="244" y2="${y + 33}" class="divider"/>
          ${pills.join('')}
          ${divider}
        </g>`;
    })
    .join('');

  return renderBlueprintShell({
    id: 'stack',
    width: 840,
    height: 238,
    durationSec: 12,
    tag: '03 // TECHNICAL STACK',
    meta: 'RESUME + AUTO REPO MANIFEST SCAN',
    hasArrow: true,
    title: 'Technical Stack — Python, AI/ML, Web/Backend & IT Systems',
    desc: 'Verified technical skills across AI/ML and Vision, Web and Backend, Databases and Cloud, and IT/Core Tools.',
    hasTopBus: true,
    hasBottomBus: true,
    body: rowsSvg,
  });
}
