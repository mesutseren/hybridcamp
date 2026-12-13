import type {
  CoachVideoOverride,
  CustomWod,
  EquipmentId,
  MobilityProgress,
  Movement,
  PersonalBiometricEntry,
  PersonalRecord,
  PersonalRecordHistoryEntry,
  ProgramProgress,
  UserPreferences,
  WorkoutLogEntry,
} from '../types/training';
import {
  isSafeVideoUrl,
  normalizeBaseUrl,
  REPLACED_YOUTUBE_DEMO_URLS,
  SAMPLE_YOUTUBE_DEMOS,
} from '../config/media';

const STORAGE_KEYS = {
  preferences: 'hybridcamp_app_v1_preferences',
  logs: 'hybridcamp_app_v1_logs',
  prs: 'hybridcamp_app_v1_prs',
  customWods: 'hybridcamp_app_v1_custom_wods',
  coachVideos: 'hybridcamp_app_v1_coach_videos',
  demosSeeded: 'hybridcamp_app_v1_demos_seeded',
  customMovements: 'hybridcamp_app_v1_custom_movements',
  programProgress: 'hybridcamp_app_v1_program_progress',
  mobilityProgress: 'hybridcamp_app_v1_mobility_progress',
  /** Yalnızca sporcunun kendi cihazında tutulan kişisel sensör / biyometrik verileri */
  personalBiometrics: 'hybridcamp_app_v1_personal_biometrics',
} as const;

const FORBIDDEN_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_PR_HISTORY_ENTRIES = 50;

const VALID_BACKUP_KEYS = [
  'preferences',
  'logs',
  'personalRecords',
  'prs',
  'customWods',
  'coachVideos',
  'customMovements',
  'programProgress',
  'mobilityProgress',
  'mobilityDone',
  'mediaBaseUrl',
] as const;

export const DEFAULT_EQUIPMENT: EquipmentId[] = [
  'bodyweight',
  'barbell',
  'dumbbell',
  'kettlebell',
  'pullup_bar',
  'box',
  'jump_rope',
  'wall_ball',
  'rower',
  'rings',
  'bike',
  'rope',
];

export const DEFAULT_PREFERENCES: UserPreferences = {
  level: 'intermediate',
  gender: 'male',
  unit: 'kg',
  theme: 'dark',
  soundEnabled: true,
  ownedEquipment: DEFAULT_EQUIPMENT,
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function sanitizePlainObject<T = unknown>(source: Record<string, unknown>): Record<string, T> {
  const result: Record<string, T> = {};
  for (const [key, val] of Object.entries(source)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
    result[key] = val as T;
  }
  return result;
}

function sanitizePersonalRecordHistory(raw: unknown): PersonalRecordHistoryEntry[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const cleaned: PersonalRecordHistoryEntry[] = [];
  for (const item of raw) {
    if (!isPlainObject(item)) continue;
    const kg = item.kg;
    const date = item.date;
    if (typeof kg !== 'number' || !Number.isFinite(kg) || kg <= 0) continue;
    if (typeof date !== 'string' || !date.trim()) continue;
    cleaned.push({ kg, date: date.trim() });
  }
  if (cleaned.length === 0) return undefined;
  return cleaned.slice(-MAX_PR_HISTORY_ENTRIES);
}

function sanitizePersonalRecords(raw: Record<string, unknown>): Record<string, PersonalRecord> {
  const clean: Record<string, PersonalRecord> = {};
  const nowIso = new Date().toISOString();
  for (const [key, val] of Object.entries(raw)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key) || !isPlainObject(val)) continue;
    const oneRepMaxKg = val.oneRepMaxKg;
    if (typeof oneRepMaxKg !== 'number' || !Number.isFinite(oneRepMaxKg) || oneRepMaxKg <= 0) {
      continue;
    }
    const movementId =
      typeof val.movementId === 'string' && val.movementId.trim() ? val.movementId.trim() : key;
    const updatedAt =
      typeof val.updatedAt === 'string' && val.updatedAt.trim() ? val.updatedAt.trim() : nowIso;
    const note = typeof val.note === 'string' && val.note.trim() ? val.note.trim() : undefined;
    const history = sanitizePersonalRecordHistory(val.history);
    const record: PersonalRecord = {
      movementId,
      oneRepMaxKg,
      updatedAt,
      ...(note ? { note } : {}),
      ...(history ? { history } : {}),
    };
    clean[key] = record;
  }
  return clean;
}

function sanitizeCoachVideos(raw: Record<string, unknown>): Record<string, CoachVideoOverride> {
  const clean: Record<string, CoachVideoOverride> = {};
  const nowIso = new Date().toISOString();
  for (const [key, val] of Object.entries(raw)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key) || !isPlainObject(val)) continue;
    const videoUrl = typeof val.videoUrl === 'string' ? val.videoUrl.trim() : '';
    if (!videoUrl || !isSafeVideoUrl(videoUrl)) continue;
    clean[key] = {
      videoUrl,
      coachNote: typeof val.coachNote === 'string' && val.coachNote.trim() ? val.coachNote.trim() : undefined,
      updatedAt:
        typeof val.updatedAt === 'string' && val.updatedAt.trim() ? val.updatedAt.trim() : nowIso,
    };
  }
  return clean;
}

function sanitizeCustomMovements(rawList: unknown[]): Movement[] {
  const result: Movement[] = [];
  for (const item of rawList) {
    if (!isPlainObject(item)) continue;
    if (typeof item.id !== 'string' || !item.id.trim() || typeof item.name !== 'string' || !item.name.trim()) {
      continue;
    }
    const cleanItem = sanitizePlainObject(item) as unknown as Movement;
    if (isPlainObject(cleanItem.media)) {
      const media = sanitizePlainObject(cleanItem.media as unknown as Record<string, unknown>);
      if (typeof media.videoUrl === 'string' && !isSafeVideoUrl(media.videoUrl)) {
        delete media.videoUrl;
      }
      if (typeof media.sideAngleVideoUrl === 'string' && !isSafeVideoUrl(media.sideAngleVideoUrl)) {
        delete media.sideAngleVideoUrl;
      }
      cleanItem.media = media as unknown as Movement['media'];
    }
    result.push({ ...cleanItem, isCustom: true });
  }
  return result;
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('hybridcamp-storage-error', {
          detail: {
            message:
              'Depolama alanı doldu veya yazılamıyor. Lütfen yedek alıp eski kayıtları temizleyin.',
          },
        })
      );
    }
    return false;
  }
}

/**
 * Repository Pattern:
 * Faz 1–2'de localStorage üzerinden çalışır; Faz 3'te aynı metot imzaları korunarak
 * bulut veritabanı (Supabase / PostgreSQL / D1) ile değiştirilebilir.
 */
export const storageRepository = {
  getPreferences(): UserPreferences {
    const stored = safeRead<unknown>(STORAGE_KEYS.preferences, {});
    const safePrefs = isPlainObject(stored)
      ? (sanitizePlainObject(stored) as Partial<UserPreferences>)
      : {};
    const merged: UserPreferences = {
      ...DEFAULT_PREFERENCES,
      ...safePrefs,
    };
    if (merged.mediaBaseUrl) {
      const normalized = normalizeBaseUrl(merged.mediaBaseUrl);
      merged.mediaBaseUrl = normalized || undefined;
    }
    return merged;
  },

  savePreferences(prefs: UserPreferences): boolean {
    const cleanPrefs: UserPreferences = {
      ...prefs,
      mediaBaseUrl: prefs.mediaBaseUrl ? normalizeBaseUrl(prefs.mediaBaseUrl) || undefined : undefined,
    };
    return safeWrite(STORAGE_KEYS.preferences, cleanPrefs);
  },

  getLogs(): WorkoutLogEntry[] {
    const raw = safeRead<unknown>(STORAGE_KEYS.logs, []);
    return Array.isArray(raw) ? (raw as WorkoutLogEntry[]) : [];
  },

  saveLogs(logs: WorkoutLogEntry[]): boolean {
    return safeWrite(STORAGE_KEYS.logs, logs);
  },

  getPersonalRecords(): Record<string, PersonalRecord> {
    const raw = safeRead<unknown>(STORAGE_KEYS.prs, {});
    return isPlainObject(raw) ? sanitizePersonalRecords(raw) : {};
  },

  savePersonalRecords(prs: Record<string, PersonalRecord>): boolean {
    const clean = isPlainObject(prs)
      ? sanitizePersonalRecords(prs as unknown as Record<string, unknown>)
      : {};
    return safeWrite(STORAGE_KEYS.prs, clean);
  },

  getCustomWods(): CustomWod[] {
    const raw = safeRead<unknown>(STORAGE_KEYS.customWods, []);
    return Array.isArray(raw) ? (raw as CustomWod[]) : [];
  },

  saveCustomWods(wods: CustomWod[]): boolean {
    return safeWrite(STORAGE_KEYS.customWods, wods);
  },

  getCoachVideos(): Record<string, CoachVideoOverride> {
    const existingRaw = safeRead<unknown>(STORAGE_KEYS.coachVideos, {});
    const existing = isPlainObject(existingRaw) ? sanitizeCoachVideos(existingRaw) : {};
    const seeded = safeRead<boolean>(STORAGE_KEYS.demosSeeded, false);
    if (!seeded && Object.keys(existing).length === 0) {
      const now = new Date().toISOString();
      const initial: Record<string, CoachVideoOverride> = {};
      for (const [id, demo] of Object.entries(SAMPLE_YOUTUBE_DEMOS)) {
        initial[id] = {
          videoUrl: demo.videoUrl,
          coachNote: demo.coachNote,
          updatedAt: now,
        };
      }
      safeWrite(STORAGE_KEYS.coachVideos, initial);
      safeWrite(STORAGE_KEYS.demosSeeded, true);
      return initial;
    }

    // Yerleşik yerel MP4 videolara geçirilen hareketlerde yalnızca eski tohumlanmış YouTube demosunu temizle
    let migrated = false;
    const cleaned: Record<string, CoachVideoOverride> = { ...existing };
    for (const [id, oldDemoUrl] of Object.entries(REPLACED_YOUTUBE_DEMO_URLS)) {
      if (cleaned[id]?.videoUrl === oldDemoUrl) {
        delete cleaned[id];
        migrated = true;
      }
    }
    if (migrated) {
      safeWrite(STORAGE_KEYS.coachVideos, cleaned);
      return cleaned;
    }
    return existing;
  },

  saveCoachVideos(videos: Record<string, CoachVideoOverride>): boolean {
    return safeWrite(STORAGE_KEYS.coachVideos, videos);
  },

  getCustomMovements(): Movement[] {
    const raw = safeRead<unknown>(STORAGE_KEYS.customMovements, []);
    return Array.isArray(raw) ? (raw as Movement[]) : [];
  },

  saveCustomMovements(movements: Movement[]): boolean {
    return safeWrite(STORAGE_KEYS.customMovements, movements);
  },

  getProgramProgress(): ProgramProgress {
    const raw = safeRead<unknown>(STORAGE_KEYS.programProgress, {});
    const completedDayIds =
      isPlainObject(raw) && isPlainObject(raw.completedDayIds)
        ? sanitizePlainObject<string>(raw.completedDayIds)
        : {};
    return { completedDayIds };
  },

  saveProgramProgress(progress: ProgramProgress): boolean {
    return safeWrite(STORAGE_KEYS.programProgress, {
      completedDayIds: isPlainObject(progress?.completedDayIds)
        ? sanitizePlainObject<string>(progress.completedDayIds)
        : {},
    });
  },

  getMobilityProgress(): MobilityProgress {
    const raw = safeRead<unknown>(STORAGE_KEYS.mobilityProgress, {});
    if (!isPlainObject(raw)) {
      return { completedRoutineCounts: {}, lastCompletedAt: {} };
    }
    return {
      completedRoutineCounts: isPlainObject(raw.completedRoutineCounts)
        ? sanitizePlainObject<number>(raw.completedRoutineCounts)
        : {},
      lastCompletedAt: isPlainObject(raw.lastCompletedAt)
        ? sanitizePlainObject<string>(raw.lastCompletedAt)
        : {},
    };
  },

  saveMobilityProgress(progress: MobilityProgress): boolean {
    return safeWrite(STORAGE_KEYS.mobilityProgress, progress);
  },

  /** Yalnızca bu cihazda saklanan kişisel akıllı saat / göğüs kemeri ölçümleri (sunucuya veya antrenöre gönderilmez) */
  getPersonalBiometrics(): PersonalBiometricEntry[] {
    const raw = safeRead<unknown>(STORAGE_KEYS.personalBiometrics, []);
    if (!Array.isArray(raw)) return [];
    const out: PersonalBiometricEntry[] = [];
    for (const item of raw) {
      if (!isPlainObject(item)) continue;
      if (typeof item.id !== 'string' || typeof item.date !== 'string' || typeof item.title !== 'string') {
        continue;
      }
      const clean = sanitizePlainObject(item) as unknown as PersonalBiometricEntry;
      out.push(clean);
    }
    return out;
  },

  savePersonalBiometrics(entries: PersonalBiometricEntry[]): boolean {
    return safeWrite(STORAGE_KEYS.personalBiometrics, entries.slice(0, 300));
  },

  clearPersonalBiometrics(): boolean {
    return safeWrite(STORAGE_KEYS.personalBiometrics, []);
  },

  exportAllData(): string {
    const payload = {
      app: 'HYBRID CAMP',
      schemaVersion: 3,
      exportedAt: new Date().toISOString(),
      preferences: this.getPreferences(),
      logs: this.getLogs(),
      personalRecords: this.getPersonalRecords(),
      customWods: this.getCustomWods(),
      coachVideos: this.getCoachVideos(),
      customMovements: this.getCustomMovements(),
      programProgress: this.getProgramProgress(),
      mobilityProgress: this.getMobilityProgress(),
    };
    return JSON.stringify(payload, null, 2);
  },

  importAllData(jsonString: string): { ok: boolean; error?: string; message?: string } {
    try {
      const parsed: unknown = JSON.parse(jsonString);
      if (!isPlainObject(parsed)) {
        const msg = 'Geçersiz JSON formatı.';
        return { ok: false, error: msg, message: msg };
      }

      const hasKnownKey = VALID_BACKUP_KEYS.some((key) => key in parsed);
      if (!hasKnownKey) {
        const msg = 'Geçerli bir HYBRID CAMP yedek dosyası bulunamadı.';
        return { ok: false, error: msg, message: msg };
      }

      if (isPlainObject(parsed.preferences)) {
        const cleanPrefs = sanitizePlainObject(parsed.preferences) as Partial<UserPreferences>;
        const rawMediaBase =
          typeof cleanPrefs.mediaBaseUrl === 'string'
            ? cleanPrefs.mediaBaseUrl
            : typeof parsed.mediaBaseUrl === 'string'
              ? parsed.mediaBaseUrl
              : undefined;
        this.savePreferences({
          ...DEFAULT_PREFERENCES,
          ...cleanPrefs,
          mediaBaseUrl: rawMediaBase ? normalizeBaseUrl(rawMediaBase) || undefined : undefined,
        });
      } else if (typeof parsed.mediaBaseUrl === 'string') {
        const normalized = normalizeBaseUrl(parsed.mediaBaseUrl);
        if (normalized) {
          this.savePreferences({ ...this.getPreferences(), mediaBaseUrl: normalized });
        }
      }

      if (Array.isArray(parsed.logs)) {
        this.saveLogs(parsed.logs.filter((entry) => isPlainObject(entry)) as unknown as WorkoutLogEntry[]);
      }

      const rawPrs = isPlainObject(parsed.personalRecords)
        ? parsed.personalRecords
        : isPlainObject(parsed.prs)
          ? parsed.prs
          : null;
      if (rawPrs) {
        this.savePersonalRecords(sanitizePersonalRecords(rawPrs));
      }

      if (Array.isArray(parsed.customWods)) {
        this.saveCustomWods(
          parsed.customWods.filter((wod) => isPlainObject(wod)) as unknown as CustomWod[]
        );
      }

      if (isPlainObject(parsed.coachVideos)) {
        this.saveCoachVideos(sanitizeCoachVideos(parsed.coachVideos));
      }

      if (Array.isArray(parsed.customMovements)) {
        this.saveCustomMovements(sanitizeCustomMovements(parsed.customMovements));
      }

      if (isPlainObject(parsed.programProgress)) {
        const completedDayIds = isPlainObject(parsed.programProgress.completedDayIds)
          ? sanitizePlainObject<string>(parsed.programProgress.completedDayIds)
          : {};
        this.saveProgramProgress({ completedDayIds });
      }

      const rawMobility = isPlainObject(parsed.mobilityProgress)
        ? parsed.mobilityProgress
        : isPlainObject(parsed.mobilityDone)
          ? parsed.mobilityDone
          : null;
      if (rawMobility) {
        this.saveMobilityProgress({
          completedRoutineCounts: isPlainObject(rawMobility.completedRoutineCounts)
            ? sanitizePlainObject<number>(rawMobility.completedRoutineCounts)
            : {},
          lastCompletedAt: isPlainObject(rawMobility.lastCompletedAt)
            ? sanitizePlainObject<string>(rawMobility.lastCompletedAt)
            : {},
        });
      }

      return { ok: true };
    } catch {
      const msg = 'Dosya okunamadı. Lütfen geçerli bir HYBRID CAMP yedeği seçin.';
      return { ok: false, error: msg, message: msg };
    }
  },
};
