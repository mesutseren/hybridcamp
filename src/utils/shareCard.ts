import { FORMAT_LABELS, LEVEL_META } from '../types/training';
import type { WeightUnit, WorkoutLogEntry } from '../types/training';
import { formatWeightValue, kgToLb } from './units';

export interface ShareCardResult {
  status: 'shared' | 'downloaded' | 'cancelled' | 'unsupported';
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function truncateToWidth(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1).trimEnd();
  }
  return `${trimmed}…`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  if (maxLines <= 1) {
    return [truncateToWidth(ctx, cleaned, maxWidth)];
  }
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(truncateToWidth(ctx, current, maxWidth));
      current = words[i];
      if (lines.length === maxLines - 1) {
        const rest = [current, ...words.slice(i + 1)].join(' ');
        lines.push(truncateToWidth(ctx, rest, maxWidth));
        return lines;
      }
    }
  }

  lines.push(truncateToWidth(ctx, current, maxWidth));
  return lines;
}

function drawCardBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  // Koyu Box zemini
  ctx.fillStyle = '#0E1012';
  ctx.fillRect(0, 0, width, height);

  // Üst sağ turuncu parlama
  const orangeGlow = ctx.createRadialGradient(width - 140, 120, 20, width - 140, 120, 520);
  orangeGlow.addColorStop(0, 'rgba(255, 77, 28, 0.24)');
  orangeGlow.addColorStop(1, 'rgba(255, 77, 28, 0)');
  ctx.fillStyle = orangeGlow;
  ctx.fillRect(0, 0, width, height);

  // Alt sol altın parlama
  const goldGlow = ctx.createRadialGradient(140, height - 140, 20, 140, height - 140, 460);
  goldGlow.addColorStop(0, 'rgba(234, 179, 8, 0.16)');
  goldGlow.addColorStop(1, 'rgba(234, 179, 8, 0)');
  ctx.fillStyle = goldGlow;
  ctx.fillRect(0, 0, width, height);

  // İnce teknik ızgara
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 1;
  for (let x = 60; x < width; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 60; y < height; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Dış çerçeve
  drawRoundedRect(ctx, 36, 36, width - 72, height - 72, 28);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Üst turuncu/altın vurgu şeridi
  const barGrad = ctx.createLinearGradient(76, 0, width - 76, 0);
  barGrad.addColorStop(0, '#FF4D1C');
  barGrad.addColorStop(0.65, '#EAB308');
  barGrad.addColorStop(1, '#FF4D1C');
  ctx.fillStyle = barGrad;
  drawRoundedRect(ctx, 76, 76, width - 152, 8, 4);
  ctx.fill();
}

function drawCardHeaderAndFooter(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dateLabel: string
): void {
  // Üst marka
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '800 34px "Barlow Condensed", "Segoe UI", system-ui, sans-serif';
  ctx.fillText('HYBRID CAMP', 76, 138);

  ctx.fillStyle = '#EAB308';
  ctx.font = '700 20px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('ÇANAKKALE', 274, 136);

  // Sağ üst tarih
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 22px "JetBrains Mono", "Consolas", monospace';
  const dateWidth = ctx.measureText(dateLabel).width;
  ctx.fillText(dateLabel, width - 76 - dateWidth, 136);

  // Alt ayırıcı & imza
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(76, height - 134);
  ctx.lineTo(width - 76, height - 134);
  ctx.stroke();

  ctx.fillStyle = '#EAB308';
  ctx.font = '700 21px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('HYBRID CAMP · ÇANAKKALE', 76, height - 86);

  const tagline = 'HİBRİT KUVVET & KONDİSYON';
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 19px "Inter", "Segoe UI", system-ui, sans-serif';
  const tagWidth = ctx.measureText(tagline).width;
  ctx.fillText(tagline, width - 76 - tagWidth, height - 86);
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg: string,
  border: string,
  color: string
): number {
  ctx.font = '700 22px "JetBrains Mono", "Consolas", monospace';
  const textWidth = ctx.measureText(text).width;
  const padX = 22;
  const h = 44;
  const w = textWidth + padX * 2;

  drawRoundedRect(ctx, x, y, w, h, 999);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.fillText(text, x + padX, y + 30);
  return w;
}

async function deliverCanvasPng(
  canvas: HTMLCanvasElement,
  filename: string,
  shareTitle: string,
  shareText: string
): Promise<ShareCardResult> {
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), 'image/png', 1)
  );
  if (!blob) {
    return { status: 'unsupported' };
  }

  if (typeof File !== 'undefined' && typeof navigator !== 'undefined') {
    const file = new File([blob], filename, { type: 'image/png' });
    const nav = navigator as Navigator & {
      canShare?: (data: ShareData) => boolean;
    };
    if (typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({
          files: [file],
          title: shareTitle,
          text: shareText,
        });
        return { status: 'shared' };
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return { status: 'cancelled' };
        }
        // Web Share başarısız olursa PNG indirmeye düş
      }
    }
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { status: 'downloaded' };
}

function slugifyFilenamePart(raw: string): string {
  return (
    raw
      .toLocaleLowerCase('tr-TR')
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ş/g, 's')
      .replace(/ü/g, 'u')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || 'kayit'
  );
}

export async function shareOrDownloadWorkoutCard(
  entry: WorkoutLogEntry
): Promise<ShareCardResult> {
  if (typeof document === 'undefined') {
    return { status: 'unsupported' };
  }

  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { status: 'unsupported' };

  const dateObj = new Date(entry.date);
  const dateLabel = Number.isNaN(dateObj.getTime())
    ? new Date().toLocaleDateString('tr-TR')
    : dateObj.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });

  drawCardBackdrop(ctx, size, size);
  drawCardHeaderAndFooter(ctx, size, size, dateLabel);

  // Kategori & Rx rozetleri (eski/eksik yedek alanlarına karşı savunmacı)
  const safeTitle = (entry.workoutTitle ?? '').trim() || 'WOD';
  const safeScore = (entry.score ?? '').trim() || 'Tamamlandı';
  const safeFormat = entry.format ?? 'for_time';
  const safeLevel = entry.level ?? 'intermediate';

  const formatShort =
    FORMAT_LABELS[safeFormat]?.short ?? String(safeFormat).toLocaleUpperCase('tr-TR');
  const rxLabel =
    entry.rxStatus === 'rx_plus' ? 'RX+' : entry.rxStatus === 'rx' ? 'RX' : 'SCALED';
  const levelLabel = LEVEL_META[safeLevel]?.label ?? String(safeLevel);

  let pillX = 76;
  pillX +=
    drawPill(
      ctx,
      pillX,
      196,
      formatShort,
      'rgba(255, 77, 28, 0.18)',
      'rgba(255, 77, 28, 0.55)',
      '#FF784E'
    ) + 14;
  pillX +=
    drawPill(
      ctx,
      pillX,
      196,
      rxLabel,
      'rgba(234, 179, 8, 0.16)',
      'rgba(234, 179, 8, 0.55)',
      '#FACC15'
    ) + 14;
  drawPill(
    ctx,
    pillX,
    196,
    levelLabel.toLocaleUpperCase('tr-TR'),
    'rgba(255, 255, 255, 0.06)',
    'rgba(255, 255, 255, 0.18)',
    '#E2E8F0'
  );

  // WOD Başlığı
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 68px "Barlow Condensed", "Segoe UI", system-ui, sans-serif';
  const titleLines = wrapCanvasText(
    ctx,
    safeTitle.toLocaleUpperCase('tr-TR'),
    size - 152,
    2
  );
  let cursorY = 326;
  for (const line of titleLines) {
    ctx.fillText(line, 76, cursorY);
    cursorY += 76;
  }

  // Dev Skor Kartı
  const scoreBoxY = Math.max(430, cursorY + 18);
  drawRoundedRect(ctx, 76, scoreBoxY, size - 152, 210, 22);
  ctx.fillStyle = 'rgba(255, 77, 28, 0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 77, 28, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FDA4AF';
  ctx.font = '700 22px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('ANTRENMAN SKORU', 112, scoreBoxY + 54);

  ctx.fillStyle = '#FFFFFF';
  const scoreFontSize = safeScore.length > 18 ? 58 : 82;
  ctx.font = `800 ${scoreFontSize}px "JetBrains Mono", "Consolas", monospace`;
  const scoreLines = wrapCanvasText(ctx, safeScore, size - 224, 2);
  let scoreY = scoreBoxY + (scoreLines.length > 1 ? 124 : 150);
  for (const line of scoreLines) {
    ctx.fillText(line, 112, scoreY);
    scoreY += 64;
  }

  // Alt Metrik Kutuları
  const metaY = scoreBoxY + 240;
  const colW = (size - 152 - 20) / 2;

  drawRoundedRect(ctx, 76, metaY, colW, 112, 18);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 18px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('ZORLUK (RPE)', 104, metaY + 42);
  ctx.fillStyle = '#FACC15';
  ctx.font = '800 38px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText(Number.isFinite(entry.rpe) ? `${entry.rpe} / 10` : '—', 104, metaY + 88);

  drawRoundedRect(ctx, 76 + colW + 20, metaY, colW, 112, 18);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 18px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('YÜK / NOT', 104 + colW + 20, metaY + 42);
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 24px "Inter", "Segoe UI", system-ui, sans-serif';
  const secondaryText = entry.usedWeightSummary || entry.notes || `${levelLabel} · ${rxLabel}`;
  const secLines = wrapCanvasText(ctx, secondaryText, colW - 56, 1);
  ctx.fillText(secLines[0] ?? 'Tamamlandı', 104 + colW + 20, metaY + 84);

  const filename = `hybrid-camp-wod-${slugifyFilenamePart(safeTitle)}.png`;
  return deliverCanvasPng(
    canvas,
    filename,
    `HYBRID CAMP — ${safeTitle}`,
    `${safeTitle}: ${safeScore} (${rxLabel})`
  );
}

export async function shareOrDownloadPrCard(params: {
  movementName: string;
  turkishSubtitle: string;
  oneRepMaxKg: number;
  unit: WeightUnit;
  updatedAt: string;
  note?: string;
}): Promise<ShareCardResult> {
  if (typeof document === 'undefined') {
    return { status: 'unsupported' };
  }

  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { status: 'unsupported' };

  const dateObj = new Date(params.updatedAt);
  const dateLabel = Number.isNaN(dateObj.getTime())
    ? new Date().toLocaleDateString('tr-TR')
    : dateObj.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });

  drawCardBackdrop(ctx, size, size);
  drawCardHeaderAndFooter(ctx, size, size, dateLabel);

  drawPill(
    ctx,
    76,
    200,
    'KİŞİSEL REKOR · 1RM PR',
    'rgba(234, 179, 8, 0.18)',
    'rgba(234, 179, 8, 0.65)',
    '#FACC15'
  );

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 74px "Barlow Condensed", "Segoe UI", system-ui, sans-serif';
  const nameLines = wrapCanvasText(
    ctx,
    params.movementName.toLocaleUpperCase('tr-TR'),
    size - 152,
    2
  );
  let y = 336;
  for (const line of nameLines) {
    ctx.fillText(line, 76, y);
    y += 78;
  }

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 28px "Inter", "Segoe UI", system-ui, sans-serif';
  ctx.fillText(params.turkishSubtitle, 76, y + 6);

  // Dev 1RM Rekor Kutusu
  const boxY = Math.max(460, y + 54);
  drawRoundedRect(ctx, 76, boxY, size - 152, 240, 24);
  ctx.fillStyle = 'rgba(234, 179, 8, 0.11)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(234, 179, 8, 0.6)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#FACC15';
  ctx.font = '700 22px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('1 TEKRAR MAKSİMUM (1RM)', 114, boxY + 56);

  const primaryWeight = formatWeightValue(params.oneRepMaxKg, params.unit);
  const altWeight =
    params.unit === 'kg'
      ? `${kgToLb(params.oneRepMaxKg)} lb`
      : `${Math.round(params.oneRepMaxKg * 2) / 2} kg`;

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 104px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText(primaryWeight, 114, boxY + 166);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 26px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText(`Karşılığı: ${altWeight}`, 114, boxY + 214);

  if (params.note) {
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 24px "Inter", "Segoe UI", system-ui, sans-serif';
    const noteLines = wrapCanvasText(ctx, `Not: ${params.note}`, size - 152, 2);
    let ny = boxY + 292;
    for (const line of noteLines) {
      ctx.fillText(line, 76, ny);
      ny += 34;
    }
  }

  const filename = `hybrid-camp-pr-${slugifyFilenamePart(params.movementName)}.png`;
  return deliverCanvasPng(
    canvas,
    filename,
    `HYBRID CAMP 1RM PR — ${params.movementName}`,
    `${params.movementName} 1RM PR: ${primaryWeight} (${altWeight})`
  );
}

export interface StravaShareCardParams {
  aspect: 'story' | 'square'; // 9:16 (1080x1920) veya 1:1 (1080x1080)
  title: string;
  date: string;
  athleteName?: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  metrics: { label: string; value: string; accent?: string }[];
  hrZoneInfo?: { zone: number; label: string; color: string; pct: number };
  footerNote?: string;
}

/**
 * Strava tarzı tek ekran özet paylaşım kartı (9:16 Hikaye veya 1:1 Kare Post).
 * Sporcunun kendi seçtiği metrikleri (skor, süre, nabız, kalori, mesafe, nefes)
 * HYBRID CAMP Çanakkale kimliğiyle tek görselde toplar.
 */
export async function shareOrDownloadStravaCard(
  params: StravaShareCardParams
): Promise<ShareCardResult> {
  const width = 1080;
  const height = params.aspect === 'story' ? 1920 : 1080;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { status: 'unsupported' };

  const parsedDate = new Date(params.date);
  const dateLabel = Number.isNaN(parsedDate.getTime())
    ? new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' })
    : parsedDate.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' });

  drawCardBackdrop(ctx, width, height);
  drawCardHeaderAndFooter(ctx, width, height, dateLabel);

  const isStory = params.aspect === 'story';
  const padX = 76;
  let y = isStory ? 260 : 214;

  // Tarih & Sporcu rozeti
  const headerPill = [
    params.athleteName?.trim() ? params.athleteName.trim().toLocaleUpperCase('tr-TR') : 'KİŞİSEL ÖZET',
    isStory ? '9:16 HİKAYE KARTI' : 'ANTRENMAN ÖZETİ',
  ]
    .filter(Boolean)
    .join('  •  ');

  ctx.fillStyle = '#EAB308';
  ctx.font = '700 22px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText(truncateToWidth(ctx, headerPill, width - padX * 2), padX, y);
  y += isStory ? 74 : 58;

  // Antrenman Başlığı
  ctx.fillStyle = '#F8FAFC';
  ctx.font = `800 ${isStory ? 74 : 58}px "Inter", "Segoe UI", system-ui, sans-serif`;
  const titleLines = wrapCanvasText(
    ctx,
    (params.title || 'HYBRID CAMP ANTRENMANI').toLocaleUpperCase('tr-TR'),
    width - padX * 2,
    2
  );
  for (const line of titleLines) {
    ctx.fillText(line, padX, y);
    y += isStory ? 84 : 66;
  }

  y += isStory ? 28 : 16;

  // Ana Öne Çıkan Metrik Kutusu (Strava Hero Stat)
  const heroH = isStory ? 250 : 196;
  drawRoundedRect(ctx, padX, y, width - padX * 2, heroH, 28);
  const heroGrad = ctx.createLinearGradient(padX, y, width - padX, y + heroH);
  heroGrad.addColorStop(0, 'rgba(255, 77, 28, 0.22)');
  heroGrad.addColorStop(1, 'rgba(234, 179, 8, 0.12)');
  ctx.fillStyle = heroGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 77, 28, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#FF7A52';
  ctx.font = '700 22px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText(params.primaryMetricLabel.toLocaleUpperCase('tr-TR'), padX + 38, y + 58);

  ctx.fillStyle = '#FFFFFF';
  const valLen = params.primaryMetricValue.length;
  const heroFontSize = valLen > 14 ? 54 : valLen > 9 ? 76 : isStory ? 112 : 92;
  ctx.font = `800 ${heroFontSize}px "JetBrains Mono", "Consolas", monospace`;
  ctx.fillText(
    truncateToWidth(ctx, params.primaryMetricValue, width - padX * 2 - 76),
    padX + 38,
    y + (isStory ? 186 : 152)
  );

  y += heroH + (isStory ? 38 : 26);

  // Seçilen Kişisel Metrikler Izgarası (2 sütun, en fazla 6 kutu)
  const visibleMetrics = params.metrics.slice(0, 6);
  if (visibleMetrics.length > 0) {
    const gap = 24;
    const cols = 2;
    const cardW = (width - padX * 2 - gap) / cols;
    const cardH = isStory ? 168 : 124;

    visibleMetrics.forEach((m, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = padX + col * (cardW + gap);
      const cy = y + row * (cardH + gap);

      drawRoundedRect(ctx, cx, cy, cardW, cardH, 22);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '700 20px "JetBrains Mono", "Consolas", monospace';
      ctx.fillText(truncateToWidth(ctx, m.label.toLocaleUpperCase('tr-TR'), cardW - 52), cx + 28, cy + 44);

      ctx.fillStyle = m.accent ?? '#F8FAFC';
      ctx.font = `800 ${isStory ? 52 : 42}px "JetBrains Mono", "Consolas", monospace`;
      ctx.fillText(
        truncateToWidth(ctx, m.value, cardW - 52),
        cx + 28,
        cy + (isStory ? 120 : 94)
      );
    });

    const totalRows = Math.ceil(visibleMetrics.length / cols);
    y += totalRows * cardH + (totalRows - 1) * gap + (isStory ? 38 : 24);
  }

  // Nabız Bölgesi Çubuğu (varsa ve alt imzanın üstüne sığıyorsa)
  if (params.hrZoneInfo && y + 120 < height - 150) {
    drawRoundedRect(ctx, padX, y, width - padX * 2, 114, 20);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '700 20px "JetBrains Mono", "Consolas", monospace';
    ctx.fillText(`NABIZ BÖLGESİ · ${params.hrZoneInfo.label.toLocaleUpperCase('tr-TR')}`, padX + 28, y + 44);

    ctx.fillStyle = params.hrZoneInfo.color;
    ctx.font = '800 22px "JetBrains Mono", "Consolas", monospace';
    const pctStr = `%${params.hrZoneInfo.pct} MAKS`;
    const pctW = ctx.measureText(pctStr).width;
    ctx.fillText(pctStr, width - padX - 28 - pctW, y + 44);

    // 5 segmentli bölge göstergesi
    const segGap = 10;
    const totalBarW = width - padX * 2 - 56;
    const segW = (totalBarW - segGap * 4) / 5;
    const zoneColors = ['#38BDF8', '#22C55E', '#EAB308', '#F97316', '#EF4444'];
    zoneColors.forEach((color, idx) => {
      const sx = padX + 28 + idx * (segW + segGap);
      drawRoundedRect(ctx, sx, y + 68, segW, 20, 10);
      ctx.fillStyle = idx < params.hrZoneInfo!.zone ? color : 'rgba(255,255,255,0.12)';
      ctx.fill();
    });
  }

  const suffix = params.aspect === 'story' ? 'story' : 'post';
  const filename = `hybrid-camp-${suffix}-${slugifyFilenamePart(params.title)}.png`;
  return deliverCanvasPng(
    canvas,
    filename,
    `HYBRID CAMP — ${params.title}`,
    `${params.title} · ${params.primaryMetricValue}`
  );
}
