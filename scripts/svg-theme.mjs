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
  ai: `<rect x="3.5" y="3.5" width="9" height="9" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.35"/><path stroke="currentColor" stroke-width="1.35" stroke-linecap="round" d="M6 1.5v2m4-2v2m-4 9v2m4-2v2M1.5 6h2m-2 4h2m9-4h2m-2 4h2"/>`,
  web: `<rect x="1.8" y="2.5" width="12.4" height="11" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.35"/><path stroke="currentColor" stroke-width="1.35" stroke-linecap="round" d="M1.8 5.6h12.4M6 8.3l-1.5 1.4L6 11.1m4-2.8l1.5 1.4-1.5 1.4"/>`,
  data: `<ellipse cx="8" cy="3.8" rx="5.2" ry="1.8" fill="none" stroke="currentColor" stroke-width="1.35"/><path fill="none" stroke="currentColor" stroke-width="1.35" d="M2.8 3.8v8.4c0 1 2.3 1.8 5.2 1.8s5.2-.8 5.2-1.8V3.8M2.8 8c0 1 2.3 1.8 5.2 1.8s5.2-.8 5.2-1.8"/>`,
  tooling: `<path fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" d="M8 1.8l5.2 3v6.4L8 14.2l-5.2-3V4.8L8 1.8Zm0 12.4V8m5.2-3.2L8 8 2.8 4.8"/>`,
  arrowUpRight: `<path fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" d="M4.5 11.5L11.5 4.5M5.8 4.5h5.7v5.7"/>`,
};

export function chamferPath(w, h, bevel = 14, r = 8) {
  const x0 = 0.75;
  const y0 = 0.75;
  const x1 = w - 0.75;
  const y1 = h - 0.75;
  return [
    `M ${x0 + r} ${y0}`,
    `L ${x1 - bevel} ${y0}`,
    `L ${x1} ${y0 + bevel}`,
    `L ${x1} ${y1 - r}`,
    `Q ${x1} ${y1} ${x1 - r} ${y1}`,
    `L ${x0 + bevel} ${y1}`,
    `L ${x0} ${y1 - bevel}`,
    `L ${x0} ${y0 + r}`,
    `Q ${x0} ${y0} ${x0 + r} ${y0}`,
    'Z',
  ].join(' ');
}

export function renderSharedStyles(width, durationSec) {
  const sweepEnd = width + 240;
  return `
    /* __FONT_FACES__ */

    :root {
      --bg: #080B10;
      --surface: #0F141C;
      --surface-2: #151D28;
      --border: #202B3A;
      --border-hi: #33455C;
      --grid: #151F2B;
      --text: #F8FAFC;
      --text-2: #94A3B8;
      --text-3: #64748B;
      --accent: #34D399;
      --accent-soft: rgba(52, 211, 153, 0.12);
      --accent-2: #38BDF8;
      --accent-2-soft: rgba(56, 189, 248, 0.12);
      --amber: #F59E0B;
      --amber-soft: rgba(245, 158, 11, 0.13);
      --violet: #A78BFA;
      --lang-js: #F1E05A;
      --lang-css: #8B5CF6;
      --sweep-edge: rgba(56, 189, 248, 0);
      --sweep-mid: rgba(248, 250, 252, 0.06);
      --sweep-core: rgba(52, 211, 153, 0.11);
      --dur: ${durationSec}s;
    }

    @media (prefers-color-scheme: light) {
      :root {
        --bg: #FFFFFF;
        --surface: #F8FAFC;
        --surface-2: #F1F5F9;
        --border: #CBD5E1;
        --border-hi: #64748B;
        --grid: #E8EEF5;
        --text: #0F172A;
        --text-2: #475569;
        --text-3: #64748B;
        --accent: #059669;
        --accent-soft: rgba(5, 150, 105, 0.09);
        --accent-2: #0284C7;
        --accent-2-soft: rgba(2, 132, 199, 0.09);
        --amber: #D97706;
        --amber-soft: rgba(217, 119, 6, 0.10);
        --violet: #7C3AED;
        --lang-js: #CA8A04;
        --lang-css: #6D28D9;
        --sweep-edge: rgba(2, 132, 199, 0);
        --sweep-mid: rgba(2, 132, 199, 0.06);
        --sweep-core: rgba(5, 150, 105, 0.09);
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
    .surface { fill: var(--surface); stroke: var(--border); stroke-width: 1; }
    .surface-2 { fill: var(--surface-2); stroke: var(--border); stroke-width: 1; }
    .frame { fill: none; stroke: var(--border); stroke-width: 1.25; }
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

    .g-sw-e { stop-color: var(--sweep-edge); }
    .g-sw-m { stop-color: var(--sweep-mid); }
    .g-sw-c { stop-color: var(--sweep-core); }

    @keyframes sqWave {
      0%, 100% { opacity: 1; transform: scale(1); }
      4% { opacity: 0.16; transform: scale(0.7); }
      11%, 92% { opacity: 1; transform: scale(1); }
    }

    @keyframes pxReveal {
      0%, 100% { opacity: 1; transform: scaleX(1); }
      3% { opacity: 0.3; transform: scaleX(0.06); }
      13%, 93% { opacity: 1; transform: scaleX(1); }
    }

    @keyframes lightSweep {
      0%, 24% { opacity: 0; transform: translateX(-240px) skewX(-20deg); }
      30% { opacity: 1; }
      48% { opacity: 1; transform: translateX(${sweepEnd}px) skewX(-20deg); }
      52%, 100% { opacity: 0; transform: translateX(${sweepEnd}px) skewX(-20deg); }
    }

    @keyframes livePulse {
      0%, 100% { opacity: 0.9; transform: scale(1); }
      50% { opacity: 0.22; transform: scale(1.7); }
    }

    @keyframes cursorBlink {
      0%, 48%, 100% { opacity: 1; }
      50%, 96% { opacity: 0.12; }
    }

    @keyframes termLineReveal {
      0%, 100% { opacity: 1; transform: translateY(0px); }
      4% { opacity: 0.22; transform: translateY(2px); }
      14%, 92% { opacity: 1; transform: translateY(0px); }
    }

    @keyframes drawTrace {
      0%, 100% { stroke-dashoffset: 0; opacity: 0.95; }
      4% { stroke-dashoffset: 44; opacity: 0.4; }
      16%, 92% { stroke-dashoffset: 0; opacity: 0.95; }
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

    .term-line {
      animation: termLineReveal var(--dur) ease-out infinite;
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

    .trace-anim {
      stroke-dasharray: 44;
      animation: drawTrace var(--dur) ease-in-out infinite;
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

export function renderBlueprintShell({
  id,
  width,
  height,
  durationSec,
  bevel = 14,
  tag,
  meta,
  hasArrow = false,
  title,
  desc,
  hasTopBus = true,
  hasBottomBus = true,
  accentColor = 'var(--accent)',
  styleExtra = '',
  body,
}) {
  const pathD = chamferPath(width, height, bevel, 8);
  const tagSquares = [0, 1, 2].map((i) => {
    const fill = i === 2 ? accentColor : i === 1 ? 'var(--accent-2)' : 'var(--border-hi)';
    return `<rect class="sq" x="${18 + i * 7}" y="15" width="5" height="5" rx="1" fill="${fill}" style="animation-delay:${(i * 0.09).toFixed(2)}s"/>`;
  });

  const topBus = hasTopBus
    ? `<line x1="${width / 2}" y1="0" x2="${width / 2}" y2="7" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.6"/>
       <rect x="${width / 2 - 2}" y="5" width="4" height="4" rx="1" fill="${accentColor}"/>`
    : '';
  const bottomBus = hasBottomBus
    ? `<line x1="${width / 2}" y1="${height - 7}" x2="${width / 2}" y2="${height}" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.6"/>
       <rect x="${width / 2 - 2}" y="${height - 9}" width="4" height="4" rx="1" fill="${accentColor}"/>`
    : '';

  const metaX = width - bevel - (hasArrow ? 26 : 10);
  const arrowGlyph = hasArrow
    ? `<g transform="translate(${width - bevel - 19}, 10.5) scale(0.88)" style="color:${accentColor};fill:${accentColor}">${ICONS.arrowUpRight}</g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title ${id}-desc">
  <title id="${id}-title">${esc(title)}</title>
  <desc id="${id}-desc">${esc(desc)}</desc>
  <defs>
    <clipPath id="${id}-clip">
      <path d="${pathD}"/>
    </clipPath>
    <pattern id="${id}-grid" width="22" height="22" patternUnits="userSpaceOnUse">
      <path d="M 11 9.5 v 3 M 9.5 11 h 3" stroke="var(--grid)" stroke-width="0.9"/>
    </pattern>
    <linearGradient id="${id}-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" class="g-sw-e"/>
      <stop offset="45%" class="g-sw-m"/>
      <stop offset="55%" class="g-sw-c"/>
      <stop offset="100%" class="g-sw-e"/>
    </linearGradient>
  </defs>
  <style>
    ${renderSharedStyles(width, durationSec)}
    ${styleExtra}
  </style>

  <g clip-path="url(#${id}-clip)">
    <rect width="${width}" height="${height}" class="bg"/>
    <rect width="${width}" height="${height}" fill="url(#${id}-grid)"/>

    ${tagSquares.join('\n    ')}
    <text x="44" y="21" font-size="10" class="w7 t2" letter-spacing="0.8">${esc(tag)}</text>
    ${meta ? `<text x="${metaX}" y="21" font-size="9.5" class="w5 t3" text-anchor="end">${esc(meta)}</text>` : ''}
    ${arrowGlyph}

    ${body}

    <rect class="sweep" x="0" y="-20" width="160" height="${height + 40}" fill="url(#${id}-sweep-grad)"/>
  </g>

  <path d="${pathD}" class="frame"/>
  <path d="M ${width - bevel - 18} 0.75 L ${width - bevel} 0.75 L ${width - 0.75} ${bevel} L ${width - 0.75} ${bevel + 16}" stroke="${accentColor}" stroke-width="1.6" fill="none" stroke-opacity="0.85"/>
  <path d="M 0.75 ${height - bevel - 16} L 0.75 ${height - bevel} L ${bevel} ${height - 0.75} L ${bevel + 18} ${height - 0.75}" stroke="var(--accent-2)" stroke-width="1.4" fill="none" stroke-opacity="0.55"/>
  ${topBus}
  ${bottomBus}
</svg>`;
}
