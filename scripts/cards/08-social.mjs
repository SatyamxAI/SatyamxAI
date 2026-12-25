import { esc, ICONS, renderCardShell } from '../svg-theme.mjs';

export function renderSocialCard(data) {
  const widths = [126, 134, 182, 130, 176];
  const tones = ['accent', 'accent-2', 'amber', 'violet', 'accent'];
  const gap = 12;
  let curX = 22;

  const tilesSvg = data.social
    .map((s, idx) => {
      const w = widths[idx] || 150;
      const x = curX;
      curX += w + gap;
      const tone = tones[idx] || 'accent';
      const iconPath = ICONS[s.id] || ICONS.portfolio;
      return `
        <g>
          <rect x="${x}" y="52" width="${w}" height="64" rx="8" class="surface tile-focus" style="animation-delay:${(idx * 2.0).toFixed(1)}s"/>
          <g transform="translate(${x + 12}, 63)" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
          <text x="${x + 34}" y="74.5" font-size="9.5" class="w7 t3" letter-spacing="0.5">${esc(s.label)}</text>
          <rect class="sq" x="${x + w - 16}" y="66" width="5" height="5" rx="1" fill="var(--${tone})" style="animation-delay:${(idx * 0.18).toFixed(2)}s"/>
          <text x="${x + 12}" y="100" font-size="10.5" class="w5 t1">${esc(s.value)}</text>
        </g>`;
    })
    .join('');

  return renderCardShell({
    id: 'social',
    width: 840,
    height: 134,
    durationSec: 11,
    moduleTag: '08 / SOCIAL & CONTACT ENDPOINTS',
    metaTag: 'HIREABLE: TRUE · OPEN TO COLLABORATE',
    title: 'Social Links — SatyamxAI',
    desc: 'Verified contact and profile links for SatyamxAI: GitHub, LinkedIn, Portfolio, Instagram, and Email.',
    hasTopBus: true,
    hasBottomBus: true,
    body: tilesSvg,
  });
}
