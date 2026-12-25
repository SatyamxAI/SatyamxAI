import { esc, ICONS, renderBlueprintShell } from '../svg-theme.mjs';

export function renderFooterCard(data) {
  const { user, stats, featuredProjects } = data;
  const latest = featuredProjects?.[0]?.shortTitle || 'Vanishly';
  const latestDate = featuredProjects?.[0]?.pushedAt || '2026-12-24';

  const ackSquares = [];
  for (let i = 0; i < 6; i++) {
    const fill = i >= 4 ? 'var(--accent)' : i >= 2 ? 'var(--accent-2)' : 'var(--border-hi)';
    ackSquares.push(
      `<rect class="sq" x="${756 + i * 9}" y="73" width="6.5" height="6.5" rx="1.5" fill="${fill}" style="animation-delay:${(i * 0.12).toFixed(2)}s"/>`
    );
  }

  const line1 = `${user.name} (@${user.login}) · ${stats.originalRepos} own repos · ${stats.allTimeContributions} contribs`;
  const line2 = `Shipping Kotlin/Compose, YOLOv8 CV & Node/SQL · ${latest} (${latestDate})`;

  const body = `
    <text x="24" y="54" font-size="11" class="w7 acc">$</text>
    <text x="38" y="54" font-size="11" class="w5 acc2">whoami --verify</text>
    <text x="156" y="54" font-size="11" class="w4 t1">${esc(line1)}</text>

    <text x="24" y="79" font-size="11" class="w7 acc">$</text>
    <text x="38" y="79" font-size="11" class="w5 acc2">status --active</text>
    <text x="156" y="79" font-size="11" class="w4 t2">${esc(line2)}</text>

    <rect class="cursor" x="${Math.min(730, 156 + Math.round(line2.length * 6.6) + 6)}" y="68" width="7" height="13" rx="1.5" fill="var(--accent)"/>

    <text x="750" y="80" font-size="8.5" class="w7 t3" text-anchor="end">ACK</text>
    ${ackSquares.join('\n    ')}
  `;

  return renderBlueprintShell({
    id: 'footer',
    width: 840,
    height: 102,
    durationSec: 10,
    tag: '09 // TERMINAL EOF',
    meta: 'SATYA.RUNS-ON.DEV',
    hasArrow: true,
    title: 'Terminal Footer — satya.runs-on.dev',
    desc: `Terminal summary for ${user.name} (@${user.login}). Click to visit https://satya.runs-on.dev/.`,
    hasTopBus: true,
    hasBottomBus: false,
    accentColor: 'var(--accent-2)',
    body,
  });
}
