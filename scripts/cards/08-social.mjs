import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderSocialCards(data) {
  const tones = ['accent', 'accent-2', 'amber', 'violet'];
  const durations = [10, 11, 12, 11];

  return data.social.map((s, idx) => {
    const tone = tones[idx] || 'accent';
    const iconPath = ICONS[s.id] || ICONS.portfolio;
    const file = `social-${s.id}.svg`;

    const body = `
      <g transform="translate(18, 34)" style="color:var(--${tone});fill:var(--${tone})">${iconPath}</g>
      <text x="41" y="45" font-size="9.5" class="w7 t3" letter-spacing="0.5">${esc(s.label)}</text>
      <text x="18" y="66" font-size="11" class="w7 t1">${esc(s.value)}</text>

      <!-- Tactile Keycap Redirect Arrow -->
      <rect x="166" y="46" width="22" height="22" rx="4" class="surface-2"/>
      <g transform="translate(169, 49)" style="color:var(--${tone});fill:var(--${tone})">${ICONS.arrowUpRight}</g>
    `;

    const svg = renderBlueprintShell({
      id: `soc-${s.id}`,
      width: 201,
      height: 80,
      durationSec: durations[idx],
      bevel: 10,
      tag: `07.${idx + 1}`,
      meta: '',
      title: `${s.label} — ${s.value}`,
      desc: `Redirect to SatyamxAI ${s.label}: ${s.url}`,
      hasTopBus: true,
      hasBottomBus: true,
      accentColor: `var(--${tone})`,
      body,
    });

    return { file, social: s, svg };
  });
}
