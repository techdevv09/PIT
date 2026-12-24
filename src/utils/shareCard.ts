import { THEME_MAP } from '../data/themes';
import type { ThemeId } from '../types/game';

export interface ShareRankingRow {
  rank: number;
  name: string;
  score: number;
  color: string;
  subtitle: string;
}

export async function generateResultCardBlob(
  title: string,
  subtitle: string,
  rows: ShareRankingRow[],
  themeId: ThemeId = 'classic'
): Promise<Blob | null> {
  try {
    const theme = THEME_MAP[themeId] ?? THEME_MAP.classic;
    const width = 1080;
    const height = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Background gradient matching active theme
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, theme.shareStops[0]);
    bgGrad.addColorStop(0.45, theme.shareStops[1]);
    bgGrad.addColorStop(1, theme.shareStops[2]);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle radial highlights
    const glow = ctx.createRadialGradient(width * 0.5, 250, 40, width * 0.5, 250, 420);
    glow.addColorStop(0, theme.shareGlow);
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, 680);

    // Brand mark
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = 'bold 44px "Noto Kufi Arabic", "Vazirmatn", sans-serif';
    ctx.fillText('PIT', width / 2, 118);

    // Winner Crown badge
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.roundRect(width / 2 - 72, 165, 144, 144, 38);
    ctx.fill();

    // Simple crisp crown shape
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(width / 2 - 42, 262);
    ctx.lineTo(width / 2 - 48, 212);
    ctx.lineTo(width / 2 - 18, 236);
    ctx.lineTo(width / 2, 200);
    ctx.lineTo(width / 2 + 18, 236);
    ctx.lineTo(width / 2 + 48, 212);
    ctx.lineTo(width / 2 + 42, 262);
    ctx.closePath();
    ctx.fill();

    // Winner title
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 34px "Noto Kufi Arabic", "Vazirmatn", sans-serif';
    ctx.fillText(subtitle, width / 2, 378);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px "Noto Kufi Arabic", "Vazirmatn", sans-serif';
    ctx.fillText(title, width / 2, 466);

    // Top score
    const topScore = rows[0]?.score ?? 0;
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 54px "Noto Kufi Arabic", "Vazirmatn", sans-serif';
    ctx.fillText(`${topScore} خاڵ`, width / 2, 545);

    // Leaderboard card
    const cardX = 84;
    const cardY = 610;
    const cardW = width - 168;
    const visibleRows = rows.slice(0, 6);
    const rowH = 92;
    const cardH = Math.max(220, visibleRows.length * rowH + 96);

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 36);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e0e7ff';
    ctx.font = 'bold 30px "Noto Kufi Arabic", "Vazirmatn", sans-serif';
    ctx.fillText('ڕیزبەندی کۆتایی', width / 2, cardY + 56);

    visibleRows.forEach((row, idx) => {
      const y = cardY + 86 + idx * rowH;
      ctx.fillStyle = idx === 0 ? 'rgba(251, 191, 36, 0.22)' : 'rgba(255, 255, 255, 0.08)';
      ctx.beginPath();
      ctx.roundRect(cardX + 28, y, cardW - 56, 76, 22);
      ctx.fill();

      // Rank circle
      ctx.fillStyle = idx === 0 ? '#fbbf24' : 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.arc(cardX + cardW - 76, y + 38, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = idx === 0 ? '#0f172a' : '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = 'bold 26px "Vazirmatn", sans-serif';
      ctx.fillText(String(row.rank), cardX + cardW - 76, y + 47);

      // Name & subtitle (right-aligned in RTL)
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 30px "Vazirmatn", sans-serif';
      ctx.fillText(row.name, cardX + cardW - 118, y + 36);

      ctx.fillStyle = 'rgba(224, 231, 255, 0.8)';
      ctx.font = '20px "Vazirmatn", sans-serif';
      ctx.fillText(row.subtitle, cardX + cardW - 118, y + 63);

      // Score (left side)
      ctx.textAlign = 'left';
      ctx.fillStyle = idx === 0 ? '#fde047' : '#ffffff';
      ctx.font = 'bold 34px "Vazirmatn", sans-serif';
      ctx.fillText(`${row.score}`, cardX + 58, y + 49);
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '24px "Vazirmatn", sans-serif';
    ctx.fillText('یاری پرسیار و وەڵامی کوردی سۆرانی', width / 2, height - 64);

    return await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95);
    });
  } catch {
    return null;
  }
}

export async function shareOrDownloadResultCard(
  title: string,
  subtitle: string,
  rows: ShareRankingRow[],
  themeId: ThemeId = 'classic'
): Promise<'shared' | 'downloaded' | 'copied'> {
  const blob = await generateResultCardBlob(title, subtitle, rows, themeId);
  if (blob) {
    const file = new File([blob], 'pito-results.png', { type: 'image/png' });
    if (
      typeof navigator !== 'undefined' &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          title: 'ئەنجامی یاری PIT',
          text: `${subtitle}: ${title} (${rows[0]?.score ?? 0} خاڵ)`,
          files: [file],
        });
        return 'shared';
      } catch {
        // User canceled or share failed, fall through to download
      }
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pito-results.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return 'downloaded';
  }

  const text = [
    `🏆 PIT — ${subtitle}`,
    ...rows.map((r) => `${r.rank}. ${r.name}: ${r.score} خاڵ`),
  ].join('\n');
  await navigator.clipboard?.writeText(text);
  return 'copied';
}
