import { esc, ICONS, renderBentoCard, resolveLangColor } from '../svg-theme.mjs';

function wrapLines(text, maxChars = 54, maxLines = 2) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`;
    } else {
      lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    const consumed = lines.join(' ').split(/\s+/).filter(Boolean).length;
    const rest = words.slice(consumed).join(' ');
    lines.push(rest.length > maxChars ? `${rest.slice(0, maxChars - 1)}…` : rest);
  }
  return lines;
}

export function renderProjectCards(data) {
  const projects = data.featuredProjects.slice(0, 4);
  const tones = ['accent', 'accent-2', 'amber', 'violet'];
  const durations = [11, 12, 13, 12];

  return projects.map((p, idx) => {
    const tone = tones[idx] || 'accent';
    const langFill = resolveLangColor(p.language, p.languageColor);
    const lines = wrapLines(p.tagline, 54, 2);
    const file = `project-0${idx + 1}.svg`;
    const starLabel = p.stars === 1 ? '1 star' : `${p.stars} stars`;

    // 3 minimal sequenced indicator squares
    const sqs = [0, 1, 2].map(
      (s) =>
        `<rect class="sq" x="${338 + s * 8}" y="22" width="5" height="5" rx="1.2" fill="${s === 2 ? `var(--${tone})` : 'var(--border-hi)'}" style="animation-delay:${(idx * 0.2 + s * 0.08).toFixed(2)}s"/>`
    );

    const body = `
      <!-- Subtle Category + Redirect Arrow -->
      <text x="24" y="29" font-size="9" class="w7" fill="var(--${tone})" letter-spacing="0.8">${esc(p.category)}</text>
      ${sqs.join('\n      ')}
      <g transform="translate(374, 17.5) scale(0.9)" style="color:var(--${tone});fill:var(--${tone})">${ICONS.arrowUpRight}</g>

      <!-- Title & Tagline -->
      <text x="24" y="56" font-size="16" class="w7 t1">${esc(p.shortTitle)}</text>
      <text x="24" y="76" font-size="10.5" class="w4 t2">${esc(lines[0] || '')}</text>
      <text x="24" y="92" font-size="10.5" class="w4 t2">${esc(lines[1] || '')}</text>

      <!-- Minimal Stack Line -->
      <text x="24" y="116" font-size="9.5" class="w5 acc2">${esc(p.architecture)}</text>

      <!-- Clean Footer -->
      <line x1="24" y1="130" x2="390" y2="130" class="divider"/>
      <g class="c-amb" transform="translate(24, 140) scale(0.72)">${ICONS.star}</g>
      <text x="39" y="148.5" font-size="9.5" class="w5 t2">${esc(starLabel)} · ${p.commits} commits · ${esc(p.pushedAt.slice(0, 7))}</text>
      <circle cx="${390 - Math.round(p.language.length * 5.8) - 8}" cy="145" r="3.6" fill="${langFill}"/>
      <text x="390" y="148.5" font-size="9.5" class="w7 t1" text-anchor="end">${esc(p.language)}</text>
    `;

    const svg = renderBentoCard({
      id: `prj0${idx + 1}`,
      width: 414,
      height: 166,
      durationSec: durations[idx],
      glowCorner: idx % 2 === 0 ? 'tr' : 'tl',
      title: `${p.shortTitle} — GitHub Repository`,
      desc: `${p.tagline} Click to open ${p.url}.`,
      body,
    });

    return { file, project: p, svg };
  });
}
