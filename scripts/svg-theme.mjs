export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function fmtBytesKB(bytes) {
  if (bytes >= 1000 * 1000) return `${(bytes / (1000 * 1000)).toFixed(2)} MB`;
  if (bytes >= 1000) return `${Math.round(bytes / 1000)} KB`;
  return `${bytes} B`;
}

export function resolveLangColor(name, rawColor) {
  if (name === 'JavaScript') return 'var(--lang-js)';
  if (name === 'CSS') return 'var(--lang-css)';
  return rawColor || 'var(--text-3)';
}

export const ICONS = {
  huggingface: `<path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" d="M8 14a5.8 5.8 0 1 0 0-11.6A5.8 5.8 0 0 0 8 14Z"/><circle cx="6" cy="7.2" r="0.85"/><circle cx="10" cy="7.2" r="0.85"/><path fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" d="M5.7 9.8c.6.8 1.4 1.2 2.3 1.2s1.7-.4 2.3-1.2"/><path fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" d="M2.2 10.6c-.8-.3-1.1-1-.7-1.6.4-.5 1.1-.4 1.6.1M13.8 10.6c.8-.3 1.1-1 .7-1.6-.4-.5-1.1-.4-1.6.1"/>`,
  linkedin: `<path d="M2.5 2A1.5 1.5 0 1 0 2.5 5a1.5 1.5 0 0 0 0-3ZM1.3 6.2h2.4V14H1.3V6.2Zm4.1 0h2.3v1.07h.03c.32-.6 1.1-1.24 2.27-1.24 2.43 0 2.88 1.6 2.88 3.68V14h-2.4v-3.8c0-.91-.02-2.07-1.26-2.07-1.27 0-1.46.99-1.46 2V14H5.4V6.2Z"/>`,
  portfolio: `<path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" d="M8 14.2A6.2 6.2 0 1 0 8 1.8a6.2 6.2 0 0 0 0 12.4ZM2.1 8h11.8M8 1.8c1.7 1.7 2.5 3.9 2.5 6.2S9.7 12.5 8 14.2M8 1.8C6.3 3.5 5.5 5.7 5.5 8s.8 4.5 2.5 6.2"/>`,
  instagram: `<path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" d="M4.8 2h6.4A2.8 2.8 0 0 1 14 4.8v6.4a2.8 2.8 0 0 1-2.8 2.8H4.8A2.8 2.8 0 0 1 2 11.2V4.8A2.8 2.8 0 0 1 4.8 2Zm3.2 8.7a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4Z"/><circle cx="11.4" cy="4.6" r="0.75"/>`,
  star: `<path d="M8 1.6l1.95 3.95 4.36.63-3.15 3.08.74 4.34L8 11.55 4.1 13.6l.74-4.34L1.69 6.18l4.36-.63L8 1.6Z"/>`,
  commit: `<circle cx="8" cy="8" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path stroke="currentColor" stroke-width="1.5" stroke-linecap="round" d="M1.5 8h3.9m5.2 0h3.9"/>`,
  arrowUpRight: `<path fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" d="M4.5 11.5L11.5 4.5M5.8 4.5h5.7v5.7"/>`,
};

export function renderMinimalStyles(width, durationSec) {
  const sweepEnd = width + 240;
  return `
    /* __FONT_FACES__ */

    :root {
      --bg: #0A0C10;
      --surface: #11141B;
      --surface-2: #171B24;
      --border: #212733;
      --border-hi: #30394A;
      --text: #F8FAFC;
      --text-2: #9CA3AF;
      --text-3: #6B7280;
      --accent: #10B981;
      --accent-soft: rgba(16, 185, 129, 0.12);
      --accent-2: #38BDF8;
      --accent-2-soft: rgba(56, 189, 248, 0.12);
      --amber: #F59E0B;
      --violet: #A78BFA;
      --lang-js: #F1E05A;
      --lang-css: #8B5CF6;
      --edge-hi: rgba(255, 255, 255, 0.09);
      --glow-a: rgba(16, 185, 129, 0.10);
      --glow-b: rgba(56, 189, 248, 0.06);
      --sweep-edge: rgba(255, 255, 255, 0);
      --sweep-mid: rgba(255, 255, 255, 0.045);
      --sweep-core: rgba(16, 185, 129, 0.09);
      --dur: ${durationSec}s;
    }

    @media (prefers-color-scheme: light) {
      :root {
        --bg: #FFFFFF;
        --surface: #F9FAFB;
        --surface-2: #F3F4F6;
        --border: #E5E7EB;
        --border-hi: #CBD5E1;
        --text: #09090B;
        --text-2: #52525B;
        --text-3: #71717A;
        --accent: #059669;
        --accent-soft: rgba(5, 150, 105, 0.09);
        --accent-2: #0284C7;
        --accent-2-soft: rgba(2, 132, 199, 0.09);
        --amber: #D97706;
        --violet: #7C3AED;
        --lang-js: #CA8A04;
        --lang-css: #6D28D9;
        --edge-hi: rgba(255, 255, 255, 0.9);
        --glow-a: rgba(5, 150, 105, 0.08);
        --glow-b: rgba(2, 132, 199, 0.05);
        --sweep-edge: rgba(2, 132, 199, 0);
        --sweep-mid: rgba(2, 132, 199, 0.05);
        --sweep-core: rgba(5, 150, 105, 0.08);
      }
    }

    svg {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      text-rendering: geometricPrecision;
      shape-rendering: geometricPrecision;
    }

    .w4 { font-weight: 400; }
    .w5 { font-weight: 500; }
    .w7 { font-weight: 700; }

    .bg { fill: var(--bg); }
    .surface { fill: var(--surface); }
    .surface-2 { fill: var(--surface-2); }
    .frame { fill: none; stroke: var(--border); stroke-width: 1; }
    .divider { stroke: var(--border); stroke-width: 1; }

    .t1 { fill: var(--text); }
    .t2 { fill: var(--text-2); }
    .t3 { fill: var(--text-3); }
    .acc { fill: var(--accent); }
    .acc2 { fill: var(--accent-2); }
    .amb { fill: var(--amber); }
    .vio { fill: var(--violet); }

    .c-acc { color: var(--accent); fill: var(--accent); }
    .c-acc2 { color: var(--accent-2); fill: var(--accent-2); }
    .c-t2 { color: var(--text-2); fill: var(--text-2); }
    .c-t3 { color: var(--text-3); fill: var(--text-3); }
    .c-amb { color: var(--amber); fill: var(--amber); }

    .pill-acc { fill: var(--accent-soft); }
    .pill-acc2 { fill: var(--accent-2-soft); }

    .g-sw-e { stop-color: var(--sweep-edge); }
    .g-sw-m { stop-color: var(--sweep-mid); }
    .g-sw-c { stop-color: var(--sweep-core); }
    .g-glow-a { stop-color: var(--glow-a); }
    .g-glow-b { stop-color: var(--glow-b); }

    @keyframes sqWave {
      0%, 100% { opacity: 1; transform: scale(1); }
      4% { opacity: 0.16; transform: scale(0.72); }
      12%, 92% { opacity: 1; transform: scale(1); }
    }

    @keyframes pxReveal {
      0%, 100% { opacity: 1; transform: scaleX(1); }
      3% { opacity: 0.35; transform: scaleX(0.06); }
      14%, 93% { opacity: 1; transform: scaleX(1); }
    }

    @keyframes lightSweep {
      0%, 24% { opacity: 0; transform: translateX(-240px) skewX(-20deg); }
      30% { opacity: 1; }
      48% { opacity: 1; transform: translateX(${sweepEnd}px) skewX(-20deg); }
      52%, 100% { opacity: 0; transform: translateX(${sweepEnd}px) skewX(-20deg); }
    }

    @keyframes livePulse {
      0%, 100% { opacity: 0.9; transform: scale(1); }
      50% { opacity: 0.22; transform: scale(1.65); }
    }

    @keyframes cursorBlink {
      0%, 48%, 100% { opacity: 1; }
      50%, 96% { opacity: 0.1; }
    }

    @keyframes flowSignal {
      0%, 100% { stroke-dashoffset: 0; opacity: 0.9; }
      6% { stroke-dashoffset: 36; opacity: 0.35; }
      18%, 92% { stroke-dashoffset: 0; opacity: 0.9; }
    }

    .sq {
      transform-box: fill-box;
      transform-origin: center;
      animation: sqWave var(--dur) cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }

    .px-rev {
      transform-box: fill-box;
      transform-origin: left center;
      animation: pxReveal var(--dur) cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }

    .sweep {
      animation: lightSweep var(--dur) ease-in-out infinite;
    }

    .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: livePulse 3s ease-in-out infinite;
    }

    .cursor {
      animation: cursorBlink 1.25s steps(1, end) infinite;
    }

    .flow {
      stroke-dasharray: 36;
      animation: flowSignal var(--dur) ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
      }
      .sweep { display: none !important; }
    }
  `;
}

/**
 * Clean Minimal Bento Surface — smooth 14px corners, subtle ambient corner glow,
 * hairline border, top specular edge highlight, zero generic header bars or bus pins.
 */
export function renderBentoCard({
  id,
  width,
  height,
  durationSec,
  radius = 14,
  title,
  desc,
  glowCorner = 'tr',
  styleExtra = '',
  body,
}) {
  const gx = glowCorner === 'tl' ? '15%' : glowCorner === 'bl' ? '20%' : '85%';
  const gy = glowCorner === 'bl' ? '85%' : '15%';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title ${id}-desc">
  <title id="${id}-title">${esc(title)}</title>
  <desc id="${id}-desc">${esc(desc)}</desc>
  <defs>
    <clipPath id="${id}-clip">
      <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="${radius}"/>
    </clipPath>
    <radialGradient id="${id}-glow" cx="${gx}" cy="${gy}" r="58%">
      <stop offset="0%" class="g-glow-a"/>
      <stop offset="55%" class="g-glow-b"/>
      <stop offset="100%" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" class="g-sw-e"/>
      <stop offset="45%" class="g-sw-m"/>
      <stop offset="55%" class="g-sw-c"/>
      <stop offset="100%" class="g-sw-e"/>
    </linearGradient>
  </defs>
  <style>
    ${renderMinimalStyles(width, durationSec)}
    ${styleExtra}
  </style>

  <g clip-path="url(#${id}-clip)">
    <rect width="${width}" height="${height}" class="bg"/>
    <rect width="${width}" height="${height}" fill="url(#${id}-glow)"/>
    <line x1="${radius}" y1="1" x2="${width - radius}" y2="1" stroke="var(--edge-hi)" stroke-width="1"/>

    ${body}

    <rect class="sweep" x="0" y="-20" width="160" height="${height + 40}" fill="url(#${id}-sweep-grad)"/>
  </g>

  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="${radius}" class="frame"/>
</svg>`;
}
