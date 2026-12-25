import { esc, ICONS, renderBentoCard } from '../svg-theme.mjs';

export function renderSocialCards(data) {
  const tones = ['amber', 'accent-2', 'accent', 'violet'];
  const durations = [10, 11, 12, 11];

  return data.social.map((s, idx) => {
    const tone = tones[idx] || 'accent';
    const iconPath = ICONS[s.id] || ICONS.portfolio;
    const file = `social-${s.id}.svg`;

    const body = `
      <rect x="14" y="14" width="34" height="34" rx="9" class="surface-2"/>
      <g transform="translate(23, 23)" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
      <text x="58" y="35" font-size="11.5" class="w7 t1">${esc(s.label)}</text>
      <rect class="sq" x="158" y="28" width="5" height="5" rx="1.2" fill="var(--${tone})" style="animation-delay:${(idx * 0.16).toFixed(2)}s"/>
      <g transform="translate(172, 23) scale(0.9)" style="color:var(--text-3);fill:var(--text-3)">${ICONS.arrowUpRight}</g>
    `;

    const svg = renderBentoCard({
      id: `soc-${s.id}`,
      width: 201,
      height: 62,
      durationSec: durations[idx],
      radius: 12,
      glowCorner: 'tr',
      title: `${s.label} — Satyanarayan Nayak`,
      desc: `Redirect to ${s.label}: ${s.url}`,
      body,
    });

    return { file, social: s, svg };
  });
}
