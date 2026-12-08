import type { MobilityCategory } from '../types/training';

export interface MobilitySummary {
  id: string;
  title: string;
  durationMin: number;
  category: MobilityCategory;
  relatedMovementIds: string[];
}

export const DEFAULT_COOLDOWN_ROUTINE_ID = 'mob-cooldown-full';
export const DEFAULT_RECOVERY_ROUTINE_ID = 'mob-recovery-day';

/**
 * src/data/mobility.ts dosyasını ana pakete çekmeden eşleştirme yapabilmek için
 * 6 yerleşik mobilite akışının hafif özet haritası.
 */
export const MOBILITY_SUMMARIES: MobilitySummary[] = [
  {
    id: 'mob-squat-hip',
    title: 'Squat & Kalça Açılış Akışı',
    durationMin: 6,
    category: 'warmup',
    relatedMovementIds: ['back-squat', 'front-squat', 'air-squat', 'goblet-squat'],
  },
  {
    id: 'mob-overhead-shoulder',
    title: 'Omuz, Torasik & Baş Üstü Hazırlık',
    durationMin: 7,
    category: 'warmup',
    relatedMovementIds: ['overhead-squat', 'thruster', 'power-snatch', 'push-press', 'hspu'],
  },
  {
    id: 'mob-posterior-back',
    title: 'Bel, Hamstring & Arka Zincir Aktivasyonu',
    durationMin: 6,
    category: 'warmup',
    relatedMovementIds: ['deadlift', 'romanian-deadlift', 'kettlebell-swing', 'clean-and-jerk'],
  },
  {
    id: 'mob-wrist-ankle',
    title: 'El Bileği & Ayak Bileği Özel Mobilitesi',
    durationMin: 5,
    category: 'joint_care',
    relatedMovementIds: ['front-squat', 'clean-and-jerk', 'push-up', 'double-under'],
  },
  {
    id: 'mob-cooldown-full',
    title: 'Antrenman Sonrası Tam Vücut Soğuma & Nefes',
    durationMin: 8,
    category: 'cooldown',
    relatedMovementIds: ['running', 'rowing', 'burpee', 'thruster'],
  },
  {
    id: 'mob-recovery-day',
    title: 'Dinlenme Günü Aktif Toparlanma Akışı',
    durationMin: 10,
    category: 'active_recovery',
    relatedMovementIds: ['back-squat', 'deadlift', 'running', 'assault-bike'],
  },
];

const SECONDARY_ZONE_HINTS: Record<string, string[]> = {
  'mob-squat-hip': [
    'walking-lunge',
    'pistol-squat',
    'box-jump',
    'wall-ball',
    'dumbbell-thruster',
    'assault-bike',
  ],
  'mob-overhead-shoulder': [
    'push-jerk',
    'dumbbell-thruster',
    'dumbbell-snatch',
    'turkish-get-up',
    'pull-up',
    'chest-to-bar',
    'bar-muscle-up',
    'ring-row',
    'ring-dip',
    'rope-climb',
    'toes-to-bar',
    'push-up',
  ],
  'mob-posterior-back': [
    'hang-power-clean',
    'sdhp',
    'farmers-carry',
    'rowing',
    'burpee',
    'hollow-hold',
    'plank-hold',
    'sit-up',
  ],
};

export function recommendMobilityForMovements(
  movementIds: string[],
  options?: { isRestDay?: boolean }
): { warmup: MobilitySummary; cooldown: MobilitySummary } {
  const uniqueIds = new Set(movementIds);
  const warmupCandidates = MOBILITY_SUMMARIES.filter(
    (item) => item.category === 'warmup' || item.category === 'joint_care'
  );

  let bestWarmup = MOBILITY_SUMMARIES[0];
  let bestScore = -1;

  for (const routine of warmupCandidates) {
    let score = 0;
    for (const id of routine.relatedMovementIds) {
      if (uniqueIds.has(id)) {
        score += routine.category === 'warmup' ? 3 : 2;
      }
    }
    const hints = SECONDARY_ZONE_HINTS[routine.id] ?? [];
    for (const id of hints) {
      if (uniqueIds.has(id)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestWarmup = routine;
    }
  }

  const cooldownId = options?.isRestDay
    ? DEFAULT_RECOVERY_ROUTINE_ID
    : DEFAULT_COOLDOWN_ROUTINE_ID;
  const cooldown =
    MOBILITY_SUMMARIES.find((item) => item.id === cooldownId) ?? MOBILITY_SUMMARIES[4];

  return { warmup: bestWarmup, cooldown };
}
