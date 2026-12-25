import { esc, ICONS, renderBentoCard } from '../svg-theme.mjs';

export function renderStackCard(data) {
  const { stack } = data;
  const tones = ['accent', 'accent-2', 'amber', 'violet'];

  const quadrantsSvg = stack
    .map((pillar, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = col === 0 ? 32 : 444;
      const y = row === 0 ? 52 : 134;
      const tone = tones[idx] || 'accent';

      // Wrap items cleanly across two lines capped at 52 chars per line so text never crosses center x=420
      const line1 = [];
      const line2 = [];
      let len1 = 0;
      let len2 = 0;
      for (const item of pillar.items) {
        const add1 = (line1.length ? 3 : 0) + item.length;
        if (len1 + add1 <= 52 && line2.length === 0) {
          line1.push(item);
          len1 += add1;
        } else {
          const add2 = (line2.length ? 3 : 0) + item.length;
          if (len2 + add2 <= 52) {
            line2.push(item);
            len2 += add2;
          }
        }
      }

      // 4-square sequential indicator
      const sqs = [0, 1, 2, 3].map((s) => {
        const active = s < Math.min(4, pillar.level - (idx >= 2 ? 0 : 1));
        return `<rect class="sq" x="${x + 332 + s * 9}" y="${y + 2}" width="6" height="6" rx="1.5" fill="${active ? `var(--${tone})` : 'var(--surface-2)'}" style="animation-delay:${(idx * 0.2 + s * 0.08).toFixed(2)}s"/>`;
      });

      return `
        <g>
          <text x="${x}" y="${y + 9}" font-size="11" class="w7" fill="var(--${tone})">${esc(pillar.label)}</text>
          ${sqs.join('\n          ')}
          <text x="${x}" y="${y + 30}" font-size="10.2" class="w5 t1">${esc(line1.join(' · '))}</text>
          <text x="${x}" y="${y + 47}" font-size="10.2" class="w4 t2">${esc(line2.join(' · '))}</text>
        </g>`;
    })
    .join('');

  const body = `
    <text x="32" y="30" font-size="9.5" class="w7 t3" letter-spacing="1.1">TECHNICAL STACK</text>
    <text x="786" y="30" font-size="9.5" class="w5 t3" text-anchor="end">Resume &amp; Repo Analysis</text>
    <g class="c-acc" transform="translate(794, 19.5) scale(0.85)">${ICONS.arrowUpRight}</g>
    <line x1="32" y1="39" x2="808" y2="39" class="divider"/>

    <!-- Crosshair Divider -->
    <line x1="420" y1="48" x2="420" y2="196" class="divider"/>
    <line x1="32" y1="122" x2="808" y2="122" class="divider"/>
    <rect class="sq" x="417" y="119" width="6" height="6" rx="1.5" fill="var(--accent)"/>

    ${quadrantsSvg}
  `;

  return renderBentoCard({
    id: 'stack',
    width: 840,
    height: 212,
    durationSec: 12,
    glowCorner: 'bl',
    title: 'Technical Stack — Satyanarayan Nayak',
    desc: 'Crosshair bento overview of Python, AI/ML, Computer Vision, Node.js, MySQL, Cloud, and Linux/IT skills.',
    body,
  });
}
