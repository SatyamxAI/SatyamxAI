import { esc, ICONS, renderBlueprintShell, resolveLangColor } from '../svg-theme.mjs';

function wrapLines(text, maxChars = 42, maxLines = 2) {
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

function projectSchematic(name, tone) {
  if (name === 'Vanishly') {
    // Minimal phone frame + cleaner grid squares
    return `
      <g transform="translate(310, 42)">
        <rect width="84" height="72" rx="6" class="surface"/>
        <rect x="26" y="8" width="32" height="56" rx="5" fill="var(--bg)" stroke="var(--${tone})" stroke-width="1.3"/>
        <rect x="37" y="12" width="10" height="2" rx="1" fill="var(--border-hi)"/>
        <rect class="sq" x="32" y="20" width="9" height="9" rx="1.5" fill="var(--accent)" style="animation-delay:0.1s"/>
        <rect class="sq" x="43" y="20" width="9" height="9" rx="1.5" fill="var(--accent-2)" style="animation-delay:0.2s"/>
        <rect class="sq" x="32" y="31" width="9" height="9" rx="1.5" fill="var(--surface-2)" style="animation-delay:0.3s"/>
        <rect class="sq" x="43" y="31" width="9" height="9" rx="1.5" fill="var(--accent)" style="animation-delay:0.4s"/>
        <rect class="px-rev" x="32" y="45" width="20" height="4" rx="1.5" fill="var(--accent)" style="animation-delay:0.3s"/>
        <rect x="32" y="52" width="14" height="3" rx="1.5" fill="var(--border-hi)"/>
      </g>`;
  }
  if (name === 'Bus-Stop-Crowd-Monitoring-System') {
    // YOLOv8 detection reticles + ByteTrack node
    return `
      <g transform="translate(310, 42)">
        <rect width="84" height="72" rx="6" class="surface"/>
        <path d="M12 22v-8h8M64 14h8v8M12 50v8h8M64 58h8v-8" fill="none" stroke="var(--${tone})" stroke-width="1.4"/>
        <rect x="20" y="22" width="20" height="26" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 2"/>
        <rect x="46" y="26" width="18" height="22" rx="2" fill="none" stroke="var(--amber)" stroke-width="1.2"/>
        <rect class="sq" x="27" y="28" width="6" height="6" rx="1" fill="var(--accent)" style="animation-delay:0.15s"/>
        <rect class="sq" x="52" y="32" width="6" height="6" rx="1" fill="var(--amber)" style="animation-delay:0.3s"/>
        <path d="M30 34 Q42 42 55 35" fill="none" stroke="var(--accent-2)" stroke-width="1.2" class="trace-anim"/>
      </g>`;
  }
  if (name === 'VSP-Material-Inventory-Management-System') {
    // ERP database tables & allocation flow
    return `
      <g transform="translate(310, 42)">
        <rect width="84" height="72" rx="6" class="surface"/>
        <rect x="12" y="13" width="24" height="14" rx="3" fill="var(--bg)" stroke="var(--${tone})" stroke-width="1.2"/>
        <rect x="48" y="13" width="24" height="14" rx="3" fill="var(--bg)" stroke="var(--accent-2)" stroke-width="1.2"/>
        <rect x="28" y="45" width="28" height="14" rx="3" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.2"/>
        <path d="M24 27v9h18v9M60 27v9H42" fill="none" stroke="var(--border-hi)" stroke-width="1.2"/>
        <rect class="sq" x="16" y="17" width="6" height="6" rx="1" fill="var(--${tone})" style="animation-delay:0.1s"/>
        <rect class="sq" x="52" y="17" width="6" height="6" rx="1" fill="var(--accent-2)" style="animation-delay:0.25s"/>
        <rect class="sq" x="39" y="49" width="6" height="6" rx="1" fill="var(--accent)" style="animation-delay:0.4s"/>
      </g>`;
  }
  // CodeGen-AI: OCR scan + LLM token brackets
  return `
    <g transform="translate(310, 42)">
      <rect width="84" height="72" rx="6" class="surface"/>
      <rect x="12" y="14" width="24" height="44" rx="3" fill="var(--bg)" stroke="var(--border-hi)" stroke-width="1.1"/>
      <rect class="px-rev" x="16" y="21" width="16" height="3" rx="1" fill="var(--accent-2)" style="animation-delay:0.1s"/>
      <rect class="px-rev" x="16" y="28" width="12" height="3" rx="1" fill="var(--text-3)" style="animation-delay:0.2s"/>
      <rect class="px-rev" x="16" y="35" width="15" height="3" rx="1" fill="var(--accent)" style="animation-delay:0.3s"/>
      <rect class="px-rev" x="16" y="42" width="10" height="3" rx="1" fill="var(--text-3)" style="animation-delay:0.4s"/>
      <path d="M40 36h8" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="50" y="20" width="22" height="32" rx="4" fill="var(--bg)" stroke="var(--${tone})" stroke-width="1.3"/>
      <text x="61" y="40" font-size="11" class="w7 acc" text-anchor="middle">{}</text>
    </g>`;
}

export function renderProjectCards(data) {
  const projects = data.featuredProjects.slice(0, 4);
  const tones = ['accent', 'accent-2', 'amber', 'violet'];
  const durations = [11, 12, 13, 12];

  return projects.map((p, idx) => {
    const tone = tones[idx] || 'accent';
    const langFill = resolveLangColor(p.language, p.languageColor);
    const lines = wrapLines(p.tagline, 42, 2);
    const file = `project-0${idx + 1}.svg`;
    const starLabel = p.stars === 1 ? '1 star' : `${p.stars} stars`;

    const body = `
      <!-- Category Pill & Language -->
      <rect x="20" y="40" width="${Math.round(p.category.length * 5.6 + 14)}" height="18" rx="4" class="surface-2"/>
      <text x="27" y="52" font-size="8.5" class="w7" fill="var(--${tone})">${esc(p.category)}</text>

      <!-- Project Title & Tagline -->
      <text x="20" y="80" font-size="15.5" class="w7 t1">${esc(p.shortTitle)}</text>
      <text x="20" y="99" font-size="10.2" class="w4 t2">${esc(lines[0] || '')}</text>
      <text x="20" y="114" font-size="10.2" class="w4 t2">${esc(lines[1] || '')}</text>

      <!-- Bespoke Schematic Graphic -->
      ${projectSchematic(p.name, tone)}

      <!-- Architecture Strip -->
      <rect x="20" y="128" width="374" height="22" rx="4" class="surface-2"/>
      <text x="29" y="142.5" font-size="9.5" class="w5 acc2">${esc(p.architecture.length > 56 ? p.architecture.slice(0, 55) + '…' : p.architecture)}</text>

      <!-- Footer Metrics & Click Indicator -->
      <g class="c-amb" transform="translate(20, 161.5) scale(0.72)">${ICONS.star}</g>
      <text x="35" y="170" font-size="9.5" class="w5 t2">${esc(starLabel)} · ${p.commits} commits · ${esc(p.pushedAt.slice(0, 7))}</text>

      <circle cx="${394 - Math.round(p.language.length * 5.8) - 8}" cy="166.5" r="3.8" fill="${langFill}"/>
      <text x="394" y="170" font-size="9.5" class="w7 t1" text-anchor="end">${esc(p.language)}</text>
    `;

    const svg = renderBlueprintShell({
      id: `prj0${idx + 1}`,
      width: 414,
      height: 188,
      durationSec: durations[idx],
      bevel: 13,
      tag: `PRJ // 0${idx + 1}`,
      meta: p.metric.toUpperCase(),
      hasArrow: true,
      title: `${p.shortTitle} — GitHub Repository`,
      desc: `${p.tagline} Built with ${p.architecture}. Click to open ${p.url}.`,
      hasTopBus: true,
      hasBottomBus: true,
      accentColor: `var(--${tone})`,
      body,
    });

    return { file, project: p, svg };
  });
}
