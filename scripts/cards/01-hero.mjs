import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderHeroCard(data) {
  const { user, stats } = data;
  const latest = stats.latestRepo || {};

  // Sequenced terminal LED status squares
  const ledSquares = [0, 1, 2, 3].map((i) => {
    const fill = i === 3 ? 'var(--accent)' : i === 2 ? 'var(--accent-2)' : 'var(--border-hi)';
    return `<rect class="sq" x="${766 + i * 9}" y="167" width="6" height="6" rx="1.2" fill="${fill}" style="animation-delay:${(0.8 + i * 0.1).toFixed(2)}s"/>`;
  });

  const body = `
    <!-- Live Status & Degree Pill -->
    <g transform="translate(24, 38)">
      <circle cx="6" cy="10" r="4.5" fill="var(--accent)" class="pulse-ring"/>
      <circle cx="6" cy="10" r="3" fill="var(--accent)"/>
      <text x="18" y="14" font-size="10.5" class="w7 acc">@${esc(user.login)}</text>
      <text x="98" y="14" font-size="10.5" class="w4 t3">·</text>
      <text x="110" y="14" font-size="10" class="w5 t2">${esc(user.education)}  ·  ${esc(user.location)}</text>
    </g>

    <!-- Primary Display Identity -->
    <text x="24" y="88" font-size="28" class="w7 t1" letter-spacing="-0.5">SATYANARAYAN NAYAK</text>
    <text x="24" y="111" font-size="12" class="w5 acc2">${esc(user.role)}</text>

    <!-- Concise Resume Summary -->
    <text x="24" y="136" font-size="10.4" class="w4 t2">Shipping Python AI/ML (LLMs, OCR, CV), Node.js/MySQL APIs &amp; Linux systems.</text>

    <!-- Inline Automated Telemetry Strip -->
    <line x1="24" y1="154" x2="532" y2="154" class="divider"/>
    <text x="24" y="174" font-size="10.5" class="w7 t1">${stats.totalRepos} <tspan class="w4 t3">REPOS</tspan></text>
    <text x="104" y="174" font-size="10.5" class="w4 t3">/</text>
    <text x="120" y="174" font-size="10.5" class="w7 acc">${stats.originalCommits} <tspan class="w4 t3">COMMITS</tspan></text>
    <text x="214" y="174" font-size="10.5" class="w4 t3">/</text>
    <text x="230" y="174" font-size="10.5" class="w7 amb">${stats.totalStars} <tspan class="w4 t3">STARS</tspan></text>
    <text x="304" y="174" font-size="10.5" class="w4 t3">/</text>
    <text x="320" y="174" font-size="10.5" class="w5 acc2">satya.runs-on.dev</text>

    <g class="c-acc" transform="translate(24, 182) scale(0.75)">${ICONS.commit}</g>
    <text x="42" y="191" font-size="9.5" class="w5 t3">LATEST PUSH: <tspan class="w7 t2">${esc(latest.name)}</tspan> (${esc(latest.pushedAt)}) · auto-synced</text>

    <!-- Right Animated Mini Terminal Window (replaces S matrix) -->
    <rect x="550" y="38" width="266" height="150" rx="7" class="surface"/>
    <line x1="550" y1="59" x2="816" y2="59" class="divider"/>
    <circle cx="564" cy="48.5" r="2.6" fill="var(--amber)" opacity="0.85"/>
    <circle cx="574" cy="48.5" r="2.6" fill="var(--accent-2)" opacity="0.85"/>
    <circle cx="584" cy="48.5" r="2.6" fill="var(--accent)" opacity="0.85"/>
    <text x="804" y="51.5" font-size="8.5" class="w5 t3" text-anchor="end">satyamxai@dev:~/ai</text>

    <!-- Animated Terminal Lines -->
    <g class="term-line" style="animation-delay:0.1s">
      <text x="562" y="77" font-size="9.5" class="w7 acc">$</text>
      <text x="573" y="77" font-size="9.5" class="w5 acc2">cat profile.env</text>
    </g>

    <g class="term-line" style="animation-delay:0.3s">
      <text x="562" y="96" font-size="9" class="w5 t3">LANG</text>
      <text x="602" y="96" font-size="9.5" class="w7 t1">Python · C · JS · SQL</text>
    </g>

    <g class="term-line" style="animation-delay:0.5s">
      <text x="562" y="114" font-size="9" class="w5 t3">AI</text>
      <text x="602" y="114" font-size="9.5" class="w7 acc">LLMs · YOLOv8 · OCR</text>
    </g>

    <g class="term-line" style="animation-delay:0.7s">
      <text x="562" y="132" font-size="9" class="w5 t3">OPS</text>
      <text x="602" y="132" font-size="9.5" class="w7 acc2">Node · MySQL · Linux</text>
    </g>

    <g class="term-line" style="animation-delay:0.9s">
      <text x="562" y="152" font-size="9.5" class="w7 acc">$</text>
      <text x="573" y="152" font-size="9.5" class="w5 t2">status</text>
      <text x="615" y="152" font-size="9.5" class="w7 acc">READY</text>
      <rect class="cursor" x="652" y="142.5" width="6" height="11" rx="1.2" fill="var(--accent)"/>
    </g>

    <line x1="562" y1="160" x2="804" y2="160" class="divider"/>
    <text x="562" y="174" font-size="8.5" class="w5 t3">satya.runs-on.dev</text>
    ${ledSquares.join('\n    ')}
  `;

  return renderBlueprintShell({
    id: 'hero',
    width: 840,
    height: 204,
    durationSec: 12,
    tag: '01 // IDENTITY',
    meta: 'AUTO-SYNCED VIA GITHUB ACTIONS',
    hasArrow: true,
    title: `${user.name} (@${user.login}) — Software Developer & AI/ML`,
    desc: 'Chamfered blueprint identity card with animated terminal console for Satyanarayan Nayak (@SatyamxAI).',
    hasTopBus: false,
    hasBottomBus: true,
    body,
  });
}
