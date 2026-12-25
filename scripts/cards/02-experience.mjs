import { esc, ICONS, renderBentoCard } from '../svg-theme.mjs';

export function renderExperienceCard(data) {
  const exp = data.experience || [];
  const colW = 248;
  const gap = 16;
  const startX = 32;

  const colsSvg = exp
    .map((item, idx) => {
      const x = startX + idx * (colW + gap);
      const delay = (idx * 0.22).toFixed(2);
      const sep =
        idx < exp.length - 1
          ? `<line x1="${x + colW + 8}" y1="48" x2="${x + colW + 8}" y2="140" class="divider"/>`
          : '';
      return `
        <g>
          <rect class="sq" x="${x}" y="52" width="7" height="7" rx="2" fill="var(--${item.tone})" style="animation-delay:${delay}s"/>
          <text x="${x + 14}" y="58.5" font-size="9" class="w5 t3">${esc(item.period)}</text>
          <text x="${x}" y="80" font-size="14" class="w7 t1">${esc(item.org)}</text>
          <text x="${x}" y="97" font-size="10.5" class="w5 acc2">${esc(item.role)}</text>
          <text x="${x}" y="117" font-size="9.5" class="w5 t2">${esc(item.stack)}</text>
          <text x="${x}" y="133" font-size="9.2" class="w4 t3">${esc(item.impact)}</text>
          ${sep}
        </g>`;
    })
    .join('');

  const body = `
    <text x="32" y="30" font-size="9.5" class="w7 t3" letter-spacing="1.1">EXPERIENCE</text>
    <text x="786" y="30" font-size="9.5" class="w5 t3" text-anchor="end">LinkedIn</text>
    <g class="c-acc2" transform="translate(794, 19.5) scale(0.85)">${ICONS.arrowUpRight}</g>
    <line x1="32" y1="39" x2="808" y2="39" class="divider"/>

    ${colsSvg}

    <line x1="32" y1="150" x2="808" y2="150" class="divider"/>
    <text x="32" y="168" font-size="9.5" class="w5 t2">B.Tech CSE '27  ·  Diploma 73%  ·  IBM AI &amp; Cloud  ·  AICTE Edunet  ·  CSS Hackathon #73</text>
  `;

  return renderBentoCard({
    id: 'experience',
    width: 840,
    height: 184,
    durationSec: 13,
    glowCorner: 'tl',
    title: 'Experience & Credentials — Satyanarayan Nayak',
    desc: 'Internships at Infosys (AI Intern), Rashtriya Ispat Nigam (Full-Stack Intern), and Uptoskills (AI/ML Intern and Team Captain).',
    body,
  });
}
