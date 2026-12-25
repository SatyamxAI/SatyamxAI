import { esc, renderCardShell } from '../svg-theme.mjs';

export function renderFooterCard(data) {
  const { user, stats, featuredProjects } = data;
  const latest = featuredProjects?.[0]?.shortTitle || 'Vanishly';
  const latestDate = featuredProjects?.[0]?.pushedAt || '2026-12-24';

  const ackSquares = [];
  for (let i = 0; i < 6; i++) {
    const fill = i >= 4 ? 'var(--accent)' : i >= 2 ? 'var(--accent-2)' : 'var(--border-hi)';
    ackSquares.push(
      `<rect class="sq" x="${744 + i * 10}" y="96" width="7" height="7" rx="1.5" fill="${fill}" style="animation-delay:${(i * 0.12).toFixed(2)}s"/>`
    );
  }

  const line1 = `${user.name} (@${user.login}) · ${stats.originalRepos} own repos · ${stats.allTimeContributions} contribs`;
  const line2 = `Shipping Kotlin/Compose, YOLOv8 CV & Node/SQL systems · ${latest} (${latestDate})`;

  const body = `
    <rect x="20" y="48" width="800" height="68" rx="8" class="surface"/>

    <!-- Line 1 -->
    <text x="34" y="69" font-size="11" class="w7 acc">$</text>
    <text x="48" y="69" font-size="11" class="w5 acc2">whoami --verify</text>
    <text x="166" y="69" font-size="11" class="w4 t1">${esc(line1)}</text>

    <!-- Line 2 -->
    <text x="34" y="92" font-size="11" class="w7 acc">$</text>
    <text x="48" y="92" font-size="11" class="w5 acc2">status --active</text>
    <text x="166" y="92" font-size="11" class="w4 t2">${esc(line2)}</text>

    <!-- Blinking Block Cursor -->
    <rect class="cursor" x="${Math.min(726, 166 + Math.round(line2.length * 6.6) + 6)}" y="81" width="7" height="13" rx="1.5" fill="var(--accent)"/>

    <!-- ACK Signal Matrix -->
    <text x="738" y="103" font-size="8.5" class="w7 t3" text-anchor="end">ACK</text>
    ${ackSquares.join('\n    ')}
  `;

  return renderCardShell({
    id: 'footer',
    width: 840,
    height: 130,
    durationSec: 10,
    moduleTag: '09 / TERMINAL FOOTER',
    metaTag: 'EXIT 0 · AUTO-GENERATED FROM GITHUB GRAPHQL',
    title: 'Terminal Footer — SatyamxAI',
    desc: `Terminal summary for ${user.name} (@${user.login}).`,
    hasTopBus: true,
    hasBottomBus: false,
    body,
  });
}
