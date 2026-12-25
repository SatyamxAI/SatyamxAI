import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderSocialCards(data) {
  const tones = ['amber', 'accent-2', 'accent', 'violet'];
  const durations = [10, 11, 12, 11];

  return data.social.map((s, idx) => {
    const tone = tones[idx] || 'accent';
    const iconPath = ICONS[s.id] || ICONS.portfolio;
    const file = `social-${s.id}.svg`;

    // Clean tactile keycap: NO URL/handle text inside — only icon + platform label + redirect arrow
    const body = `
      <rect x="16" y="34" width="32" height="32" rx="6" class="surface-2"/>
      <g transform="translate(24, 42)" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
      <text x="58" y="54" font-size="11.5" class="w7 t1">${esc(s.label)}</text>

      <rect x="165" y="39" width="22" height="22" rx="4" class="surface-2"/>
      <g transform="translate(168, 42)" style="color:var(--${tone});fill:var(--${tone})">${ICONS.arrowUpRight}</g>
    `;

    const svg = renderBlueprintShell({
      id: `soc-${s.id}`,
      width: 201,
      height: 78,
      durationSec: durations[idx],
      bevel: 10,
      tag: `07.${idx + 1}`,
      meta: '',
      title: `${s.label} — Satyanarayan Nayak`,
      desc: `Redirect to ${s.label}: ${s.url}`,
      hasTopBus: true,
      hasBottomBus: true,
      accentColor: `var(--${tone})`,
      body,
    });

    return { file, social: s, svg };
  });
}
