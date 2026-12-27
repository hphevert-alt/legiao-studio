import { COVER_ASSETS } from '../data/seed';
import type { CoverData } from '../types';

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  strokeWidth: number
): number {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  ctx.lineWidth = strokeWidth;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#000000';

  lines.forEach((line, idx) => {
    const ly = y + idx * lineHeight;
    ctx.strokeText(line, x, ly);
    ctx.fillText(line, x, ly);
  });

  return lines.length * lineHeight;
}

export async function exportCoverAsPng(cover: CoverData): Promise<void> {
  const isVertical = cover.orientation === 'vertical';
  const width = isVertical ? 1080 : 1280;
  const height = isVertical ? 1920 : 720;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Base cinema dark gradient
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#07120b');
  grad.addColorStop(0.55, '#0c1811');
  grad.addColorStop(1, '#040605');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const asset = COVER_ASSETS[cover.bgKey];
  if (asset?.src) {
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.crossOrigin = 'anonymous';
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = asset.src;
      });
      const scale = Math.max(width / img.width, height / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh);
    } catch {
      // Fallback already drawn
    }
  }

  // Dark contrast scrim for crisp Tesla typography
  const scrim = ctx.createLinearGradient(0, 0, 0, height);
  scrim.addColorStop(0, 'rgba(0,0,0,0.68)');
  scrim.addColorStop(0.38, 'rgba(0,0,0,0.18)');
  scrim.addColorStop(0.7, 'rgba(0,0,0,0.52)');
  scrim.addColorStop(1, 'rgba(0,0,0,0.92)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, width, height);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  const padX = isVertical ? 72 : 90;
  const maxW = width - padX * 2;
  const bigSize = isVertical ? 116 : 96;
  const lineH = Math.round(bigSize * 1.05);
  let cursorY = isVertical ? height * 0.56 : height * 0.34;

  if (cover.line1White.trim()) {
    ctx.font = `900 ${bigSize}px "Arial Black", "Segoe UI", sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    cursorY += drawWrappedText(ctx, cover.line1White.toUpperCase(), width / 2, cursorY, maxW, lineH, isVertical ? 18 : 14);
  }

  if (cover.line2Yellow.trim()) {
    ctx.font = `900 ${bigSize}px "Arial Black", "Segoe UI", sans-serif`;
    ctx.fillStyle = '#FACC15';
    cursorY += drawWrappedText(ctx, cover.line2Yellow.toUpperCase(), width / 2, cursorY + 4, maxW, lineH, isVertical ? 18 : 14);
  }

  if (cover.subtitle.trim()) {
    ctx.font = `700 ${isVertical ? 44 : 34}px "Segoe UI", system-ui, sans-serif`;
    ctx.fillStyle = '#F3F6F1';
    drawWrappedText(ctx, cover.subtitle, width / 2, cursorY + 24, maxW, isVertical ? 54 : 44, 10);
  }

  // Bottom signature bar (subtle, authentic hevert_pereira)
  ctx.font = `700 ${isVertical ? 36 : 26}px ui-monospace, monospace`;
  ctx.fillStyle = '#FACC15';
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#000000';
  const sigText = cover.signature.trim() || 'hevert_pereira';
  const sigY = isVertical ? height - 110 : height - 62;
  ctx.strokeText(sigText, width / 2, sigY);
  ctx.fillText(sigText, width / 2, sigY);

  // Thin emerald bottom edge accent
  ctx.fillStyle = '#16A34A';
  ctx.fillRect(0, height - 10, width, 10);

  const link = document.createElement('a');
  const slug = (cover.line2Yellow || cover.line1White || 'capa-legiao')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  link.download = `capa-${slug}-${isVertical ? '9x16' : '16x9'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
