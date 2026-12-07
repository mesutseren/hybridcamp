import type {
  CoachVideoOverride,
  CustomWod,
  EquipmentId,
  MobilityProgress,
  Movement,
  PersonalRecord,
  ProgramProgress,
  UserPreferences,
  WorkoutLogEntry,
} from '../types/training';
import { SAMPLE_YOUTUBE_DEMOS } from '../config/media';

const STORAGE_KEYS = {
  preferences: 'wodforge_v1_preferences',
  logs: 'wodforge_v1_logs',
  prs: 'wodforge_v1_prs',
  customWods: 'wodforge_v1_custom_wods',
  coachVideos: 'wodforge_v1_coach_videos',
  demosSeeded: 'wodforge_v1_demos_seeded',
  customMovements: 'wodforge_v1_custom_movements',
  programProgress: 'wodforge_v1_program_progress',
  mobilityProgress: 'wodforge_v1_mobility_progress',
} as const;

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

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage dolu veya kapalı ise sessizce geç
  }
}

/**
 * Repository Pattern:
 * Faz 1–2'de localStorage üzerinden çalışır; Faz 3'te aynı metot imzaları korunarak
 * bulut veritabanı (Supabase / PostgreSQL / D1) ile değiştirilebilir.
 */
export const storageRepository = {
  getPreferences(): UserPreferences {
    return {
      ...DEFAULT_PREFERENCES,
      ...safeRead<Partial<UserPreferences>>(STORAGE_KEYS.preferences, {}),
    };
  },

  savePreferences(prefs: UserPreferences): void {
    safeWrite(STORAGE_KEYS.preferences, prefs);
  },

  getLogs(): WorkoutLogEntry[] {
    return safeRead<WorkoutLogEntry[]>(STORAGE_KEYS.logs, []);
  },

  saveLogs(logs: WorkoutLogEntry[]): void {
    safeWrite(STORAGE_KEYS.logs, logs);
  },

  getPersonalRecords(): Record<string, PersonalRecord> {
    return safeRead<Record<string, PersonalRecord>>(STORAGE_KEYS.prs, {});
  },

  savePersonalRecords(prs: Record<string, PersonalRecord>): void {
    safeWrite(STORAGE_KEYS.prs, prs);
  },

  getCustomWods(): CustomWod[] {
    return safeRead<CustomWod[]>(STORAGE_KEYS.customWods, []);
  },

  saveCustomWods(wods: CustomWod[]): void {
    safeWrite(STORAGE_KEYS.customWods, wods);
  },

  getCoachVideos(): Record<string, CoachVideoOverride> {
    const existing = safeRead<Record<string, CoachVideoOverride>>(STORAGE_KEYS.coachVideos, {});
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
    return existing;
  },

  saveCoachVideos(videos: Record<string, CoachVideoOverride>): void {
    safeWrite(STORAGE_KEYS.coachVideos, videos);
  },

  getCustomMovements(): Movement[] {
    return safeRead<Movement[]>(STORAGE_KEYS.customMovements, []);
  },

  saveCustomMovements(movements: Movement[]): void {
    safeWrite(STORAGE_KEYS.customMovements, movements);
  },

  getProgramProgress(): ProgramProgress {
    return safeRead<ProgramProgress>(STORAGE_KEYS.programProgress, { completedDayIds: {} });
  },

  saveProgramProgress(progress: ProgramProgress): void {
    safeWrite(STORAGE_KEYS.programProgress, progress);
  },

  getMobilityProgress(): MobilityProgress {
    const raw = safeRead<Partial<MobilityProgress>>(STORAGE_KEYS.mobilityProgress, {});
    return {
      completedRoutineCounts: raw.completedRoutineCounts ?? {},
      lastCompletedAt: raw.lastCompletedAt ?? {},
    };
  },

  saveMobilityProgress(progress: MobilityProgress): void {
    safeWrite(STORAGE_KEYS.mobilityProgress, progress);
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

  importAllData(jsonString: string): { ok: boolean; error?: string } {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Geçersiz JSON formatı.' };
      }
      if (parsed.preferences) this.savePreferences({ ...DEFAULT_PREFERENCES, ...parsed.preferences });
      if (Array.isArray(parsed.logs)) this.saveLogs(parsed.logs);
      if (parsed.personalRecords && typeof parsed.personalRecords === 'object') {
        this.savePersonalRecords(parsed.personalRecords);
      }
      if (Array.isArray(parsed.customWods)) this.saveCustomWods(parsed.customWods);
      if (parsed.coachVideos && typeof parsed.coachVideos === 'object') {
        this.saveCoachVideos(parsed.coachVideos);
      }
      if (Array.isArray(parsed.customMovements)) {
        this.saveCustomMovements(parsed.customMovements);
      }
      if (parsed.programProgress && typeof parsed.programProgress === 'object') {
        this.saveProgramProgress(parsed.programProgress);
      }
      if (parsed.mobilityProgress && typeof parsed.mobilityProgress === 'object') {
        this.saveMobilityProgress({
          completedRoutineCounts: parsed.mobilityProgress.completedRoutineCounts ?? {},
          lastCompletedAt: parsed.mobilityProgress.lastCompletedAt ?? {},
        });
      }
      return { ok: true };
    } catch {
      return { ok: false, error: 'Dosya okunamadı. Lütfen geçerli bir HYBRID CAMP yedeği seçin.' };
    }
  },
};
