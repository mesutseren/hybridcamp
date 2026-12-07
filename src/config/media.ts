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

export interface ResolvedVideoSource {
  kind: ResolvedMediaKind;
  src: string;
  isAutoFromBaseUrl: boolean;
  providerLabel: string;
}

/** .env üzerinden varsayılan R2/CDN taban adresi tanımlanabilir */
export const ENV_MEDIA_BASE_URL: string =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_MEDIA_BASE_URL === 'string'
    ? import.meta.env.VITE_MEDIA_BASE_URL.trim()
    : '') || '';

export function normalizeBaseUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/')) {
    return trimmed;
  }
  return '';
}

export function parseYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) return url;
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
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
        return `${parsed.origin}/${segments[0]}/iframe`;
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
  defaultMediaUrl?: string;
  mediaBaseUrl?: string;
}): ResolvedVideoSource | null {
  const explicitUrl = params.overrideUrl?.trim() || params.defaultMediaUrl?.trim() || '';
  const baseUrl = normalizeBaseUrl(params.mediaBaseUrl || ENV_MEDIA_BASE_URL);

  const candidate =
    explicitUrl || (baseUrl && params.movementId ? `${baseUrl}/${params.movementId}.mp4` : '');
  if (!candidate) return null;

  const isAutoFromBaseUrl = !explicitUrl && Boolean(baseUrl);

  const yt = parseYouTubeEmbedUrl(candidate);
  if (yt) {
    return {
      kind: 'youtube',
      src: yt,
      isAutoFromBaseUrl,
      providerLabel: 'YouTube',
    };
  }

  const cfStream = parseCloudflareStreamEmbedUrl(candidate);
  if (cfStream) {
    return {
      kind: 'cloudflare_stream',
      src: cfStream,
      isAutoFromBaseUrl,
      providerLabel: 'Cloudflare Stream',
    };
  }

  const isHls = candidate.toLowerCase().includes('.m3u8');
  return {
    kind: 'video_file',
    src: candidate,
    isAutoFromBaseUrl,
    providerLabel: isHls
      ? 'HLS Akışı'
      : isAutoFromBaseUrl
        ? 'Cloudflare R2 / CDN'
        : 'MP4 Video',
  };
}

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
  thruster: {
    videoUrl: 'https://www.youtube.com/watch?v=z0PGxb8BSq8',
    coachNote: 'Örnek YouTube Demo (Barbell Thruster Teknik — Kendi videonla değiştirebilirsin)',
  },
  'clean-and-jerk': {
    videoUrl: 'https://www.youtube.com/watch?v=jiYPejuiNck',
    coachNote: 'Örnek YouTube Demo (Clean & Jerk Teknik — Kendi videonla değiştirebilirsin)',
  },
  'power-snatch': {
    videoUrl: 'https://www.youtube.com/watch?v=ydHHsju1-Nc',
    coachNote: 'Örnek YouTube Demo (Power Snatch Teknik — Kendi videonla değiştirebilirsin)',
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
