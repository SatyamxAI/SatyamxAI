import { esc, renderBlueprintShell } from '../svg-theme.mjs';

export function renderExperienceCard(data) {
  const exp = data.experience || [];
  const colW = 252;
  const gap = 18;
  const startX = 24;

  const colsSvg = exp
    .map((item, idx) => {
      const x = startX + idx * (colW + gap);
      const delay = (idx * 0.2).toFixed(2);
      const sep =
        idx < exp.length - 1
          ? `<line x1="${x + colW + 9}" y1="46" x2="${x + colW + 9}" y2="152" class="divider"/>`
          : '';
      return `
        <g>
          <rect class="sq" x="${x}" y="47" width="8" height="8" rx="2" fill="var(--${item.tone})" style="animation-delay:${delay}s"/>
          <text x="${x + 15}" y="54.5" font-size="9" class="w7" fill="var(--${item.tone})">${esc(item.period)}</text>

          <text x="${x}" y="78" font-size="14" class="w7 t1">${esc(item.org)}</text>
          <text x="${x}" y="97" font-size="10.5" class="w5 acc2">${esc(item.role)}</text>

          <rect x="${x}" y="114" width="${colW}" height="19" rx="4" class="surface-2"/>
          <text x="${x + 8}" y="126.5" font-size="9" class="w5 t1">${esc(item.stack)}</text>
          <text x="${x}" y="149" font-size="9.2" class="w4 t2">${esc(item.impact)}</text>
          ${sep}
        </g>`;
    })
    .join('');

  const body = `
    ${colsSvg}

    <line x1="24" y1="168" x2="816" y2="168" class="divider"/>
    <text x="24" y="187" font-size="9.5" class="w7 acc">EDU</text>
    <text x="52" y="187" font-size="9.5" class="w5 t1">B.Tech CSE '27 · Diploma 73%</text>
    <text x="234" y="187" font-size="9.5" class="w4 t3">|</text>
    <text x="248" y="187" font-size="9.5" class="w7 acc2">CERTS</text>
    <text x="288" y="187" font-size="9.5" class="w4 t2">IBM AI &amp; Cloud · AICTE Edunet · CSS Hackathon Rank 73</text>
  `;

  return renderBlueprintShell({
    id: 'experience',
    width: 840,
    height: 204,
    durationSec: 13,
    tag: '02 // EXPERIENCE & CREDENTIALS',
    meta: '3 INTERNSHIPS · LINKEDIN',
    hasArrow: true,
    title: 'Work Experience & Credentials — Satyanarayan Nayak',
    desc: 'Internships at Infosys (AI Intern), Rashtriya Ispat Nigam (Full-Stack Intern), and Uptoskills (AI/ML Intern and Team Captain).',
    hasTopBus: true,
    hasBottomBus: true,
    accentColor: 'var(--accent-2)',
    body,
  });
}
