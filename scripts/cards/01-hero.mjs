import { esc, ICONS, renderBentoCard } from '../svg-theme.mjs';

export function renderHeroCard(data) {
  const { user, stats } = data;
  const latest = stats.latestRepo || {};

  // Clean 3-layer AI/ML Neural Topology Graphic (NO "S" matrix)
  const inNodes = [
    { x: 592, y: 58 },
    { x: 592, y: 92 },
    { x: 592, y: 126 },
  ];
  const hidNodes = [
    { x: 676, y: 46 },
    { x: 676, y: 77 },
    { x: 676, y: 108 },
    { x: 676, y: 139 },
  ];
  const outNodes = [
    { x: 760, y: 72 },
    { x: 760, y: 114 },
  ];

  const edges = [];
  inNodes.forEach((a, i) => {
    hidNodes.forEach((b, j) => {
      const hi = (i + j) % 3 === 0;
      edges.push(
        `<path d="M ${a.x + 10} ${a.y + 5} C ${a.x + 44} ${a.y + 5}, ${b.x - 34} ${b.y + 5}, ${b.x} ${b.y + 5}" fill="none" stroke="${hi ? 'var(--accent-2)' : 'var(--border)'}" stroke-width="${hi ? '1.3' : '0.9'}" stroke-opacity="${hi ? '0.65' : '0.75'}" class="${hi ? 'flow' : ''}" style="animation-delay:${((i + j) * 0.15).toFixed(2)}s"/>`
      );
    });
  });
  hidNodes.forEach((a, i) => {
    outNodes.forEach((b, j) => {
      const hi = (i + j) % 2 === 0;
      edges.push(
        `<path d="M ${a.x + 10} ${a.y + 5} C ${a.x + 44} ${a.y + 5}, ${b.x - 34} ${b.y + 5}, ${b.x} ${b.y + 5}" fill="none" stroke="${hi ? 'var(--accent)' : 'var(--border)'}" stroke-width="${hi ? '1.35' : '0.9'}" stroke-opacity="${hi ? '0.75' : '0.75'}" class="${hi ? 'flow' : ''}" style="animation-delay:${((i + j) * 0.18).toFixed(2)}s"/>`
      );
    });
  });

  const nodesSvg = [
    ...inNodes.map(
      (n, i) =>
        `<rect class="sq" x="${n.x}" y="${n.y}" width="10" height="10" rx="2.5" fill="var(--surface-2)" stroke="var(--accent-2)" stroke-width="1.2" style="animation-delay:${(i * 0.14).toFixed(2)}s"/>`
    ),
    ...hidNodes.map(
      (n, i) =>
        `<rect class="sq" x="${n.x}" y="${n.y}" width="10" height="10" rx="2.5" fill="${i === 1 || i === 2 ? 'var(--accent-2)' : 'var(--surface-2)'}" stroke="var(--border-hi)" stroke-width="1" style="animation-delay:${(0.35 + i * 0.14).toFixed(2)}s"/>`
    ),
    ...outNodes.map(
      (n, i) =>
        `<rect class="sq" x="${n.x}" y="${n.y}" width="11" height="11" rx="3" fill="var(--accent)" style="animation-delay:${(0.85 + i * 0.16).toFixed(2)}s"/>`
    ),
  ];

  const body = `
    <!-- Minimal Availability Pill -->
    <g transform="translate(32, 26)">
      <rect width="278" height="24" rx="12" class="pill-acc"/>
      <circle cx="14" cy="12" r="4" fill="var(--accent)" class="pulse-ring"/>
      <circle cx="14" cy="12" r="2.8" fill="var(--accent)"/>
      <text x="26" y="15.5" font-size="10" class="w5 acc">Available · Software, AI/ML &amp; IT</text>
    </g>

    <!-- Primary Editorial Identity -->
    <text x="32" y="92" font-size="31" class="w7 t1" letter-spacing="-0.6">${esc(user.name)}</text>
    <text x="32" y="116" font-size="12.5" class="w5 acc2">${esc(user.role)}</text>
    <text x="32" y="140" font-size="11" class="w4 t2">Building Python LLM &amp; CV systems, Node.js/MySQL APIs, and Linux setups.</text>

    <!-- Clean Inline Footnote -->
    <line x1="32" y1="158" x2="536" y2="158" class="divider"/>
    <text x="32" y="178" font-size="10" class="w5 t2">${esc(user.education)}  ·  <tspan class="w7 t1">${stats.totalRepos}</tspan> repos  ·  <tspan class="w7 acc">${stats.originalCommits}</tspan> commits  ·  Latest: <tspan class="w5 t1">${esc(latest.name)}</tspan></text>

    <!-- Right Minimal Neural Topology -->
    ${edges.join('\n    ')}
    ${nodesSvg.join('\n    ')}

    <!-- Portfolio Pill Bottom-Right -->
    <g transform="translate(626, 160)">
      <rect width="182" height="26" rx="13" class="surface"/>
      <text x="14" y="16.5" font-size="10" class="w5 t1">satya.runs-on.dev</text>
      <g class="c-acc" transform="translate(158, 5.5) scale(0.85)">${ICONS.arrowUpRight}</g>
    </g>
  `;

  return renderBentoCard({
    id: 'hero',
    width: 840,
    height: 204,
    durationSec: 12,
    glowCorner: 'tr',
    title: `${user.name} (@${user.login}) — Software Developer & AI/ML`,
    desc: 'Minimal identity hero for Satyanarayan Nayak (@SatyamxAI), Software Developer, AI/ML Engineer, and IT & Systems.',
    body,
  });
}
