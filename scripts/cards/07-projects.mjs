import { esc, ICONS, renderCardShell, resolveLangColor } from '../svg-theme.mjs';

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
    const remainingWords = words.slice(lines.join(' ').split(/\s+/).filter(Boolean).length);
    const rest = remainingWords.join(' ');
    lines.push(rest.length > maxChars ? `${rest.slice(0, maxChars - 1)}…` : rest);
  }
  return lines;
}

export function renderProjectsCard(data) {
  const projects = data.featuredProjects.slice(0, 4);
  const cardW = 390;
  const cardH = 148;
  const gap = 16;

  const cardsSvg = projects
    .map((p, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 22 + col * (cardW + gap);
      const y = 54 + row * (cardH + 14);
      const numStr = `0${idx + 1}`;
      const langFill = resolveLangColor(p.language, p.languageColor);
      const lines = wrapLines(p.tagline, 54, 2);
      const delay = (idx * 0.25).toFixed(2);
      const catW = Math.round(p.category.length * 5.6 + 14);

      return `
        <g>
          <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="8" class="surface tile-focus" style="animation-delay:${(idx * 2.8).toFixed(1)}s"/>

          <!-- Top Header Row -->
          <rect class="sq" x="${x + 14}" y="${y + 13}" width="18" height="18" rx="4" fill="var(--surface-2)" stroke="var(--accent)" stroke-opacity="0.5" style="animation-delay:${delay}s"/>
          <text x="${x + 23}" y="${y + 25.5}" font-size="9.5" class="w7 acc" text-anchor="middle">${numStr}</text>

          <rect x="${x + 39}" y="${y + 13}" width="${catW}" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="${x + 46}" y="${y + 25}" font-size="8.5" class="w7 t2">${esc(p.category)}</text>

          <!-- Language Pill -->
          <circle cx="${x + cardW - 14 - Math.round(p.language.length * 5.7) - 8}" cy="${y + 22}" r="4" fill="${langFill}"/>
          <text x="${x + cardW - 14}" y="${y + 25.5}" font-size="9.5" class="w5 t2" text-anchor="end">${esc(p.language)}</text>

          <!-- Project Title & Tagline -->
          <text x="${x + 14}" y="${y + 52}" font-size="14" class="w7 t1">${esc(p.shortTitle)}</text>
          <text x="${x + 14}" y="${y + 72}" font-size="10.5" class="w4 t2">${esc(lines[0] || '')}</text>
          <text x="${x + 14}" y="${y + 88}" font-size="10.5" class="w4 t2">${esc(lines[1] || '')}</text>

          <!-- Architecture Line -->
          <rect x="${x + 14}" y="${y + 98}" width="${cardW - 28}" height="20" rx="4" fill="var(--surface-2)"/>
          <text x="${x + 22}" y="${y + 111.5}" font-size="9.5" class="w5 acc2">${esc(p.architecture.length > 54 ? p.architecture.slice(0, 53) + '…' : p.architecture)}</text>

          <!-- Footer Row -->
          <g class="c-amb" transform="translate(${x + 14}, ${y + 125.5}) scale(0.72)">${ICONS.star}</g>
          <text x="${x + 29}" y="${y + 134}" font-size="9.5" class="w5 t2">${p.stars === 1 ? '1 star' : `${p.stars} stars`} · ${p.commits} commits · ${esc(p.pushedAt.slice(0, 7))}</text>

          <text x="${x + cardW - 14}" y="${y + 134}" font-size="9.5" class="w7 acc" text-anchor="end">${esc(p.metric)}</text>
        </g>`;
    })
    .join('');

  return renderCardShell({
    id: 'projects',
    width: 840,
    height: 380,
    durationSec: 13,
    moduleTag: '07 / FEATURED PROJECTS',
    metaTag: `STRONGEST 4 SELECTED · ${data.stats.publicRepos} PUBLIC REPOS`,
    title: 'Featured Projects — SatyamxAI',
    desc: 'Strongest four engineering projects selected from SatyamxAI: Vanishly, Bus-Stop Crowd Monitor, VSP Material Inventory ERP, and CodeGen-AI.',
    hasTopBus: true,
    hasBottomBus: true,
    body: cardsSvg,
  });
}
