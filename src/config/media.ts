/**
 * Modüler Medya & Video Çözümleyici
 * Desteklenen kaynaklar:
 *  - Cloudflare R2 (Public / Custom Domain MP4: https://medya.alanadin.com/videos/thruster.mp4)
 *  - Cloudflare Stream (iframe veya HLS .m3u8)
 *  - YouTube (watch, youtu.be, shorts, embed)
 *  - Doğrudan MP4 / WebM / HLS URL'leri
 *
 * Video bulunamazsa veya yükleme hatası oluşursa oynatıcı otomatik olarak
 * temsili biyomekanik SVG animasyonuna geri döner.
 */

export type ResolvedMediaKind = 'youtube' | 'cloudflare_stream' | 'video_file';
export type VideoSourceOrigin = 'drawing' | 'sample_demo' | 'coach_approved';

export interface ResolvedVideoSource {
  kind: ResolvedMediaKind;
  src: string;
  isAutoFromBaseUrl: boolean;
  providerLabel: string;
  sourceOrigin: Exclude<VideoSourceOrigin, 'drawing'>;
}

/** Deneme amaçlı yerleşik yerel MP4 dosyaları (hoca onaylı çekim gelene kadar örnek video sayılır) */
export const SAMPLE_LOCAL_MP4_URLS: Record<string, string> = {
  thruster: './videos/thruster.mp4',
  'power-snatch': './videos/snatch.mp4',
  'hang-power-clean': './videos/hang_squat_clean.mp4',
};

/**
 * Bir hareketin video kaynağını 3 net sınıfa ayırır:
 * - 'drawing': Yalnızca temsili SVG çizim
 * - 'sample_demo': Tohumlanmış örnek YouTube demosu veya yerleşik deneme MP4
 * - 'coach_approved': Hocanın kendi eklediği / onayladığı video veya R2/CDN eşleşmesi
 */
export function classifyMovementVideoOrigin(params: {
  movementId?: string;
  overrideUrl?: string;
  overrideCoachNote?: string;
  defaultMediaUrl?: string;
  mediaBaseUrl?: string;
}): VideoSourceOrigin {
  const overrideTrimmed = params.overrideUrl?.trim() || '';
  const defaultTrimmed = params.defaultMediaUrl?.trim() || '';
  const effectiveUrl = overrideTrimmed || defaultTrimmed;
  const baseUrl = normalizeBaseUrl(params.mediaBaseUrl || ENV_MEDIA_BASE_URL);

  if (!effectiveUrl) {
    return baseUrl && params.movementId ? 'coach_approved' : 'drawing';
  }
  if (!isSafeVideoUrl(effectiveUrl)) {
    return baseUrl && params.movementId ? 'coach_approved' : 'drawing';
  }

  // Override yoksa ve yalnızca yerleşik deneme MP4'ü kullanılıyorsa örnek videodur
  if (!overrideTrimmed && params.movementId && SAMPLE_LOCAL_MP4_URLS[params.movementId] === defaultTrimmed) {
    return 'sample_demo';
  }

  // Tohumlanmış örnek YouTube URL'leri veya örnek demo notu taşıyan kayıtlar hoca onaylı sayılmaz
  const sampleYt = params.movementId ? SAMPLE_YOUTUBE_DEMOS[params.movementId]?.videoUrl : undefined;
  if (
    (sampleYt && effectiveUrl === sampleYt) ||
    Object.values(SAMPLE_YOUTUBE_DEMOS).some((d) => d.videoUrl === effectiveUrl) ||
    (params.overrideCoachNote && params.overrideCoachNote.trim().startsWith('Örnek YouTube Demo'))
  ) {
    return 'sample_demo';
  }

  return 'coach_approved';
}

/** .env üzerinden varsayılan R2/CDN taban adresi tanımlanabilir */
export const ENV_MEDIA_BASE_URL: string =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_MEDIA_BASE_URL === 'string'
    ? import.meta.env.VITE_MEDIA_BASE_URL.trim()
    : '') || '';

export function isSafeVideoUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Protocol-relative URL'leri (//evil.example/...) kesin reddet
  if (trimmed.startsWith('//')) return false;
  if (trimmed.startsWith('/') || trimmed.startsWith('./')) {
    return !trimmed.includes('..') && !trimmed.includes('\\');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function normalizeBaseUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed.startsWith('//')) return '';
  if (trimmed.startsWith('/')) {
    return !trimmed.includes('..') && !trimmed.includes('\\') ? trimmed : '';
  }
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return trimmed;
      }
    } catch {
      return '';
    }
  }
  return '';
}

function isValidYouTubeId(id: string | undefined): id is string {
  return Boolean(id && /^[a-zA-Z0-9_-]{6,20}$/.test(id));
}

export function parseYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return isValidYouTubeId(id) ? `https://www.youtube.com/embed/${encodeURIComponent(id)}` : null;
    }

    if (host === 'youtube.com' || host.endsWith('.youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.split('/')[2];
        return isValidYouTubeId(id) ? `https://www.youtube.com/embed/${encodeURIComponent(id)}` : null;
      }
      const v = parsed.searchParams.get('v') ?? undefined;
      if (isValidYouTubeId(v)) {
        return `https://www.youtube.com/embed/${encodeURIComponent(v)}`;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        return isValidYouTubeId(id) ? `https://www.youtube.com/embed/${encodeURIComponent(id)}` : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function parseCloudflareStreamEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();
    // https://iframe.videodelivery.net/<VIDEO_UID> veya https://customer-xxx.cloudflarestream.com/<UID>/iframe
    if (host === 'iframe.videodelivery.net' || host.endsWith('.cloudflarestream.com')) {
      if (parsed.pathname.endsWith('.m3u8')) {
        return null; // HLS akışı doğrudan video oynatıcıda çözümlenir
      }
      if (parsed.pathname.includes('/iframe') || host === 'iframe.videodelivery.net') {
        return url;
      }
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (segments.length === 1) {
        return `${parsed.origin}/${encodeURIComponent(segments[0])}/iframe`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Hareket için aktif video kaynağını öncelik sırasıyla çözer:
 * 1) Hareket bazlı özel videoUrl (Hoca Stüdyosu / CSV / JSON override)
 * 2) Hareket tanımındaki yerleşik media.videoUrl
 * 3) Cloudflare R2 / CDN taban adresi (`mediaBaseUrl` + `/<movementId>.mp4`)
 */
export function resolveMovementVideoSource(params: {
  movementId?: string;
  overrideUrl?: string;
  overrideCoachNote?: string;
  defaultMediaUrl?: string;
  mediaBaseUrl?: string;
}): ResolvedVideoSource | null {
  const rawExplicit = params.overrideUrl?.trim() || params.defaultMediaUrl?.trim() || '';
  const explicitUrl = rawExplicit && isSafeVideoUrl(rawExplicit) ? rawExplicit : '';
  const baseUrl = normalizeBaseUrl(params.mediaBaseUrl || ENV_MEDIA_BASE_URL);

  const candidate =
    explicitUrl || (baseUrl && params.movementId ? `${baseUrl}/${params.movementId}.mp4` : '');
  if (!candidate || !isSafeVideoUrl(candidate)) return null;

  const isAutoFromBaseUrl = !explicitUrl && Boolean(baseUrl);
  const origin = classifyMovementVideoOrigin(params);
  const sourceOrigin: Exclude<VideoSourceOrigin, 'drawing'> =
    origin === 'sample_demo' ? 'sample_demo' : 'coach_approved';

  const yt = parseYouTubeEmbedUrl(candidate);
  if (yt) {
    return {
      kind: 'youtube',
      src: yt,
      isAutoFromBaseUrl,
      providerLabel: sourceOrigin === 'sample_demo' ? 'Örnek Video (YouTube)' : 'Hoca Onaylı (YouTube)',
      sourceOrigin,
    };
  }

  const cfStream = parseCloudflareStreamEmbedUrl(candidate);
  if (cfStream) {
    return {
      kind: 'cloudflare_stream',
      src: cfStream,
      isAutoFromBaseUrl,
      providerLabel: 'Hoca Onaylı (Cloudflare Stream)',
      sourceOrigin,
    };
  }

  const isHls = candidate.toLowerCase().includes('.m3u8');
  return {
    kind: 'video_file',
    src: candidate,
    isAutoFromBaseUrl,
    providerLabel: isHls
      ? 'Hoca Onaylı (HLS)'
      : isAutoFromBaseUrl
        ? 'Hoca Onaylı (R2 / CDN)'
        : sourceOrigin === 'sample_demo'
          ? 'Örnek Video (Deneme MP4)'
          : 'Hoca Onaylı (MP4)',
    sourceOrigin,
  };
}

/**
 * Yerleşik örnek MP4 videolarıyla değiştirilmiş eski YouTube demo URL'leri.
 * Daha önce siteyi ziyaret eden cihazların localStorage'ındaki yalnızca bu eski
 * tohumlanmış YouTube kayıtları temizlenir; kullanıcının kendi eklediği URL'lere dokunulmaz.
 */
export const REPLACED_YOUTUBE_DEMO_URLS: Record<string, string> = {
  thruster: 'https://www.youtube.com/watch?v=z0PGxb8BSq8',
  'power-snatch': 'https://www.youtube.com/watch?v=ydHHsju1-Nc',
};

/**
 * Antrenör değerlendirmesi ve ilk kurulum için doğrulanmış örnek YouTube teknik demoları.
 * Hoca Stüdyosu'ndan tek tıkla yüklenebilir, kendi videolarınla değiştirilebilir veya temizlenebilir.
 */
export const SAMPLE_YOUTUBE_DEMOS: Record<string, { videoUrl: string; coachNote: string }> = {
  'back-squat': {
    videoUrl: 'https://www.youtube.com/watch?v=Akd5xmZlsvg',
    coachNote: 'Örnek YouTube Demo (Back Squat Teknik — Kendi videonla değiştirebilirsin)',
  },
  'front-squat': {
    videoUrl: 'https://www.youtube.com/watch?v=Q1R0_CbgHpc',
    coachNote: 'Örnek YouTube Demo (Front Squat Teknik — Kendi videonla değiştirebilirsin)',
  },
  deadlift: {
    videoUrl: 'https://www.youtube.com/watch?v=S5JSZKURFPo',
    coachNote: 'Örnek YouTube Demo (Barbell Deadlift Teknik — Kendi videonla değiştirebilirsin)',
  },
  'clean-and-jerk': {
    videoUrl: 'https://www.youtube.com/watch?v=jiYPejuiNck',
    coachNote: 'Örnek YouTube Demo (Clean & Jerk Teknik — Kendi videonla değiştirebilirsin)',
  },
  'kettlebell-swing': {
    videoUrl: 'https://www.youtube.com/watch?v=kuZPzr_eldA',
    coachNote: 'Örnek YouTube Demo (Kettlebell Swing Teknik — Kendi videonla değiştirebilirsin)',
  },
  'wall-ball': {
    videoUrl: 'https://www.youtube.com/watch?v=t3-CS4e4mus',
    coachNote: 'Örnek YouTube Demo (Wall Ball Teknik — Kendi videonla değiştirebilirsin)',
  },
  'pull-up': {
    videoUrl: 'https://www.youtube.com/watch?v=ZaUpiPveFCU',
    coachNote: 'Örnek YouTube Demo (Pull-Up Mekanik — Kendi videonla değiştirebilirsin)',
  },
  burpee: {
    videoUrl: 'https://www.youtube.com/watch?v=u1floBsMZNs',
    coachNote: 'Örnek YouTube Demo (Burpee Teknik — Kendi videonla değiştirebilirsin)',
  },
  'box-jump': {
    videoUrl: 'https://www.youtube.com/watch?v=G-bxQY57mKc',
    coachNote: 'Örnek YouTube Demo (Box Jump Teknik — Kendi videonla değiştirebilirsin)',
  },
  rowing: {
    videoUrl: 'https://www.youtube.com/watch?v=QPvYrfyGHi8',
    coachNote: 'Örnek YouTube Demo (Concept2 Kürek Tekniği — Kendi videonla değiştirebilirsin)',
  },
};

export function buildYouTubeSearchUrl(movementName: string): string {
  const query = `${movementName} proper form technique demo`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
