import type {
  CoachVideoOverride,
  EquipmentId,
  Level,
  Modality,
  Movement,
  MovementFault,
  MovementLevelGuide,
  MovementStep,
  MovementSubstitution,
} from '../types/training';
import { isSafeVideoUrl } from '../config/media';

export { isSafeVideoUrl };

const MAX_IMPORT_CHARS = 2 * 1024 * 1024;
const MAX_IMPORT_ROWS = 500;

export const CSV_HEADERS = [
  'id',
  'name',
  'turkish_subtitle',
  'modality',
  'equipment',
  'primary_muscles',
  'summary',
  'steps',
  'cues',
  'faults',
  'video_url',
  'coach_note',
  'beginner_variation',
  'beginner_weight_m',
  'beginner_weight_f',
  'beginner_reps',
  'beginner_rest_sec',
  'intermediate_variation',
  'intermediate_weight_m',
  'intermediate_weight_f',
  'intermediate_reps',
  'intermediate_rest_sec',
  'experienced_variation',
  'experienced_weight_m',
  'experienced_weight_f',
  'experienced_reps',
  'experienced_rest_sec',
  'expert_variation',
  'expert_weight_m',
  'expert_weight_f',
  'expert_reps',
  'expert_rest_sec',
] as const;

export type CsvHeaderKey = (typeof CSV_HEADERS)[number];

export interface BulkImportResult {
  movements: Movement[];
  videoOverrides: Record<string, CoachVideoOverride>;
  warnings: string[];
  errors: string[];
}

export interface AnimationArchetypeOption {
  key: string;
  label: string;
  phases: [string, string, string];
}

export const ANIMATION_ARCHETYPE_OPTIONS: AnimationArchetypeOption[] = [
  { key: 'squat_barbell', label: 'Barbell Arka Çömelme (Back Squat)', phases: ['Kurulum', 'Derin İniş', 'Dikey Yükseliş'] },
  { key: 'squat_front', label: 'Barbell Ön Çömelme (Front Squat)', phases: ['Front Rack', 'Dik İniş', 'Üst Kilit'] },
  { key: 'overhead_squat', label: 'Baş Üstü Çömelme (Overhead Squat)', phases: ['Aktif Baş Üstü', 'Paralel Altı İniş', 'Dikey Kilit'] },
  { key: 'goblet_squat', label: 'Önde Ağırlıklı Çömelme (Goblet Squat)', phases: ['Göğüste Tutuş', 'Derin Dik Squat', 'Tam Kilit'] },
  { key: 'deadlift', label: 'Yerden Çekiş / Menteşe (Deadlift)', phases: ['Kurulum & Gerginlik', 'Diz Geçişi', 'Kalça Kilidi'] },
  { key: 'rdl', label: 'Romen Deadlift (RDL)', phases: ['Üst Kurulum', 'Kalça Menteşesi', 'Kalça Kilidi'] },
  { key: 'sdhp', label: 'Sumo Deadlift Yüksek Çekiş (SDHP)', phases: ['Sumo Kurulum', 'Kalça Patlaması', 'Yüksek Çekiş'] },
  { key: 'thruster', label: 'Çömelme + Baş Üstü İtiş (Thruster)', phases: ['Ön Çömelme', 'Kalça Patlaması', 'Baş Üstü Kilit'] },
  { key: 'db_thruster', label: 'Dumbbell Thruster (Çift DB)', phases: ['DB Ön Squat', 'Kalça Patlaması', 'Baş Üstü Kilit'] },
  { key: 'clean_jerk', label: 'Olimpik Silkme (Clean & Jerk)', phases: ['Yerden Çekiş', 'Omuzda Yakalama', 'Baş Üstü İtiş'] },
  { key: 'hang_clean', label: 'Diz Üstü Omuzlama (Hang Clean)', phases: ['Diz Üstü Hang', 'Kalça Patlaması', 'Omuz Yakalama'] },
  { key: 'push_jerk', label: 'Altına Girişli İtiş (Push Jerk)', phases: ['Dikey Dip', 'Altına Giriş (Catch)', 'Tam Ayağa Kalkış'] },
  { key: 'snatch', label: 'Olimpik Koparma (Snatch)', phases: ['Başlangıç Çekişi', 'Patlayıcı Açılış', 'Baş Üstü Yakalama'] },
  { key: 'push_press', label: 'Baş Üstü İtiş (Push Press)', phases: ['Front Rack', 'Kısa Dip', 'Dikey İtiş'] },
  { key: 'kb_swing', label: 'Kettlebell Savurma (KB Swing)', phases: ['Kalça Menteşesi', 'Kalça İtişi', 'Üst Tepe Noktası'] },
  { key: 'tgu', label: 'Türk Kalkışı (Turkish Get-Up)', phases: ['Yerde Kilit', 'Yarım Diz Üstü', 'Tam Dik Kalkış'] },
  { key: 'farmers_carry', label: "Ağır Yürüyüş (Farmer's Carry)", phases: ['Sağ Adım & Postür', 'Sabit Merkez', 'Sol Adım & Tempo'] },
  { key: 'wall_ball', label: 'Sağlık Topu Atışı (Wall Ball)', phases: ['Çömelme', 'Hedefe Atış', 'Yumuşak Yakalama'] },
  { key: 'db_snatch', label: 'Dumbbell Tek Kol Çekiş (DB Snatch)', phases: ['Yerden Kurulum', 'Dirsek Yüksek Çekiş', 'Baş Üstü Kilit'] },
  { key: 'air_squat', label: 'Vücut Ağırlığı Çömelme (Air Squat)', phases: ['Duruş', 'Paralel Altı', 'Tam Açılış'] },
  { key: 'pistol_squat', label: 'Tek Bacak Çömelme (Pistol Squat)', phases: ['Tek Bacak Denge', 'Derin Pistol İnişi', 'Tek Bacak Kalkış'] },
  { key: 'push_up', label: 'Şınav / Yatay İtiş (Push-Up)', phases: ['Plank Kurulumu', 'Göğüs Zemine', 'Kollar Kilitli'] },
  { key: 'pull_up', label: 'Barfiks / Dikey Çekiş (Pull-Up)', phases: ['Aktif Asılış', 'Çene Bar Üstü', 'Kontrollü İniş'] },
  { key: 'chest_to_bar', label: 'Göğüs Bara Barfiks (Chest-to-Bar)', phases: ['Aktif Asılma', 'Göğüs Bara Temas', 'Hollow Dönüş'] },
  { key: 'muscle_up', label: 'Bar Üstü Geçiş (Muscle-Up)', phases: ['Kip Salınımı', 'Yüksek Çekiş', 'Bar Üstü Geçiş'] },
  { key: 'ring_row', label: 'Halkada Yatay Çekiş (Ring Row)', phases: ['Düz Plank Asılış', 'Göğüs Halkaya', 'Kontrollü İniş'] },
  { key: 'ring_dip', label: 'Halkada Dips (Ring Dip)', phases: ['Üst Destek', 'Derin Dips İnişi', 'Tam Kilit'] },
  { key: 'rope_climb', label: 'Halat Tırmanışı (Rope Climb)', phases: ['Diz Çek & Kilitle', 'Bacakla İtiş', 'Yüksek Kavrama'] },
  { key: 'burpee', label: 'Burpee / Tam Vücut Patlama', phases: ['Zemine İniş', 'Ayakları Topla', 'Dikey Sıçrama'] },
  { key: 'box_jump', label: 'Kutu Sıçrama (Box Jump)', phases: ['Yükleme', 'Kutu Üstü Konuş', 'Kalça Kilidi'] },
  { key: 'toes_to_bar', label: 'Asılı Karın Çekişi (Toes-to-Bar)', phases: ['Aktif Asılış', 'Bacak Kaldırma', 'Kontrollü Dönüş'] },
  { key: 'hspu', label: 'Amut İtiş (Handstand Push-Up)', phases: ['Amut Dengesi', 'Kontrollü İniş', 'Dikey İtiş'] },
  { key: 'sit_up', label: 'Karın / Core Bükülme (Sit-Up)', phases: ['Sırtüstü Kurulum', 'Gövde Kaldırma', 'Öne Dokunuş'] },
  { key: 'hollow_hold', label: 'Çukur Karın Tutuşu (Hollow Hold)', phases: ['Bel Kilidi', 'Aktif Hollow Gerimi', 'Sabit Tutuş'] },
  { key: 'plank_hold', label: 'Ön Kol Plank (Plank Hold)', phases: ['Ön Kol Kurulum', 'Aktif Kor Kilidi', 'Sabit Hat'] },
  { key: 'jump_rope', label: 'İp Atlama (Jump Rope)', phases: ['Hazırlık', 'Hafif Sıçrama', 'Ritmik İniş'] },
  { key: 'rowing', label: 'Kürek / Ergometre Çekişi (Row)', phases: ['Catch (Öne Uzanma)', 'Bacak İtişi', 'Kola Çekiş'] },
  { key: 'air_bike', label: 'Hava Bisikleti (Air Bike)', phases: ['Bacak İtişi', 'Kol Senkronu', 'Sabit Kadans'] },
  { key: 'running', label: 'Koşu / Taşıma (Running)', phases: ['İtiş Fazı', 'Adım Geçişi', 'Orta Ayak Konuş'] },
  { key: 'lunge', label: 'Adımlama / Tek Bacak (Lunge)', phases: ['Öne Adım', 'Diz Kontrolü', 'Geri İtiş'] },
];

const VALID_EQUIPMENT = new Set<EquipmentId>([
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
]);

const EQUIPMENT_ALIASES: Record<string, EquipmentId> = {
  bodyweight: 'bodyweight',
  ekipmansiz: 'bodyweight',
  'vucut agirligi': 'bodyweight',
  va: 'bodyweight',
  none: 'bodyweight',
  barbell: 'barbell',
  bar: 'barbell',
  olimpik: 'barbell',
  'olimpik bar': 'barbell',
  dumbbell: 'dumbbell',
  db: 'dumbbell',
  dambil: 'dumbbell',
  kettlebell: 'kettlebell',
  kb: 'kettlebell',
  pullup_bar: 'pullup_bar',
  'pull-up bar': 'pullup_bar',
  'pullup bar': 'pullup_bar',
  barfiks: 'pullup_bar',
  'barfiks bari': 'pullup_bar',
  box: 'box',
  'plyo box': 'box',
  kutu: 'box',
  jump_rope: 'jump_rope',
  'jump rope': 'jump_rope',
  ip: 'jump_rope',
  'atlama ipi': 'jump_rope',
  wall_ball: 'wall_ball',
  'wall ball': 'wall_ball',
  'saglik topu': 'wall_ball',
  rower: 'rower',
  row: 'rower',
  kurek: 'rower',
  rings: 'rings',
  ring: 'rings',
  halka: 'rings',
  bike: 'bike',
  'air bike': 'bike',
  bisiklet: 'bike',
  rope: 'rope',
  'tirmanma ipi': 'rope',
};

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  İ: 'i',
  I: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

function normalizeTurkishAscii(value: string): string {
  return value
    .replace(/[çÇğĞıİIöÖşŞüÜ]/g, (ch) => TURKISH_CHAR_MAP[ch] ?? ch)
    .toLowerCase();
}

export function slugifyMovementId(input: string): string {
  return normalizeTurkishAscii(input)
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function inferAnimationKey(
  modality: Modality,
  equipment: EquipmentId[],
  nameHint = ''
): string {
  const hint = normalizeTurkishAscii(nameHint);

  if (hint.includes('thruster')) {
    return equipment.includes('dumbbell') || hint.includes('db') || hint.includes('dumbbell')
      ? 'db_thruster'
      : 'thruster';
  }
  if (hint.includes('snatch')) {
    return equipment.includes('dumbbell') || hint.includes('db') || hint.includes('dumbbell')
      ? 'db_snatch'
      : 'snatch';
  }
  if (hint.includes('hang clean') || hint.includes('hang power clean') || hint.includes('diz ustu omuzlama')) {
    return 'hang_clean';
  }
  if (hint.includes('push jerk') || hint.includes('split jerk') || hint.includes('altina girisli itis')) {
    return 'push_jerk';
  }
  if (hint.includes('clean') || hint.includes('jerk') || hint.includes('silke') || hint.includes('silkme')) {
    return 'clean_jerk';
  }
  if (hint.includes('sdhp') || hint.includes('sumo deadlift high pull') || hint.includes('yuksek cekis')) {
    return 'sdhp';
  }
  if (hint.includes('rdl') || hint.includes('romanian') || hint.includes('romen')) {
    return 'rdl';
  }
  if (hint.includes('deadlift') || hint.includes('hinge') || hint.includes('good morning')) {
    return 'deadlift';
  }
  if (hint.includes('overhead squat') || hint.includes('ohs') || hint.includes('bas ustu squat')) {
    return 'overhead_squat';
  }
  if (hint.includes('goblet')) return 'goblet_squat';
  if (hint.includes('pistol') || hint.includes('tek bacak squat')) return 'pistol_squat';
  if (hint.includes('front squat')) return 'squat_front';
  if (hint.includes('lunge') || hint.includes('split squat') || hint.includes('bulgarian') || hint.includes('step')) {
    return 'lunge';
  }
  if (hint.includes('squat') || hint.includes('comelme')) {
    return equipment.includes('barbell') ? 'squat_barbell' : 'air_squat';
  }
  if (hint.includes('turkish get') || hint.includes('tgu') || hint.includes('turk kalkisi')) {
    return 'tgu';
  }
  if (hint.includes('farmer') || hint.includes('carry') || hint.includes('agir yuruyus')) {
    return 'farmers_carry';
  }
  if (hint.includes('handstand') || hint.includes('hspu') || hint.includes('amut')) return 'hspu';
  if (hint.includes('ring dip') || hint.includes('halkada dip') || hint.includes('halka dip') || hint.includes('dips')) {
    return 'ring_dip';
  }
  if (hint.includes('ring row') || hint.includes('halkada yatay') || hint.includes('halka cekis')) {
    return 'ring_row';
  }
  if (hint.includes('muscle-up') || hint.includes('muscle up') || hint.includes('bmu') || hint.includes('rmu')) {
    return 'muscle_up';
  }
  if (hint.includes('chest-to-bar') || hint.includes('chest to bar') || hint.includes('c2b') || hint.includes('gogus bara')) {
    return 'chest_to_bar';
  }
  if (hint.includes('rope climb') || hint.includes('halat tirman') || hint.includes('tirmanma ipi')) {
    return 'rope_climb';
  }
  if (hint.includes('push-up') || hint.includes('pushup') || hint.includes('sinav')) {
    return 'push_up';
  }
  if (hint.includes('press') || hint.includes('overhead') || hint.includes('landmine')) return 'push_press';
  if (hint.includes('burpee') || hint.includes('devil')) return 'burpee';
  if (hint.includes('toes') || hint.includes('knee raise') || hint.includes('leg raise')) return 'toes_to_bar';
  if (hint.includes('pull') || hint.includes('chin')) return 'pull_up';
  if (hint.includes('hollow') || hint.includes('cukur karin')) return 'hollow_hold';
  if (hint.includes('plank')) return 'plank_hold';
  if (hint.includes('sit-up') || hint.includes('situp') || hint.includes('v-up') || hint.includes('mekik')) {
    return 'sit_up';
  }
  if (hint.includes('box') || hint.includes('kutu')) return 'box_jump';
  if (hint.includes('wall ball') || hint.includes('med ball') || hint.includes('slam')) return 'wall_ball';
  if (hint.includes('swing') || hint.includes('kettlebell')) return 'kb_swing';
  if (hint.includes('air bike') || hint.includes('assault') || hint.includes('echo bike') || hint.includes('bisiklet')) {
    return 'air_bike';
  }
  if (hint.includes('row') || hint.includes('kurek') || hint.includes('ski')) return 'rowing';
  if (hint.includes('rope') || hint.includes('double under') || hint.includes('single under')) return 'jump_rope';
  if (hint.includes('run') || hint.includes('kosu') || hint.includes('sprint')) {
    return 'running';
  }

  if (equipment.includes('wall_ball')) return 'wall_ball';
  if (equipment.includes('kettlebell')) return 'kb_swing';
  if (equipment.includes('dumbbell')) return 'db_snatch';
  if (equipment.includes('barbell')) return 'squat_barbell';
  if (equipment.includes('rope')) return 'rope_climb';
  if (equipment.includes('rings')) return 'ring_row';
  if (equipment.includes('pullup_bar')) return 'pull_up';
  if (equipment.includes('box')) return 'box_jump';
  if (equipment.includes('jump_rope')) return 'jump_rope';
  if (equipment.includes('bike')) return 'air_bike';
  if (equipment.includes('rower')) return 'rowing';

  if (modality === 'weightlifting') return 'squat_barbell';
  if (modality === 'monostructural') return 'running';
  return 'air_squat';
}

export function getAnimationPhasesForKey(animationKey: string): [string, string, string] {
  const found = ANIMATION_ARCHETYPE_OPTIONS.find((opt) => opt.key === animationKey);
  return found ? found.phases : ['Kurulum', 'Uygulama', 'Bitiş'];
}

export function escapeCsvField(value: string | number | undefined | null): string {
  if (value === undefined || value === null) return '';
  let str = String(value);
  // Excel CSV formül enjeksiyonu koruması (=, +, -, @, tab, CR ile başlayan metin hücreleri)
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",;\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Hoca Stüdyosu için tüm hareketlerin ön-doldurulmuş video eşleme kataloğunu üretir.
 * Türkçe Excel uyumluluğu için UTF-8 BOM + noktalı virgül (;) ayraç kullanır.
 * `parseBulkImport` ile %100 geri yüklenebilir.
 */
export function buildPrefilledVideoCatalogCsv(
  movements: Movement[],
  coachVideos: Record<string, CoachVideoOverride>
): string {
  const header = ['id', 'name', 'video_url', 'coach_note'].join(';');
  const rows = movements.map((movement) => {
    const override = coachVideos[movement.id];
    const videoUrl = override?.videoUrl ?? movement.media.videoUrl ?? '';
    const coachNote = override?.coachNote ?? movement.media.coachNote ?? '';
    return [
      escapeCsvField(movement.id),
      escapeCsvField(movement.name),
      escapeCsvField(videoUrl),
      escapeCsvField(coachNote),
    ].join(';');
  });
  return `\uFEFF${[header, ...rows].join('\r\n')}\r\n`;
}

function buildCsvRow(record: Partial<Record<CsvHeaderKey, string | number>>): string {
  return CSV_HEADERS.map((col) => escapeCsvField(record[col] ?? '')).join(',');
}

/**
 * Excel uyumlu UTF-8 BOM'lu CSV şablonu üretir.
 * 1. satır mevcut bir harekete sadece video linki bağlama örneği,
 * 2. ve 3. satırlar sıfırdan yeni fonksiyonel antrenman hareketi ekleme örnekleridir.
 */
export function generateCsvTemplate(sampleMovements?: Movement[]): string {
  const existingSample = sampleMovements && sampleMovements.length > 0 ? sampleMovements[0] : null;
  const existingId = existingSample?.id ?? 'thruster';
  const existingName = existingSample?.name ?? 'Thruster';

  const row1: Partial<Record<CsvHeaderKey, string | number>> = {
    id: existingId,
    name: existingName,
    video_url: `https://example.com/videos/${existingId}.mp4`,
    coach_note: 'Mevcut harekete sadece video ve hoca notu bağlama örneği — diğer sütunları boş bırakabilirsiniz.',
  };

  const row2: Partial<Record<CsvHeaderKey, string | number>> = {
    id: 'bulgarian-split-squat',
    name: 'Bulgarian Split Squat',
    turkish_subtitle: 'Tek Bacak Kutu Destekli Çömelme',
    modality: 'weightlifting',
    equipment: 'dumbbell;box',
    primary_muscles: 'Quadriceps;Gluteus;Core',
    summary:
      'Arka ayak kutu veya sehpa üzerinde sabitlenerek yapılan, tek bacak kuvvetini ve kalça dengesini geliştiren fonksiyonel çömelme hareketi.',
    steps:
      '1. Kurulum: Arka ayağının üstünü kutuya yerleştir, ön ayağı dengeli adım mesafesinde sabitle. | 2. İniş: Gövdeyi hafif öne eğimli ve dik tutarak arka dizi zemine yaklaştır. | 3. İtiş: Ön ayak tabanıyla yeri iterek tam kilitlenmeye yüksel.',
    cues: 'Ön diz ayak parmak ucunu takip etsin | Kalça düz kalsın, yana düşmesin | Kontrollü 2 saniyede in',
    faults:
      'Ön topuğun yerden kalkması => Ön ayağı yarım adım daha ileri al | Belde aşırı kavis => Kaburgaları aşağıda tut ve karnı sık',
    video_url: 'https://example.com/videos/bulgarian-split-squat.mp4',
    coach_note: '45° yan açıdan ön diz hizasına dikkat ederek çekildi.',
    beginner_variation: 'Vücut Ağırlığı Split Squat',
    beginner_weight_m: 0,
    beginner_weight_f: 0,
    beginner_reps: '8-10 / bacak',
    beginner_rest_sec: 90,
    intermediate_variation: 'Dumbbell Bulgarian Split Squat',
    intermediate_weight_m: 12.5,
    intermediate_weight_f: 8,
    intermediate_reps: '8-10 / bacak',
    intermediate_rest_sec: 90,
    experienced_variation: 'Ağır Dumbbell Bulgarian Split Squat',
    experienced_weight_m: 20,
    experienced_weight_f: 12.5,
    experienced_reps: '6-8 / bacak',
    experienced_rest_sec: 120,
    expert_variation: 'Tempolu (3-1-1) Bulgarian Split Squat',
    expert_weight_m: 25,
    expert_weight_f: 17.5,
    expert_reps: '6-8 / bacak',
    expert_rest_sec: 120,
  };

  const row3: Partial<Record<CsvHeaderKey, string | number>> = {
    id: 'cossack-squat',
    name: 'Cossack Squat',
    turkish_subtitle: 'Yana Derin Çömelme & Kalça Mobilitesi',
    modality: 'gymnastics',
    equipment: 'bodyweight',
    primary_muscles: 'Adductor (İç Bacak);Quadriceps;Gluteus',
    summary:
      'Geniş duruşta tek tarafa derin çömelerek kalça ve ayak bileği hareket açıklığını artıran, alt vücut kuvvet ve mobilite hareketi.',
    steps:
      '1. Geniş Duruş: Ayakları omuz genişliğinin yaklaşık iki katı aç, parmak uçları hafif dışa baksın. | 2. Yana İniş: Ağırlığı bir bacağa aktararak kalçayı topuğa doğru indir, diğer bacak düz ve topuk yerde kalsın. | 3. Geçiş: Topuktan iterek merkeze yüksel ve diğer tarafa geç.',
    cues: 'Çalışan tarafın topuğu yerden kalkmasın | Göğüs açık ve dik kalsın | Düz bacağın parmak ucu tavana dönsün',
    faults:
      'Gövdenin öne kapanması => Topuk altına ince plaka koy veya kolları öne uzatarak denge kur | Dizin içe çökmesi => Dizini dışa doğru aktif it',
    video_url: '',
    coach_note: 'Video bağlantısı boş bırakılırsa yerleşik temsili animasyon gösterilir.',
    beginner_variation: 'Destekli Yarı Cossack Squat',
    beginner_weight_m: 0,
    beginner_weight_f: 0,
    beginner_reps: '6-8 / taraf',
    beginner_rest_sec: 60,
    intermediate_variation: 'Tam Menzil Cossack Squat',
    intermediate_weight_m: 0,
    intermediate_weight_f: 0,
    intermediate_reps: '8-10 / taraf',
    intermediate_rest_sec: 60,
    experienced_variation: 'Goblet Kettlebell Cossack Squat',
    experienced_weight_m: 12,
    experienced_weight_f: 8,
    experienced_reps: '8-10 / taraf',
    experienced_rest_sec: 75,
    expert_variation: 'Ağır Goblet Cossack Squat',
    expert_weight_m: 20,
    expert_weight_f: 14,
    expert_reps: '6-8 / taraf',
    expert_rest_sec: 90,
  };

  const lines = [CSV_HEADERS.join(','), buildCsvRow(row1), buildCsvRow(row2), buildCsvRow(row3)];
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

export function generateJsonTemplate(): string {
  const template = {
    schemaVersion: 1,
    description:
      'HYBRID CAMP Toplu İçe Aktarım Şablonu — "movements" dizisine yeni hareketler, "videoOverrides" nesnesine mevcut hareket ID video eşleştirmeleri ekleyebilirsiniz.',
    videoOverrides: {
      thruster: {
        videoUrl: 'https://example.com/videos/thruster.mp4',
        coachNote: '45° yan açı — dip noktada dirsekler yüksek, kalça patlaması belirgin.',
        updatedAt: new Date().toISOString(),
      },
    },
    movements: [
      {
        id: 'landmine-press',
        name: 'Half-Kneeling Landmine Press',
        turkishSubtitle: 'Yarım Diz Üstü Açılı Bar İtişi',
        modality: 'weightlifting',
        difficultyBase: 'beginner',
        equipment: ['barbell'],
        primaryMuscles: ['Omuz (Deltoid)', 'Triceps', 'Core'],
        secondaryMuscles: ['Üst Göğüs', 'Serratus Anterior'],
        sensitivitySafe: ['shoulder_friendly', 'back_friendly'],
        summary:
          'Sabitlenmiş bar ucuyla yapılan, omuz eklemine dost doğal itiş açısı sunan tek kol kuvvet ve gövde stabilite hareketi.',
        steps: [
          {
            phase: '1. Kurulum',
            instruction:
              'Tek diz yerde yarım diz üstü pozisyon al; itiş yapacak kol tarafındaki dizin yerde olsun. Bar ucunu omuz hizasında kavra.',
          },
          {
            phase: '2. İtiş',
            instruction:
              'Karnı ve kalçayı sıkı tutarak barı doğal yay çizgisinde yukarı ve hafif öne doğru tam kilitle.',
          },
          {
            phase: '3. Kontrollü İniş',
            instruction:
              'Dirseği gövdeden çok açmadan barı 2 saniyede kontrollü biçimde başlangıç hizasına indir.',
          },
        ],
        cues: [
          'Belde kavis oluşturma, kaburgaları kapalı tut',
          'Tepede kürek kemiğini hafif öne uzat (protraction)',
          'Ön ayak tabanını zemine sağlam bas',
        ],
        commonFaults: [
          {
            fault: 'İtiş sırasında gövdenin geriye yaslanması',
            fix: 'Ağırlığı azalt, kalçayı sık ve kaburgaları leğen kemiği üzerinde hizala.',
          },
        ],
        media: {
          animationKey: 'push_press',
          animationPhases: ['Yarım Diz Kurulum', 'Açılı İtiş', 'Kontrollü İniş'],
          videoUrl: 'https://example.com/videos/landmine-press.mp4',
          coachNote: 'Omuz hassasiyeti olan sporcular için baş üstü itiş yerine ideal.',
        },
        levelGuide: {
          beginner: {
            variationName: 'Boş Bar Landmine Press',
            suggestedWeightKg: { male: 20, female: 15 },
            repRange: '10–12 / kol',
            recommendedSets: '3 set',
            recommendedRestSec: 75,
            notes: 'Omuz yolunu hissetmeye ve gövdeyi sabit tutmaya odaklan.',
          },
          intermediate: {
            variationName: 'Yüklü Half-Kneeling Landmine Press',
            suggestedWeightKg: { male: 30, female: 20 },
            repRange: '8–10 / kol',
            recommendedSets: '4 set',
            recommendedRestSec: 90,
            notes: 'Akıcı tempo ve tepede tam kilitleme.',
          },
          experienced: {
            variationName: 'Ağır Half-Kneeling Landmine Press',
            suggestedWeightKg: { male: 40, female: 27.5 },
            repRange: '6–8 / kol',
            recommendedSets: '4 set',
            recommendedRestSec: 105,
            notes: 'Gövde rotasyonuna izin vermeden stabil itiş.',
          },
          expert: {
            variationName: 'Tempolu Ağır Landmine Press',
            suggestedWeightKg: { male: 50, female: 35 },
            repRange: '5–6 / kol',
            recommendedSets: '5 set',
            recommendedRestSec: 120,
            notes: '3 saniye negatif iniş, patlayıcı yukarı itiş.',
          },
        },
        substitutions: [],
        trackOneRepMax: false,
      },
    ],
  };

  return `${JSON.stringify(template, null, 2)}\n`;
}

function detectDelimiter(text: string): ',' | ';' {
  let inQuotes = false;
  let commaCount = 0;
  let semiCount = 0;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (!inQuotes) {
      if (ch === '\n' || ch === '\r') break;
      if (ch === ',') commaCount += 1;
      if (ch === ';') semiCount += 1;
    }
  }

  return commaCount === 0 && semiCount > 0 ? ';' : ',';
}

/**
 * RFC 4180 uyumlu CSV ayrıştırıcı:
 * - UTF-8 BOM temizler
 * - Çift tırnak içindeki virgül, yeni satır ve kaçışlı "" karakterlerini destekler
 * - \r\n ve \n satır sonlarını destekler
 * - Türkçe Excel'in noktalı virgül (;) dışa aktarımını otomatik algılar
 */
export function parseCsvText(rawText: string): string[][] {
  const text = rawText.replace(/^\uFEFF/, '');
  if (!text.trim()) return [];

  const delimiter = detectDelimiter(text);
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else if (ch === '"' && currentField.length === 0) {
      inQuotes = true;
    } else if (ch === delimiter) {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') {
        i += 1;
      }
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else if (ch === '\n') {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows.filter((row) => row.some((cell) => cell.trim() !== ''));
}

function parseOptionalNumber(raw: unknown): number | undefined {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 ? raw : undefined;
  }
  if (typeof raw !== 'string') return undefined;
  const normalized = raw.trim().replace(',', '.');
  if (!normalized) return undefined;
  const num = Number(normalized);
  if (!Number.isFinite(num) || num <= 0) return undefined;
  return num;
}

function parseRestSeconds(raw: unknown, fallback: number): number {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
    return Math.round(raw);
  }
  if (typeof raw === 'string') {
    const normalized = raw.trim().replace(',', '.');
    if (normalized) {
      const parsed = Number(normalized);
      if (Number.isFinite(parsed) && parsed >= 0) {
        return Math.round(parsed);
      }
    }
  }
  return fallback;
}

function parseModality(
  raw: string,
  equipment: EquipmentId[],
  rowLabel: string,
  warnings: string[]
): Modality {
  const cleaned = normalizeTurkishAscii(raw).trim();
  if (!cleaned) {
    if (
      equipment.includes('barbell') ||
      equipment.includes('dumbbell') ||
      equipment.includes('kettlebell') ||
      equipment.includes('wall_ball')
    ) {
      return 'weightlifting';
    }
    if (equipment.includes('rower') || equipment.includes('bike') || equipment.includes('jump_rope')) {
      return 'monostructural';
    }
    return 'gymnastics';
  }

  if (cleaned === 'weightlifting' || cleaned === 'w' || cleaned.includes('agirlik') || cleaned.includes('halter')) {
    return 'weightlifting';
  }
  if (cleaned === 'gymnastics' || cleaned === 'g' || cleaned.includes('jimnastik') || cleaned.includes('vucut')) {
    return 'gymnastics';
  }
  if (cleaned === 'monostructural' || cleaned === 'm' || cleaned.includes('kardiyo') || cleaned.includes('kondisyon')) {
    return 'monostructural';
  }

  warnings.push(`${rowLabel}: Geçersiz modalite "${raw}" varsayılan olarak "gymnastics" ayarlandı.`);
  return 'gymnastics';
}

function parseEquipmentList(raw: unknown, rowLabel: string, warnings: string[]): EquipmentId[] {
  const tokens: string[] = Array.isArray(raw)
    ? raw.map((item) => String(item))
    : typeof raw === 'string'
      ? raw.split(/[;|,]+/)
      : [];

  const result: EquipmentId[] = [];
  for (const token of tokens) {
    const trimmed = token.trim();
    if (!trimmed) continue;
    const norm = normalizeTurkishAscii(trimmed);
    const mapped = VALID_EQUIPMENT.has(norm as EquipmentId)
      ? (norm as EquipmentId)
      : EQUIPMENT_ALIASES[norm];
    if (mapped) {
      if (!result.includes(mapped)) result.push(mapped);
    } else {
      warnings.push(`${rowLabel}: Tanınmayan ekipman "${trimmed}" atlandı.`);
    }
  }

  return result.length > 0 ? result : ['bodyweight'];
}

function parseStringList(raw: unknown, splitPattern: RegExp): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw !== 'string') return [];
  return raw
    .split(splitPattern)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseSteps(raw: unknown, fallbackSummary: string): MovementStep[] {
  if (Array.isArray(raw)) {
    const valid = raw
      .map((item, index): MovementStep | null => {
        if (typeof item === 'string' && item.trim()) {
          return { phase: `${index + 1}. Adım`, instruction: item.trim() };
        }
        if (item && typeof item === 'object') {
          const rec = item as Record<string, unknown>;
          const instruction = typeof rec.instruction === 'string' ? rec.instruction.trim() : '';
          const phase =
            typeof rec.phase === 'string' && rec.phase.trim()
              ? rec.phase.trim()
              : `${index + 1}. Adım`;
          if (instruction) return { phase, instruction };
        }
        return null;
      })
      .filter((s): s is MovementStep => s !== null);
    if (valid.length > 0) return valid;
  }

  if (typeof raw === 'string' && raw.trim()) {
    const parts = raw
      .split('|')
      .map((p) => p.trim())
      .filter(Boolean);

    if (parts.length > 0) {
      return parts.map((part, idx) => {
        const colonIdx = part.indexOf(':');
        if (colonIdx > 0 && colonIdx < 42) {
          return {
            phase: part.slice(0, colonIdx).trim(),
            instruction: part.slice(colonIdx + 1).trim() || part,
          };
        }
        const defaultPhases = ['1. Kurulum', '2. Uygulama', '3. Bitiş'];
        return {
          phase: defaultPhases[idx] ?? `${idx + 1}. Adım`,
          instruction: part,
        };
      });
    }
  }

  return [
    { phase: '1. Kurulum', instruction: 'Dengeli duruş al, gövdeyi sıkılaştır ve nefesini sabitle.' },
    { phase: '2. Uygulama', instruction: fallbackSummary || 'Hareketi tam açıklıkta ve kontrollü tempoda uygula.' },
    { phase: '3. Bitiş', instruction: 'Başlangıç pozisyonuna kontrollü dön ve yeni tekrara hazırlan.' },
  ];
}

function parseFaults(raw: unknown): MovementFault[] {
  if (Array.isArray(raw)) {
    const valid = raw
      .map((item): MovementFault | null => {
        if (item && typeof item === 'object') {
          const rec = item as Record<string, unknown>;
          const fault = typeof rec.fault === 'string' ? rec.fault.trim() : '';
          const fix =
            typeof rec.fix === 'string' && rec.fix.trim()
              ? rec.fix.trim()
              : 'Ağırlığı düşürüp kontrollü form ile tekrar et.';
          if (fault) return { fault, fix };
        }
        return null;
      })
      .filter((f): f is MovementFault => f !== null);
    if (valid.length > 0) return valid;
  }

  if (typeof raw === 'string' && raw.trim()) {
    const parts = raw
      .split('|')
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      return parts.map((part) => {
        const arrowMatch = part.split(/\s*(?:=>|->)\s*/);
        if (arrowMatch.length >= 2) {
          return {
            fault: arrowMatch[0].trim(),
            fix: arrowMatch.slice(1).join(' ').trim(),
          };
        }
        const colonIdx = part.indexOf(':');
        if (colonIdx > 0 && colonIdx < 80) {
          return {
            fault: part.slice(0, colonIdx).trim(),
            fix: part.slice(colonIdx + 1).trim(),
          };
        }
        return {
          fault: part,
          fix: 'Yükü hafiflet ve kontrollü tempoda formu düzelt.',
        };
      });
    }
  }

  return [
    {
      fault: 'Tempo ve gövde kontrolünün bozulması',
      fix: 'Yükü veya tekrar hızını hafifletip nötr omurga ve tam hareket açıklığına odaklan.',
    },
  ];
}

function buildLevelGuide(
  name: string,
  level: Level,
  variationRaw: string,
  weightMRaw: unknown,
  weightFRaw: unknown,
  repsRaw: string,
  restRaw: unknown
): MovementLevelGuide {
  const defaults: Record<
    Level,
    { prefix: string; reps: string; sets: string; rest: number; note: string }
  > = {
    beginner: {
      prefix: 'Temel / Ölçekli',
      reps: '10–12 tekrar',
      sets: '3 set',
      rest: 90,
      note: 'Öncelik kontrollü form ve tam hareket açıklığıdır.',
    },
    intermediate: {
      prefix: 'Standart',
      reps: '8–12 tekrar',
      sets: '4 set',
      rest: 90,
      note: 'Dengeli tempo ve istikrarlı nefes kontrolü.',
    },
    experienced: {
      prefix: 'Rx',
      reps: '6–10 tekrar',
      sets: '4–5 set',
      rest: 90,
      note: 'Standart Rx yük ve yüksek iş kalitesi.',
    },
    expert: {
      prefix: 'Rx+ / İleri',
      reps: '5–8 tekrar',
      sets: '5 set',
      rest: 120,
      note: 'Yüksek yoğunluk, minimum dinlenme veya ileri varyasyon.',
    },
  };

  const def = defaults[level];
  const male = parseOptionalNumber(weightMRaw);
  const female = parseOptionalNumber(weightFRaw);
  const suggestedWeightKg =
    male !== undefined || female !== undefined
      ? {
          male: male ?? female ?? 0,
          female: female ?? Math.round(((male ?? 0) * 0.7) * 2) / 2,
        }
      : undefined;

  return {
    variationName: variationRaw.trim() || `${def.prefix} ${name}`,
    suggestedWeightKg,
    repRange: repsRaw.trim() || def.reps,
    recommendedSets: def.sets,
    recommendedRestSec: parseRestSeconds(restRaw, def.rest),
    notes: def.note,
  };
}

function buildMovementFromFlatRow(
  row: Record<string, string>,
  rowLabel: string,
  existingIds: Set<string>,
  nowIso: string,
  warnings: string[],
  errors: string[],
  movementsMap: Map<string, Movement>,
  videoOverrides: Record<string, CoachVideoOverride>
): void {
  const rawId = (row.id ?? '').trim();
  const rawName = (row.name ?? '').trim();
  const id = rawId ? slugifyMovementId(rawId) : slugifyMovementId(rawName);
  const videoUrl = (row.video_url ?? '').trim();
  const coachNote = (row.coach_note ?? '').trim();

  const hasDetailFields = Boolean(
    (row.turkish_subtitle ?? '').trim() ||
      (row.modality ?? '').trim() ||
      (row.equipment ?? '').trim() ||
      (row.primary_muscles ?? '').trim() ||
      (row.summary ?? '').trim() ||
      (row.steps ?? '').trim() ||
      (row.cues ?? '').trim() ||
      (row.faults ?? '').trim() ||
      (row.beginner_variation ?? '').trim() ||
      (row.intermediate_variation ?? '').trim() ||
      (row.experienced_variation ?? '').trim() ||
      (row.expert_variation ?? '').trim()
  );

  if (!id) {
    if (!videoUrl && !coachNote && !hasDetailFields) {
      // Boş veya yalnızca ayraç içeren satırı hata üretmeden sessizce atla
      return;
    }
    errors.push(`${rowLabel}: "id" veya "name" alanı boş — satır atlandı.`);
    return;
  }

  if (videoUrl && !isSafeVideoUrl(videoUrl)) {
    errors.push(
      `${rowLabel} (${id}): Geçersiz video URL "${videoUrl}". Sadece http(s):// veya /videos/... biçimi kabul edilir.`
    );
    return;
  }

  // Mevcut hareket ID'si ile eşleşiyor ve yalnızca video/not kataloğu satırı ise
  if (existingIds.has(id) && !hasDetailFields) {
    if (videoUrl) {
      videoOverrides[id] = {
        videoUrl,
        coachNote: coachNote || undefined,
        updatedAt: nowIso,
      };
    }
    // video_url boşsa ön-doldurulmuş katalog satırı olarak hata/uyarı üretmeden sessizce atla
    return;
  }

  // Yeni hareket (veya tam alanlarla tanımlı hareket)
  if (!rawName) {
    errors.push(`${rowLabel} (${id}): Yeni hareket oluşturmak için "name" (Hareket Adı) zorunludur.`);
    return;
  }

  if (existingIds.has(id)) {
    warnings.push(
      `${rowLabel} (${id}): Kütüphanede aynı ID mevcut; özel hareket olarak eklenecek/güncellenecek.`
    );
  }
  if (movementsMap.has(id)) {
    warnings.push(`${rowLabel} (${id}): Dosya içinde tekrar eden ID tespit edildi; son satır baz alındı.`);
  }

  const equipment = parseEquipmentList(row.equipment ?? '', rowLabel, warnings);
  const modality = parseModality(row.modality ?? '', equipment, rowLabel, warnings);
  const turkishSubtitle = (row.turkish_subtitle ?? '').trim() || `${rawName} (Özel Hareket)`;
  const primaryMuscles = parseStringList(row.primary_muscles ?? '', /[;|,]+/);
  const summary =
    (row.summary ?? '').trim() ||
    `${rawName} — Hoca Stüdyosu üzerinden eklenen fonksiyonel antrenman hareketi.`;
  const steps = parseSteps(row.steps ?? '', summary);
  const cues = parseStringList(row.cues ?? '', /[;|]+/);
  const commonFaults = parseFaults(row.faults ?? '');
  const animationKey = inferAnimationKey(modality, equipment, `${rawName} ${turkishSubtitle}`);

  const movement: Movement = {
    id,
    name: rawName,
    turkishSubtitle,
    modality,
    difficultyBase: 'intermediate',
    equipment,
    primaryMuscles: primaryMuscles.length > 0 ? primaryMuscles : ['Tüm Vücut'],
    secondaryMuscles: [],
    sensitivitySafe: [],
    summary,
    steps,
    cues: cues.length > 0 ? cues : ['Nötr omurga ve kontrollü hareket açıklığı koru'],
    commonFaults,
    media: {
      animationKey,
      animationPhases: getAnimationPhasesForKey(animationKey),
      coachNote: coachNote || undefined,
    },
    levelGuide: {
      beginner: buildLevelGuide(
        rawName,
        'beginner',
        row.beginner_variation ?? '',
        row.beginner_weight_m,
        row.beginner_weight_f,
        row.beginner_reps ?? '',
        row.beginner_rest_sec
      ),
      intermediate: buildLevelGuide(
        rawName,
        'intermediate',
        row.intermediate_variation ?? '',
        row.intermediate_weight_m,
        row.intermediate_weight_f,
        row.intermediate_reps ?? '',
        row.intermediate_rest_sec
      ),
      experienced: buildLevelGuide(
        rawName,
        'experienced',
        row.experienced_variation ?? '',
        row.experienced_weight_m,
        row.experienced_weight_f,
        row.experienced_reps ?? '',
        row.experienced_rest_sec
      ),
      expert: buildLevelGuide(
        rawName,
        'expert',
        row.expert_variation ?? '',
        row.expert_weight_m,
        row.expert_weight_f,
        row.expert_reps ?? '',
        row.expert_rest_sec
      ),
    },
    substitutions: [],
    trackOneRepMax: modality === 'weightlifting' && equipment.includes('barbell'),
    isCustom: true,
  };

  movementsMap.set(id, movement);

  if (videoUrl) {
    videoOverrides[id] = {
      videoUrl,
      coachNote: coachNote || undefined,
      updatedAt: nowIso,
    };
  }
}

function normalizeJsonMovement(
  item: Record<string, unknown>,
  rowLabel: string,
  existingIds: Set<string>,
  nowIso: string,
  warnings: string[],
  errors: string[],
  movementsMap: Map<string, Movement>,
  videoOverrides: Record<string, CoachVideoOverride>
): void {
  // Eğer snake_case düz CSV-benzeri JSON objesi geldiyse aynı ayrıştırıcıyı kullan
  const looksFlatSnake =
    'turkish_subtitle' in item ||
    'video_url' in item ||
    'beginner_variation' in item ||
    'primary_muscles' in item;

  if (looksFlatSnake) {
    const flat: Record<string, string> = {};
    for (const [key, val] of Object.entries(item)) {
      flat[key.trim().toLowerCase()] = val === undefined || val === null ? '' : String(val);
    }
    buildMovementFromFlatRow(
      flat,
      rowLabel,
      existingIds,
      nowIso,
      warnings,
      errors,
      movementsMap,
      videoOverrides
    );
    return;
  }

  const rawId = typeof item.id === 'string' ? item.id.trim() : '';
  const rawName = typeof item.name === 'string' ? item.name.trim() : '';
  const id = rawId ? slugifyMovementId(rawId) : slugifyMovementId(rawName);

  if (!id) {
    errors.push(`${rowLabel}: Geçerli bir "id" veya "name" alanı bulunamadı.`);
    return;
  }

  const mediaObj =
    item.media && typeof item.media === 'object' ? (item.media as Record<string, unknown>) : {};
  const videoUrl =
    (typeof item.videoUrl === 'string' ? item.videoUrl : undefined) ??
    (typeof mediaObj.videoUrl === 'string' ? mediaObj.videoUrl : undefined) ??
    '';
  const trimmedVideo = videoUrl.trim();
  const coachNote =
    (
      (typeof item.coachNote === 'string' ? item.coachNote : undefined) ??
      (typeof mediaObj.coachNote === 'string' ? mediaObj.coachNote : undefined) ??
      ''
    ).trim();

  if (trimmedVideo && !isSafeVideoUrl(trimmedVideo)) {
    errors.push(`${rowLabel} (${id}): Geçersiz video URL "${trimmedVideo}".`);
    return;
  }

  const hasDetailFields = Boolean(
    item.summary || item.steps || item.levelGuide || item.turkishSubtitle || item.modality
  );

  if (existingIds.has(id) && !hasDetailFields) {
    if (trimmedVideo) {
      videoOverrides[id] = {
        videoUrl: trimmedVideo,
        coachNote: coachNote || undefined,
        updatedAt: nowIso,
      };
    } else {
      warnings.push(`${rowLabel} (${id}): Mevcut hareket için videoUrl bulunamadı, atlandı.`);
    }
    return;
  }

  if (!rawName) {
    errors.push(`${rowLabel} (${id}): Yeni hareket için "name" alanı zorunludur.`);
    return;
  }

  if (existingIds.has(id)) {
    warnings.push(`${rowLabel} (${id}): Mevcut ID özel hareket olarak güncellenecek.`);
  }

  const equipment = parseEquipmentList(item.equipment, rowLabel, warnings);
  const modality = parseModality(
    typeof item.modality === 'string' ? item.modality : '',
    equipment,
    rowLabel,
    warnings
  );
  const turkishSubtitle =
    typeof item.turkishSubtitle === 'string' && item.turkishSubtitle.trim()
      ? item.turkishSubtitle.trim()
      : `${rawName} (Özel Hareket)`;
  const primaryMuscles = parseStringList(item.primaryMuscles, /[;|,]+/);
  const secondaryMuscles = parseStringList(item.secondaryMuscles, /[;|,]+/);
  const summary =
    typeof item.summary === 'string' && item.summary.trim()
      ? item.summary.trim()
      : `${rawName} — Hoca Stüdyosu üzerinden aktarılan fonksiyonel antrenman hareketi.`;

  const steps = parseSteps(item.steps, summary);
  const cues = parseStringList(item.cues, /[;|]+/);
  const commonFaults = parseFaults(item.commonFaults ?? item.faults);

  const requestedAnimKey =
    typeof mediaObj.animationKey === 'string' && mediaObj.animationKey.trim()
      ? mediaObj.animationKey.trim()
      : '';
  const validAnimKey = ANIMATION_ARCHETYPE_OPTIONS.some((o) => o.key === requestedAnimKey)
    ? requestedAnimKey
    : inferAnimationKey(modality, equipment, `${rawName} ${turkishSubtitle}`);

  const phasesRaw = mediaObj.animationPhases;
  const animationPhases: [string, string, string] =
    Array.isArray(phasesRaw) &&
    phasesRaw.length === 3 &&
    phasesRaw.every((p) => typeof p === 'string' && p.trim().length > 0)
      ? [String(phasesRaw[0]).trim(), String(phasesRaw[1]).trim(), String(phasesRaw[2]).trim()]
      : getAnimationPhasesForKey(validAnimKey);

  const rawGuide =
    item.levelGuide && typeof item.levelGuide === 'object'
      ? (item.levelGuide as Record<string, unknown>)
      : {};

  const parseJsonLevel = (lvl: Level): MovementLevelGuide => {
    const lvlObj =
      rawGuide[lvl] && typeof rawGuide[lvl] === 'object'
        ? (rawGuide[lvl] as Record<string, unknown>)
        : {};
    const weightObj =
      lvlObj.suggestedWeightKg && typeof lvlObj.suggestedWeightKg === 'object'
        ? (lvlObj.suggestedWeightKg as Record<string, unknown>)
        : {};
    const base = buildLevelGuide(
      rawName,
      lvl,
      typeof lvlObj.variationName === 'string' ? lvlObj.variationName : '',
      weightObj.male,
      weightObj.female,
      typeof lvlObj.repRange === 'string' ? lvlObj.repRange : '',
      lvlObj.recommendedRestSec
    );
    return {
      ...base,
      recommendedSets:
        typeof lvlObj.recommendedSets === 'string' && lvlObj.recommendedSets.trim()
          ? lvlObj.recommendedSets.trim()
          : base.recommendedSets,
      notes:
        typeof lvlObj.notes === 'string' && lvlObj.notes.trim() ? lvlObj.notes.trim() : base.notes,
    };
  };

  const validDiffs: Level[] = ['beginner', 'intermediate', 'experienced', 'expert'];
  const difficultyBase: Level =
    typeof item.difficultyBase === 'string' && validDiffs.includes(item.difficultyBase as Level)
      ? (item.difficultyBase as Level)
      : 'intermediate';

  const substitutions: MovementSubstitution[] = Array.isArray(item.substitutions)
    ? item.substitutions
        .map((sub): MovementSubstitution | null => {
          if (!sub || typeof sub !== 'object') return null;
          const rec = sub as Record<string, unknown>;
          const reason = typeof rec.reason === 'string' ? rec.reason.trim() : '';
          const alternativeMovementId =
            typeof rec.alternativeMovementId === 'string'
              ? slugifyMovementId(rec.alternativeMovementId)
              : '';
          const note = typeof rec.note === 'string' ? rec.note.trim() : '';
          if (!reason || !alternativeMovementId) return null;
          return { reason, alternativeMovementId, note };
        })
        .filter((s): s is MovementSubstitution => s !== null)
    : [];

  const movement: Movement = {
    id,
    name: rawName,
    turkishSubtitle,
    modality,
    difficultyBase,
    equipment,
    primaryMuscles: primaryMuscles.length > 0 ? primaryMuscles : ['Tüm Vücut'],
    secondaryMuscles,
    sensitivitySafe: Array.isArray(item.sensitivitySafe)
      ? item.sensitivitySafe.filter(
          (tag): tag is 'knee_friendly' | 'shoulder_friendly' | 'back_friendly' =>
            tag === 'knee_friendly' || tag === 'shoulder_friendly' || tag === 'back_friendly'
        )
      : [],
    summary,
    steps,
    cues: cues.length > 0 ? cues : ['Nötr omurga ve tam hareket açıklığı koru'],
    commonFaults,
    media: {
      animationKey: validAnimKey,
      animationPhases,
      coachNote: coachNote || undefined,
    },
    levelGuide: {
      beginner: parseJsonLevel('beginner'),
      intermediate: parseJsonLevel('intermediate'),
      experienced: parseJsonLevel('experienced'),
      expert: parseJsonLevel('expert'),
    },
    substitutions,
    trackOneRepMax:
      typeof item.trackOneRepMax === 'boolean'
        ? item.trackOneRepMax
        : modality === 'weightlifting' && equipment.includes('barbell'),
    isCustom: true,
  };

  movementsMap.set(id, movement);

  if (trimmedVideo) {
    videoOverrides[id] = {
      videoUrl: trimmedVideo,
      coachNote: coachNote || undefined,
      updatedAt: nowIso,
    };
  }
}

function ingestVideoOverrideMap(
  source: Record<string, unknown>,
  nowIso: string,
  warnings: string[],
  errors: string[],
  videoOverrides: Record<string, CoachVideoOverride>
): void {
  for (const [rawKey, value] of Object.entries(source)) {
    const id = slugifyMovementId(rawKey);
    if (!id) continue;

    if (typeof value === 'string') {
      const url = value.trim();
      if (!url) continue;
      if (!isSafeVideoUrl(url)) {
        errors.push(`Video eşleştirme (${id}): Geçersiz URL "${url}".`);
        continue;
      }
      videoOverrides[id] = { videoUrl: url, updatedAt: nowIso };
      continue;
    }

    if (value && typeof value === 'object') {
      const rec = value as Record<string, unknown>;
      const url =
        (typeof rec.videoUrl === 'string' ? rec.videoUrl : undefined) ??
        (typeof rec.video_url === 'string' ? rec.video_url : undefined) ??
        '';
      const trimmed = url.trim();
      if (!trimmed) {
        warnings.push(`Video eşleştirme (${id}): videoUrl boş olduğu için atlandı.`);
        continue;
      }
      if (!isSafeVideoUrl(trimmed)) {
        errors.push(`Video eşleştirme (${id}): Geçersiz URL "${trimmed}".`);
        continue;
      }
      const note =
        (
          (typeof rec.coachNote === 'string' ? rec.coachNote : undefined) ??
          (typeof rec.coach_note === 'string' ? rec.coach_note : undefined) ??
          ''
        ).trim();
      const updatedAt =
        typeof rec.updatedAt === 'string' && rec.updatedAt.trim() ? rec.updatedAt.trim() : nowIso;
      videoOverrides[id] = {
        videoUrl: trimmed,
        coachNote: note || undefined,
        updatedAt,
      };
    }
  }
}

export function parseBulkImport(
  rawText: string,
  fileName: string,
  existingIds: Set<string>
): BulkImportResult {
  const cleaned = rawText.replace(/^\uFEFF/, '').trim();
  const warnings: string[] = [];
  const errors: string[] = [];
  const movementsMap = new Map<string, Movement>();
  const videoOverrides: Record<string, CoachVideoOverride> = {};
  const nowIso = new Date().toISOString();

  if (!cleaned) {
    return {
      movements: [],
      videoOverrides: {},
      warnings: [],
      errors: ['İçe aktarılacak içerik boş. Bir CSV veya JSON dosyası seçin ya da yapıştırın.'],
    };
  }

  if (cleaned.length > MAX_IMPORT_CHARS) {
    return {
      movements: [],
      videoOverrides: {},
      warnings: [],
      errors: ['Dosya boyutu 2 MB sınırını aşıyor. Lütfen içeriği bölerek içe aktarın.'],
    };
  }

  const isJson =
    fileName.toLowerCase().endsWith('.json') || cleaned.startsWith('{') || cleaned.startsWith('[');

  if (isJson) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return {
        movements: [],
        videoOverrides: {},
        warnings: [],
        errors: ['JSON sözdizimi okunamadı. Lütfen geçerli bir JSON dosyası kullanın.'],
      };
    }

    if (Array.isArray(parsed)) {
      if (parsed.length > MAX_IMPORT_ROWS) {
        return {
          movements: [],
          videoOverrides: {},
          warnings: [],
          errors: [`Tek seferde en fazla ${MAX_IMPORT_ROWS} kayıt içe aktarılabilir.`],
        };
      }
      parsed.forEach((entry, idx) => {
        if (entry && typeof entry === 'object') {
          normalizeJsonMovement(
            entry as Record<string, unknown>,
            `Kayıt #${idx + 1}`,
            existingIds,
            nowIso,
            warnings,
            errors,
            movementsMap,
            videoOverrides
          );
        } else {
          warnings.push(`Kayıt #${idx + 1}: Geçersiz nesne biçimi, atlandı.`);
        }
      });
    } else if (parsed && typeof parsed === 'object') {
      const root = parsed as Record<string, unknown>;
      const hasStructuredKeys =
        Array.isArray(root.movements) ||
        (root.videoOverrides && typeof root.videoOverrides === 'object') ||
        (root.coachVideos && typeof root.coachVideos === 'object');

      if (hasStructuredKeys) {
        if (root.videoOverrides && typeof root.videoOverrides === 'object') {
          ingestVideoOverrideMap(
            root.videoOverrides as Record<string, unknown>,
            nowIso,
            warnings,
            errors,
            videoOverrides
          );
        }
        if (root.coachVideos && typeof root.coachVideos === 'object') {
          ingestVideoOverrideMap(
            root.coachVideos as Record<string, unknown>,
            nowIso,
            warnings,
            errors,
            videoOverrides
          );
        }
        if (Array.isArray(root.movements)) {
          if (root.movements.length > MAX_IMPORT_ROWS) {
            return {
              movements: [],
              videoOverrides: {},
              warnings: [],
              errors: [`Tek seferde en fazla ${MAX_IMPORT_ROWS} hareket içe aktarılabilir.`],
            };
          }
          root.movements.forEach((entry, idx) => {
            if (entry && typeof entry === 'object') {
              normalizeJsonMovement(
                entry as Record<string, unknown>,
                `Hareket #${idx + 1}`,
                existingIds,
                nowIso,
                warnings,
                errors,
                movementsMap,
                videoOverrides
              );
            }
          });
        }
      } else if ('name' in root && ('modality' in root || 'summary' in root || 'steps' in root)) {
        normalizeJsonMovement(
          root,
          'Kayıt #1',
          existingIds,
          nowIso,
          warnings,
          errors,
          movementsMap,
          videoOverrides
        );
      } else {
        // Doğrudan { [movementId]: { videoUrl, coachNote } } veya { [movementId]: "url" } haritası
        ingestVideoOverrideMap(root, nowIso, warnings, errors, videoOverrides);
      }
    } else {
      errors.push('JSON içeriği bir nesne veya dizi olmalıdır.');
    }

    if (movementsMap.size === 0 && Object.keys(videoOverrides).length === 0 && errors.length === 0) {
      warnings.push('Dosyada içe aktarılacak yeni hareket veya video bağlantısı bulunamadı.');
    }

    return {
      movements: Array.from(movementsMap.values()),
      videoOverrides,
      warnings,
      errors,
    };
  }

  // CSV ayrıştırma
  const rows = parseCsvText(cleaned);
  if (rows.length < 2) {
    return {
      movements: [],
      videoOverrides: {},
      warnings: [],
      errors: ['CSV dosyasında başlık satırına ek olarak en az bir veri satırı bulunmalıdır.'],
    };
  }

  if (rows.length - 1 > MAX_IMPORT_ROWS) {
    return {
      movements: [],
      videoOverrides: {},
      warnings: [],
      errors: [`CSV dosyasında en fazla ${MAX_IMPORT_ROWS} veri satırı içe aktarılabilir.`],
    };
  }

  const CSV_HEADER_ALIASES: Record<string, string> = {
    hareket_id: 'id',
    movement_id: 'id',
    hareket_adi: 'name',
    hareket: 'name',
    videourl: 'video_url',
    video: 'video_url',
    video_link: 'video_url',
    video_linki: 'video_url',
    coachnote: 'coach_note',
    hoca_notu: 'coach_note',
    not: 'coach_note',
  };

  const headers = rows[0].map((h) => {
    const normalized = normalizeTurkishAscii(h).trim().replace(/\s+/g, '_');
    return CSV_HEADER_ALIASES[normalized] ?? normalized;
  });
  if (!headers.includes('id') && !headers.includes('name')) {
    return {
      movements: [],
      videoOverrides: {},
      warnings: [],
      errors: ['CSV başlık satırında en az "id" veya "name" sütunu bulunmalıdır.'],
    };
  }

  for (let r = 1; r < rows.length; r += 1) {
    const cells = rows[r];
    const rowObj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (!key) continue;
      rowObj[key] = (cells[c] ?? '').trim();
    }

    buildMovementFromFlatRow(
      rowObj,
      `Satır ${r + 1}`,
      existingIds,
      nowIso,
      warnings,
      errors,
      movementsMap,
      videoOverrides
    );
  }

  if (movementsMap.size === 0 && Object.keys(videoOverrides).length === 0 && errors.length === 0) {
    warnings.push('CSV dosyasında aktarılacak yeni hareket veya geçerli video bağlantısı bulunamadı.');
  }

  return {
    movements: Array.from(movementsMap.values()),
    videoOverrides,
    warnings,
    errors,
  };
}
