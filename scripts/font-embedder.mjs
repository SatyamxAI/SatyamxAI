import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = path.resolve(__dirname, '../node_modules/@fontsource/jetbrains-mono/files');

const fontBuffers = new Map();

function getFontBuffer(weight) {
  if (!fontBuffers.has(weight)) {
    const file = path.join(FONTS_DIR, `jetbrains-mono-latin-${weight}-normal.woff2`);
    fontBuffers.set(weight, fs.readFileSync(file));
  }
  return fontBuffers.get(weight);
}

export function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)));
}

function detectWeightFromAttrs(attrs, fallback) {
  const fwMatch = attrs.match(/font-weight=["']?(\d+)["']?/);
  if (fwMatch) {
    const n = Number(fwMatch[1]);
    if (n >= 650) return 700;
    if (n >= 450) return 500;
    return 400;
  }
  const classMatch = attrs.match(/class=["']([^"']+)["']/);
  if (classMatch) {
    const classes = classMatch[1].split(/\s+/);
    if (classes.includes('w7')) return 700;
    if (classes.includes('w5')) return 500;
    if (classes.includes('w4')) return 400;
  }
  return fallback;
}

/**
 * Extracts every visible character inside <text>/<tspan> grouped by font weight (400, 500, 700).
 */
export function extractTextCharsByWeight(svg) {
  const byWeight = {
    400: new Set(),
    500: new Set(),
    700: new Set(),
  };

  // Tokenize <text...>, </text>, <tspan...>, </tspan>, and text content
  const tokenRegex = /<\/?(?:text|tspan)\b[^>]*>|[^<]+/g;
  const weightStack = [];
  let inText = false;

  for (const match of svg.matchAll(tokenRegex)) {
    const tok = match[0];
    if (tok.startsWith('<text')) {
      inText = true;
      const w = detectWeightFromAttrs(tok, 400);
      weightStack.push(w);
    } else if (tok.startsWith('</text')) {
      weightStack.pop();
      inText = weightStack.length > 0;
    } else if (tok.startsWith('<tspan')) {
      const parentW = weightStack[weightStack.length - 1] ?? 400;
      const w = detectWeightFromAttrs(tok, parentW);
      weightStack.push(w);
    } else if (tok.startsWith('</tspan')) {
      weightStack.pop();
    } else if (inText && !tok.startsWith('<')) {
      const decoded = decodeXmlEntities(tok);
      const w = weightStack[weightStack.length - 1] ?? 400;
      for (const ch of decoded) {
        if (ch !== '\n' && ch !== '\r' && ch !== '\t') {
          byWeight[w].add(ch);
        }
      }
    }
  }

  return byWeight;
}

/**
 * Subsets JetBrains Mono weights strictly to characters actually used in this SVG
 * and replaces /* __FONT_FACES__ *\/ with inline base64 WOFF2 @font-face declarations.
 */
export async function embedOptimizedFontSubsets(svg) {
  const byWeight = extractTextCharsByWeight(svg);
  const rules = [];
  let totalFontBytes = 0;

  for (const weight of [400, 500, 700]) {
    const chars = [...byWeight[weight]].sort().join('');
    if (!chars.length) continue;

    const srcBuf = getFontBuffer(weight);
    const subsetBuf = await subsetFont(srcBuf, chars, { targetFormat: 'woff2' });
    totalFontBytes += subsetBuf.length;
    const b64 = subsetBuf.toString('base64');
    rules.push(
      `@font-face{font-family:'JetBrains Mono';font-style:normal;font-weight:${weight};font-display:swap;src:url("data:font/woff2;base64,${b64}") format("woff2");}`
    );
  }

  return {
    svg: svg.replace('/* __FONT_FACES__ */', rules.join('\n')),
    totalFontBytes,
    weights: Object.fromEntries(
      [400, 500, 700].map((w) => [w, byWeight[w].size])
    ),
  };
}
