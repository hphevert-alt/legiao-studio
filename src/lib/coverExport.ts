import { COVER_ASSETS } from '../data/seed';
import type { CoverData } from '../types';

function drawBlueBolt(
  ctx: CanvasRenderingContext2D,
  points: [number, number][],
  lineWidth: number
) {
  if (points.length < 2) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = lineWidth * 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = '#38BDF8';
  ctx.shadowBlur = 24;
  ctx.globalAlpha = 0.65;
  ctx.stroke();

  ctx.shadowBlur = 10;
  ctx.strokeStyle = '#E0F2FE';
  ctx.lineWidth = lineWidth;
  ctx.globalAlpha = 1;
  ctx.stroke();
  ctx.restore();
}

function drawWrapped3DText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  strokeWidth: number,
  fill: string | CanvasGradient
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

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  lines.forEach((line, idx) => {
    const ly = y + idx * lineHeight;
    // 3D stacked dark extrusion
    ctx.fillStyle = '#000000';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = strokeWidth;
    for (let depth = 10; depth >= 2; depth -= 2) {
      ctx.strokeText(line, x + depth * 0.45, ly + depth * 0.9);
      ctx.fillText(line, x + depth * 0.45, ly + depth * 0.9);
    }

    // Main outer stroke + blue electric subtle aura
    ctx.shadowColor = 'rgba(56, 189, 248, 0.55)';
    ctx.shadowBlur = 22;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = strokeWidth;
    ctx.strokeText(line, x, ly);

    ctx.shadowBlur = 0;
    ctx.fillStyle = fill;
    ctx.fillText(line, x, ly);
  });
  ctx.restore();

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
  grad.addColorStop(0, '#050a10');
  grad.addColorStop(0.55, '#091118');
  grad.addColorStop(1, '#030507');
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

  // Dark contrast scrim + subtle electric blue halo behind title
  const scrim = ctx.createLinearGradient(0, 0, 0, height);
  scrim.addColorStop(0, 'rgba(0,0,0,0.62)');
  scrim.addColorStop(0.38, 'rgba(0,0,0,0.14)');
  scrim.addColorStop(0.68, 'rgba(0,0,0,0.55)');
  scrim.addColorStop(1, 'rgba(0,0,0,0.94)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, width, height);

  const halo = ctx.createRadialGradient(
    width / 2,
    isVertical ? height * 0.69 : height * 0.56,
    20,
    width / 2,
    isVertical ? height * 0.69 : height * 0.56,
    isVertical ? 460 : 420
  );
  halo.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
  halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // Electric BLUE rays around the letters (never yellow or green!)
  if (isVertical) {
    drawBlueBolt(
      ctx,
      [
        [36, 1080],
        [185, 1170],
        [140, 1218],
        [305, 1295],
        [255, 1340],
        [390, 1390],
      ],
      8
    );
    drawBlueBolt(
      ctx,
      [
        [1044, 1095],
        [890, 1185],
        [938, 1230],
        [770, 1310],
        [820, 1350],
        [680, 1405],
      ],
      8
    );
    drawBlueBolt(
      ctx,
      [
        [205, 1605],
        [345, 1560],
        [312, 1522],
        [455, 1490],
      ],
      5
    );
    drawBlueBolt(
      ctx,
      [
        [875, 1610],
        [735, 1565],
        [770, 1525],
        [625, 1490],
      ],
      5
    );
  } else {
    drawBlueBolt(
      ctx,
      [
        [44, 260],
        [195, 315],
        [160, 355],
        [310, 405],
      ],
      6
    );
    drawBlueBolt(
      ctx,
      [
        [1236, 268],
        [1085, 322],
        [1120, 360],
        [968, 408],
      ],
      6
    );
  }

  // Optional theme seal badge (e.g. PARTE 2, ☢)
  if (cover.showAccentBadge && cover.accentLabel.trim()) {
    const label = cover.accentLabel.trim();
    ctx.save();
    ctx.font = `italic 900 ${isVertical ? 40 : 28}px "Arial Black", "Segoe UI", sans-serif`;
    const tw = ctx.measureText(label).width;
    const bw = tw + 48;
    const bh = isVertical ? 68 : 50;
    const bx = width - bw - (isVertical ? 54 : 42);
    const by = isVertical ? 58 : 36;
    ctx.fillStyle = 'rgba(0,0,0,0.78)';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, bx + bw / 2, by + bh / 2 + 2);
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  const padX = isVertical ? 70 : 90;
  const maxW = width - padX * 2;
  const bigSize = isVertical ? 120 : 100;
  const lineH = Math.round(bigSize * 1.0);
  let cursorY = isVertical ? height * 0.56 : height * 0.34;

  // Condensed italic 3D silver-white fill
  const silverGrad = ctx.createLinearGradient(0, cursorY, 0, cursorY + bigSize);
  silverGrad.addColorStop(0, '#FFFFFF');
  silverGrad.addColorStop(0.55, '#E5E7EB');
  silverGrad.addColorStop(1, '#AEB6C2');

  if (cover.line1White.trim()) {
    ctx.font = `italic 900 ${bigSize}px "Arial Black", "Impact", "Segoe UI", sans-serif`;
    cursorY += drawWrapped3DText(
      ctx,
      cover.line1White.toUpperCase(),
      width / 2,
      cursorY,
      maxW,
      lineH,
      isVertical ? 22 : 16,
      silverGrad
    );
  }

  if (cover.line2Yellow.trim()) {
    ctx.font = `italic 900 ${bigSize}px "Arial Black", "Impact", "Segoe UI", sans-serif`;
    cursorY += drawWrapped3DText(
      ctx,
      cover.line2Yellow.toUpperCase(),
      width / 2,
      cursorY + 6,
      maxW,
      lineH,
      isVertical ? 22 : 16,
      '#FACC15'
    );
  }

  if (cover.subtitle.trim()) {
    ctx.font = `700 ${isVertical ? 44 : 34}px "Segoe UI", system-ui, sans-serif`;
    drawWrapped3DText(
      ctx,
      cover.subtitle,
      width / 2,
      cursorY + 32,
      maxW,
      isVertical ? 54 : 44,
      10,
      '#F1F5F9'
    );
  }

  // Bottom official signature ◎ hevert_pereira
  ctx.font = `700 ${isVertical ? 38 : 26}px ui-monospace, monospace`;
  ctx.fillStyle = '#E0F2FE';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#000000';
  const sigText = cover.signature.trim() || '◎ hevert_pereira';
  const sigY = isVertical ? height - 114 : height - 64;
  ctx.strokeText(sigText, width / 2, sigY);
  ctx.fillText(sigText, width / 2, sigY);

  // Subtle electric blue bottom edge
  ctx.fillStyle = '#38BDF8';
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
