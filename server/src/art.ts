import type { Title } from './types.js';

const PALETTES: Array<[string, string, string]> = [
  ['#1c1c3c', '#b91d3e', '#f5c26b'],
  ['#06202a', '#0f7d8c', '#f2f7f5'],
  ['#2b0a3d', '#7b2cbf', '#ffd6ff'],
  ['#111111', '#e50914', '#f5f5f1'],
  ['#0b2027', '#40798c', '#cfe0c3'],
  ['#301014', '#c1440e', '#ffd29d'],
  ['#0d1b2a', '#415a77', '#e0e1dd'],
  ['#1b1b1b', '#5d737e', '#fcfcfc'],
];

function seedOf(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case "'":
        return '&apos;';
      default:
        return '&quot;';
    }
  });
}

function wrap(name: string, maxChars: number): string[] {
  const words = name.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function shapes(seed: number, width: number, height: number, accent: string): string {
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    const s = seedOf(`${seed}-${i}`);
    const cx = s % width;
    const cy = (s >> 3) % height;
    const r = 40 + ((s >> 5) % Math.floor(width / 2));
    const opacity = (0.04 + ((s >> 7) % 8) / 100).toFixed(2);
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${accent}" opacity="${opacity}" />`;
  }
  return out;
}

interface ArtOptions {
  width: number;
  height: number;
  showMeta: boolean;
  titleSize: number;
}

function render(title: Title, options: ArtOptions): string {
  const { width, height, showMeta, titleSize } = options;
  const seed = seedOf(title.id);
  const [bg, accent, ink] = PALETTES[seed % PALETTES.length];
  const angle = seed % 90;
  const lines = wrap(title.name.toUpperCase(), width > height ? 22 : 13);
  const startY = height / 2 - ((lines.length - 1) * titleSize * 0.55);
  const textLines = lines
    .map(
      (line, index) =>
        `<text x="${width / 2}" y="${startY + index * titleSize * 1.1}" font-family="Bebas Neue, Impact, Haettenschweiler, Arial Narrow, sans-serif" font-size="${titleSize}" font-weight="700" letter-spacing="${titleSize * 0.04}" fill="${ink}" text-anchor="middle" dominant-baseline="middle">${escapeXml(line)}</text>`,
    )
    .join('');
  const meta = showMeta
    ? `<text x="${width / 2}" y="${height - height * 0.09}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(titleSize * 0.22)}" letter-spacing="${titleSize * 0.06}" fill="${ink}" opacity="0.75" text-anchor="middle">${escapeXml(
        `${title.year}  ·  ${title.genres.join(' · ').toUpperCase()}`,
      )}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(title.name)}">
  <defs>
    <linearGradient id="g" gradientTransform="rotate(${angle})">
      <stop offset="0%" stop-color="${bg}" />
      <stop offset="55%" stop-color="${accent}" />
      <stop offset="100%" stop-color="${bg}" />
    </linearGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="45%" stop-color="rgba(0,0,0,0)" />
      <stop offset="100%" stop-color="rgba(0,0,0,0.75)" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#g)" />
  ${shapes(seed, width, height, ink)}
  <rect width="${width}" height="${height}" fill="url(#shade)" />
  ${textLines}
  ${meta}
</svg>`;
}

export function posterSvg(title: Title): string {
  return render(title, { width: 400, height: 600, showMeta: true, titleSize: 58 });
}

export function backdropSvg(title: Title): string {
  return render(title, { width: 1600, height: 900, showMeta: true, titleSize: 130 });
}

export function stillSvg(title: Title): string {
  return render(title, { width: 640, height: 360, showMeta: false, titleSize: 46 });
}
