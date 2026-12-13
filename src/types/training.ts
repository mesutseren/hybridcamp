export type Level = 'beginner' | 'intermediate' | 'experienced' | 'expert';

export type Modality = 'weightlifting' | 'gymnastics' | 'monostructural';

export type EquipmentId =
  | 'bodyweight'
  | 'barbell'
  | 'dumbbell'
  | 'kettlebell'
  | 'pullup_bar'
  | 'box'
  | 'jump_rope'
  | 'wall_ball'
  | 'rower'
  | 'rings'
  | 'bike'
  | 'rope'
  | 'resistance_band';

export type SensitivityTag = 'knee_friendly' | 'shoulder_friendly' | 'back_friendly';

export type WodFormat =
  | 'for_time'
  | 'amrap'
  | 'emom'
  | 'tabata'
  | 'rounds_with_rest'
  | 'chipper'
  | 'strength';

export type GenderPreset = 'male' | 'female';
export type WeightUnit = 'kg' | 'lb';
export type ThemeMode = 'dark' | 'light';

export interface MovementStep {
  phase: string;
  instruction: string;
}

export interface MovementFault {
  fault: string;
  fix: string;
}

export interface VideoChapter {
  timeSec: number;
  label: string;
}

export interface MovementMedia {
  /** Yerleşik temsili vektör animasyon anahtarı (her zaman yedek olarak çalışır) */
  animationKey: string;
  /** Faz isimleri — animasyon döngüsünde altta gösterilir */
  animationPhases: [string, string, string];
  /** Hoca videosu eklendiğinde otomatik devreye girer (MP4/WebM veya YouTube linki) */
  videoUrl?: string;
  sideAngleVideoUrl?: string;
  coachNote?: string;
  chapters?: VideoChapter[];
}

export interface MovementLevelGuide {
  variationName: string;
  suggestedWeightKg?: { male: number; female: number };
  repRange: string;
  recommendedSets: string;
  recommendedRestSec: number;
  notes: string;
}

export interface MovementSubstitution {
  reason: string;
  alternativeMovementId?: string;
  note: string;
}

export interface Movement {
  id: string;
  name: string;
  turkishSubtitle: string;
  modality: Modality;
  difficultyBase: Level;
  equipment: EquipmentId[];
  primaryMuscles: string[];
  secondaryMuscles: string[];
  /** Hangi hassasiyetler için görece güvenli / düşük etkili */
  sensitivitySafe: SensitivityTag[];
  summary: string;
  steps: MovementStep[];
  cues: string[];
  commonFaults: MovementFault[];
  media: MovementMedia;
  levelGuide: Record<Level, MovementLevelGuide>;
  substitutions: MovementSubstitution[];
  /** 1RM takibi anlamlı olan temel halter/güç hareketleri */
  trackOneRepMax?: boolean;
  /** Hoca Stüdyosu veya CSV/JSON ile eklenen özel hareket */
  isCustom?: boolean;
}

export interface ExercisePrescription {
  sets?: number;
  reps: string;
  weightKg?: {
    male?: number;
    female?: number;
    percent1RM?: number;
    label?: string;
  };
  restSec?: number;
  variationOverride?: string;
  note?: string;
}

export interface BlockExercise {
  movementId: string;
  byLevel: Record<Level, ExercisePrescription>;
}

export interface WorkoutBlock {
  id: string;
  type: 'warmup' | 'strength' | 'metcon' | 'cooldown';
  format: WodFormat;
  title: string;
  titleByLevel?: Partial<Record<Level, string>>;
  subtitle?: string;
  durationSec?: number;
  timeCapSec?: number;
  rounds?: number;
  workSec?: number;
  intervalSec?: number;
  restBetweenSetsSec?: number;
  restBetweenMovementsSec?: number;
  restBetweenRoundsSec?: number;
  instructions: string;
  instructionsByLevel?: Partial<Record<Level, string>>;
  exercises: BlockExercise[];
}

export interface Workout {
  id: string;
  title: string;
  category: 'benchmark' | 'daily_wod' | 'strength_metcon' | 'home_minimal' | 'engine';
  benchmarkGroup?: 'The Girls' | 'Hero' | 'Classic';
  primaryFormat: WodFormat;
  estimatedMinutes: number;
  equipment: EquipmentId[];
  equipmentByLevel?: Partial<Record<Level, EquipmentId[]>>;
  focus: string;
  description: string;
  coachStrategy: string;
  blocks: WorkoutBlock[];
  isCustom?: boolean;
}

export interface CustomWodExercise {
  movementId: string;
  sets: number;
  reps: string;
  weightKg?: number;
  restAfterSec: number;
  note?: string;
}

export interface CustomWod {
  id: string;
  title: string;
  level: Level;
  format: WodFormat;
  durationSec?: number;
  rounds?: number;
  workSec?: number;
  restBetweenRoundsSec: number;
  restBetweenMovementsSec: number;
  notes: string;
  exercises: CustomWodExercise[];
  createdAt: string;
}

export interface WorkoutLogEntry {
  id: string;
  workoutId: string;
  workoutTitle: string;
  date: string;
  level: Level;
  format: WodFormat;
  score: string;
  durationSec?: number;
  usedWeightSummary?: string;
  rxStatus: 'rx' | 'scaled' | 'rx_plus';
  rpe: number; // 1-10
  notes?: string;
  /** Cihaz depolamasına yazılamadıysa yalnızca oturumda hata/tekrar dene işareti */
  persistFailed?: boolean;
}

export interface PersonalRecordHistoryEntry {
  kg: number;
  date: string;
}

export interface PersonalRecord {
  movementId: string;
  oneRepMaxKg: number;
  updatedAt: string;
  note?: string;
  history?: PersonalRecordHistoryEntry[];
}

export interface CoachVideoOverride {
  videoUrl: string;
  coachNote?: string;
  updatedAt: string;
}

export interface PersonalBiometricEntry {
  id: string;
  date: string;
  title: string;
  durationMin?: number;
  avgHr?: number;
  maxHr?: number;
  breathScore?: number; // 1-10 nefes / efor konforu
  calories?: number;
  distanceKm?: number;
  scoreSummary?: string;
  source: 'manual' | 'bluetooth_hr' | 'gpx_tcx_import';
  deviceName?: string;
  notes?: string;
}

export interface UserPreferences {
  level: Level;
  gender: GenderPreset;
  unit: WeightUnit;
  theme: ThemeMode;
  soundEnabled: boolean;
  ownedEquipment: EquipmentId[];
  /** Cloudflare R2 / CDN taban video URL'si (örn. https://medya.alanadin.com/videos) */
  mediaBaseUrl?: string;
  /** İsteğe bağlı sporcu adı (yalnızca bu cihazda ve paylaşım kartında kullanılır) */
  athleteName?: string;
  /** Kişisel maksimum nabız referansı (HR bölgeleri için, varsayılan 190) */
  maxHr?: number;
}

export interface TimerPresetPayload {
  title: string;
  format: WodFormat;
  durationSec?: number;
  timeCapSec?: number;
  rounds?: number;
  workSec?: number;
  restSec?: number;
  restBetweenSetsSec?: number;
  restBetweenMovementsSec?: number;
  intervalSec?: number;
  movementSummary?: {
    name: string;
    reps: string;
    weightText?: string;
    restSec?: number;
    sets?: number;
  }[];
  sourceWorkoutId?: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  turkishTitle: string;
  category: 'format' | 'scoring' | 'technique' | 'equipment';
  shortDefinition: string;
  detailedExplanation: string;
  example?: string;
}

export interface ProgramDay {
  id: string;
  dayNumber: number; // 1-7
  dayLabel: string;  // Örn: "1. Gün · Pazartesi"
  title: string;
  focus: string;
  isRestDay?: boolean;
  estimatedMinutes: number;
  /** İsteğe bağlı mevcut bir Workout id referansı */
  linkedWorkoutId?: string;
  /** Günün doğrudan seviye uyarlı antrenman özeti ve zamanlayıcı reçetesi */
  warmupNote: string;
  mainFormat: WodFormat;
  mainInstructions: string;
  durationSec?: number;
  rounds?: number;
  workSec?: number;
  restBetweenSetsSec?: number;
  restBetweenRoundsSec?: number;
  exercises: BlockExercise[];
  cooldownNote: string;
}

export interface ProgramWeek {
  weekNumber: number; // 1-4
  theme: string;
  goal: string;
  days: ProgramDay[];
}

export interface TrainingProgram {
  id: string;
  title: string;
  subtitle: string;
  targetLevels: Level[];
  weeksCount: number;
  daysPerWeek: number;
  description: string;
  weeks: ProgramWeek[];
}

export interface ProgramProgress {
  /** Tamamlanan gün ID'leri -> ISO tarih */
  completedDayIds: Record<string, string>;
}

export type MobilityZone = 'shoulder' | 'hip' | 'back' | 'wrist' | 'ankle' | 'full_body';
export type MobilityCategory = 'warmup' | 'cooldown' | 'joint_care' | 'active_recovery';

export interface MobilityDrill {
  id: string;
  name: string;
  turkishSubtitle: string;
  durationSec: number;
  bilateral?: boolean;
  targetZones: MobilityZone[];
  instruction: string;
  breathingCue: string;
}

export interface MobilityRoutine {
  id: string;
  title: string;
  category: MobilityCategory;
  targetZones: MobilityZone[];
  estimatedMinutes: number;
  summary: string;
  bestBefore: string;
  relatedMovementIds: string[];
  drills: MobilityDrill[];
}

export interface MobilityProgress {
  completedRoutineCounts: Record<string, number>;
  lastCompletedAt?: Record<string, string>;
}

export const MOBILITY_ZONE_LABELS: Record<MobilityZone, string> = {
  shoulder: 'Omuz & Torasik',
  hip: 'Kalça & Kasık',
  back: 'Bel & Arka Zincir',
  wrist: 'El Bileği',
  ankle: 'Ayak Bileği',
  full_body: 'Tüm Vücut',
};

export const MOBILITY_CATEGORY_LABELS: Record<MobilityCategory, string> = {
  warmup: 'Dinamik Isınma',
  cooldown: 'Soğuma & Esneme',
  joint_care: 'Eklem Bakımı',
  active_recovery: 'Aktif Toparlanma',
};

export interface RigPoint {
  x: number;
  y: number;
}

export interface RigPose {
  head: RigPoint;
  shoulder: RigPoint;
  elbow: RigPoint;
  hand: RigPoint;
  hip: RigPoint;
  knee: RigPoint;
  foot: RigPoint;
  backKnee?: RigPoint;
  backFoot?: RigPoint;
  equip?: RigPoint;
  ball?: RigPoint;
}

export type RigEquipKind =
  | 'none'
  | 'barbell'
  | 'kettlebell'
  | 'dumbbell'
  | 'wall_ball'
  | 'pullup_bar'
  | 'box'
  | 'jump_rope'
  | 'rower'
  | 'rings'
  | 'bike'
  | 'rope'
  | 'resistance_band';

export interface RigDefinition {
  equipKind: RigEquipKind;
  cycleMs: number;
  poses: [RigPose, RigPose, RigPose];
}

export const LEVEL_META: Record<
  Level,
  { label: string; shortLabel: string; badge: string; description: string; order: number }
> = {
  beginner: {
    label: 'Başlangıç',
    shortLabel: 'Başlangıç',
    badge: 'LVL 1',
    description: 'Temel form, güvenli ölçekleme, hafif ağırlık ve daha uzun dinlenme',
    order: 1,
  },
  intermediate: {
    label: 'Orta',
    shortLabel: 'Orta',
    badge: 'LVL 2',
    description: 'Oturmuş teknik, orta yükler, dengeli tempo ve yapılandırılmış dinlenme',
    order: 2,
  },
  experienced: {
    label: 'Tecrübeli',
    shortLabel: 'Tecrübeli (Rx)',
    badge: 'LVL 3 · Rx',
    description: 'Standart Rx ağırlık ve hareketler, yüksek yoğunluklu metabolik çalışma',
    order: 3,
  },
  expert: {
    label: 'Uzman',
    shortLabel: 'Uzman (Rx+)',
    badge: 'LVL 4 · Rx+',
    description: 'İleri jimnastik, yüksek %1RM halter yükleri ve minimum dinlenme hedefleri',
    order: 4,
  },
};

export const MODALITY_META: Record<Modality, { code: string; label: string; description: string }> = {
  weightlifting: {
    code: 'W',
    label: 'Ağırlık & Halter',
    description: 'Barbell, Dumbbell, Kettlebell ve sağlık topu ile güç ve patlayıcılık',
  },
  gymnastics: {
    code: 'G',
    label: 'Jimnastik & Vücut Ağırlığı',
    description: 'Vücut kontrolü, çekiş, itiş ve çeviklik hareketleri',
  },
  monostructural: {
    code: 'M',
    label: 'Kardiyo & Kondisyon',
    description: 'Ritmik dayanıklılık ve aerobik/anaerobik motor kapasitesi',
  },
};

export const EQUIPMENT_LABELS: Record<EquipmentId, string> = {
  bodyweight: 'Ekipmansız',
  barbell: 'Barbell (Olimpik Bar)',
  dumbbell: 'Dumbbell',
  kettlebell: 'Kettlebell',
  pullup_bar: 'Barfiks Barı',
  box: 'Plyo Box (Kutu)',
  jump_rope: 'Atlama İpi',
  wall_ball: 'Wall Ball (Sağlık Topu)',
  rower: 'Kürek (Rower)',
  rings: 'Jimnastik Halkası',
  bike: 'Air Bike',
  rope: 'Tırmanma İpi',
  resistance_band: 'Direnç Bandı',
};

export const FORMAT_LABELS: Record<WodFormat, { label: string; short: string; description: string }> = {
  for_time: {
    label: 'For Time (Süreye Karşı)',
    short: 'FOR TIME',
    description: 'Belirlenen işi en kısa sürede tamamla (üst süre sınırı ile).',
  },
  amrap: {
    label: 'AMRAP (Maksimum Tur)',
    short: 'AMRAP',
    description: 'Belirli sürede olabildiğince fazla tur ve tekrar tamamla.',
  },
  emom: {
    label: 'EMOM (Her Dakika Başında)',
    short: 'EMOM',
    description: 'Her dakika başında hedef tekrarı yap; kalan saniye dinlenmendir.',
  },
  tabata: {
    label: 'Tabata / Interval',
    short: 'INTERVAL',
    description: 'Sabit çalışma ve dinlenme bloklarıyla yüksek yoğunluklu döngü.',
  },
  rounds_with_rest: {
    label: 'Tur + Dinlenme',
    short: 'TUR + DİNLENME',
    description: 'Yüksek eforlu turlar ve turlar/hareketler arası kontrollü dinlenme.',
  },
  chipper: {
    label: 'Chipper (Sıralı Liste)',
    short: 'CHIPPER',
    description: 'Uzun bir hareket listesini sırayla tek geçişte bitir.',
  },
  strength: {
    label: 'Kuvvet / Set + Dinlenme',
    short: 'KUVVET',
    description: 'Belirli set × tekrar ve setler arası geri sayımlı dinlenme.',
  },
};
