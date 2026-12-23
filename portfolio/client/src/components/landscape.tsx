import { useEffect, useRef } from 'react';

const CELL = 8; // CSS pixels per drawn pixel

const SKY = ['#6fc3ec', '#86cef0', '#9ed9f3', '#b7e4f6', '#d0eef8'];
const LAKE = ['#4fa3c4', '#3289b0', '#1d6f98'];
const SAND = ['#f6dba4', '#f0c987', '#e2b16b'];
// Ordered dithering blends neighbouring colours the way older games do.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const threshold = (x: number, y: number) => (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;

function noise(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

function band(colors: string[], t: number, x: number, y: number) {
  const p = Math.max(0, Math.min(1, t)) * (colors.length - 1);
  const i = Math.floor(p);
  return colors[Math.min(colors.length - 1, i + (p - i > threshold(x, y) ? 1 : 0))];
}

function ridge(x: number, seed: number, height: number) {
  return height * (0.55
    + 0.25 * Math.sin(x * 0.045 + seed)
    + 0.13 * Math.sin(x * 0.11 + seed * 2.3)
    + 0.07 * Math.sin(x * 0.31 + seed * 4.1));
}

function draw(canvas: HTMLCanvasElement) {
  const w = Math.ceil(canvas.clientWidth / CELL);
  const h = Math.ceil(canvas.clientHeight / CELL);
  const ctx = canvas.getContext('2d');
  if (!ctx || !w || !h) return;
  canvas.width = w;
  canvas.height = h;

  const horizon = Math.round(h * 0.7);
  const px = (x: number, y: number, color: string, width = 1, height = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  };

  for (let y = 0; y < horizon; y++)
    for (let x = 0; x < w; x++) px(x, y, band(SKY, y / horizon, x, y));

  // Clouds: stacked slabs, lit from above.
  for (let i = 0; i < Math.ceil(w / 34); i++) {
    const x = Math.round(i * 34 + noise(i + 3) * 16 - 6);
    const y = Math.round(h * (0.08 + noise(i + 11) * 0.3));
    const size = 12 + Math.round(noise(i + 7) * 12);
    px(x + 4, y - 2, '#ffffff', Math.round(size * 0.4), 1);
    px(x + 2, y - 1, '#ffffff', Math.round(size * 0.7), 1);
    px(x, y, '#ffffff', size, 1);
    px(x + 2, y + 1, '#e3f4fb', size - 1, 1);
  }

  const hills: [number, number, string, string][] = [
    [1.2, h * 0.2, '#8fb3d3', '#a5c4de'],
    [4.4, h * 0.13, '#5f84ab', '#7698bb'],
  ];
  for (const [seed, height, base, light] of hills)
    for (let x = 0; x < w; x++) {
      const top = Math.round(horizon - ridge(x, seed, height));
      const rising = ridge(x + 1, seed, height) > ridge(x, seed, height);
      for (let y = top; y < horizon; y++)
        px(x, y, rising && (y - top) / height < threshold(x, y) * 0.8 ? light : base);
    }

  for (let y = horizon; y < h; y++)
    for (let x = 0; x < w; x++) {
      const shore = h * 0.9 - 2.5 * Math.sin(x * 0.05 + 0.8) - Math.sin(x * 0.17);
      if (y > shore) px(x, y, y - shore < 1 ? '#ffffff' : band(SAND, (y - shore) / (h * 0.16), x, y));
      else px(x, y, band(LAKE, (y - horizon) / (h * 0.2), x, y));
    }

  for (let i = 0; i < w * 0.5; i++) {
    const y = horizon + 1 + Math.floor(noise(i + 90) * h * 0.13);
    px(Math.floor(noise(i + 40) * w), y, '#a9dcec', 2 + Math.floor(noise(i + 60) * 4));
  }
}

/** Pixel lake scene behind the landing page intro. Decorative. */
export default function Landscape() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => draw(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} className="landscape" aria-hidden="true" />;
}
