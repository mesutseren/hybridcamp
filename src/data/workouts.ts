import type { Workout } from '../types/training';

export const WORKOUTS: Workout[] = [
  {
    id: 'benchmark-fran',
    title: 'FRAN',
    category: 'benchmark',
    benchmarkGroup: 'The Girls',
    primaryFormat: 'for_time',
    estimatedMinutes: 25,
    equipment: ['barbell', 'pullup_bar'],
    focus: 'Yüksek Yoğunluk · İtiş & Çekiş',
    description:
      'Fonksiyonel antrenman dünyasının en ünlü kısa ve yakıcı Benchmark WOD’u. 21-15-9 tekrar şemasıyla Thruster ve Pull-Up kombinasyonu.',
    coachStrategy:
      'Bu bir sprint antrenmanıdır (hedef 4–9 dk). Ağırlık seni 21’lik sette 2–3 parçadan fazla bölmeye zorluyorsa bir alt seviyeye ölçekle; amaç yüksek nabız ve hızlı geçişlerdir.',
    blocks: [
      {
        id: 'fran-warmup',
        type: 'warmup',
        format: 'rounds_with_rest',
        title: 'Isınma & Mobilite',
        rounds: 2,
        restBetweenRoundsSec: 30,
        instructions: 'Omuz, el bileği ve kalça açılışı için 2 sakin tur; tur arası 30 sn dinlen.',
        exercises: [
          {
            movementId: 'air-squat',
            byLevel: {
              beginner: { reps: '10', restSec: 15, note: 'Yavaş 2 sn iniş' },
              intermediate: { reps: '12', restSec: 15 },
              experienced: { reps: '15', restSec: 15 },
              expert: { reps: '15', restSec: 10 },
            },
          },
          {
            movementId: 'push-up',
            byLevel: {
              beginner: { reps: '6', variationOverride: 'Eğimli Push-Up', restSec: 15 },
              intermediate: { reps: '8', restSec: 15 },
              experienced: { reps: '10', restSec: 15 },
              expert: { reps: '12', restSec: 10 },
            },
          },
          {
            movementId: 'pull-up',
            byLevel: {
              beginner: { reps: '6', variationOverride: 'Ring Row / Scapula Pull', restSec: 20 },
              intermediate: { reps: '6', variationOverride: 'Aktif Asılma + 5 Bantlı Pull-Up', restSec: 20 },
              experienced: { reps: '6', variationOverride: 'Kip Salınımı + 5 Strict Pull-Up', restSec: 20 },
              expert: { reps: '8', variationOverride: 'Strict Pull-Up', restSec: 15 },
            },
          },
        ],
      },
      {
        id: 'fran-wod',
        type: 'metcon',
        format: 'for_time',
        title: 'Ana WOD — 21-15-9 For Time',
        subtitle: 'Time Cap: 10 dk',
        timeCapSec: 600,
        restBetweenMovementsSec: 10,
        instructions:
          '21 Thruster → 21 Pull-Up → 15 Thruster → 15 Pull-Up → 9 Thruster → 9 Pull-Up sırasıyla en kısa sürede tamamla. Gerekirse set aralarında 10–15 sn kısa nefes molaları ver.',
        exercises: [
          {
            movementId: 'thruster',
            byLevel: {
              beginner: {
                reps: '15-12-9',
                weightKg: { male: 10, female: 6, label: '(Çift DB)' },
                variationOverride: 'Dumbbell Thruster',
                restSec: 20,
                note: 'Her blok sonrası 20 sn kontrollü nefes dinlenmesi alabilirsin.',
              },
              intermediate: {
                reps: '21-15-9',
                weightKg: { male: 30, female: 20 },
                restSec: 15,
                note: '21’i 11+10 veya 7+7+7 böl.',
              },
              experienced: {
                reps: '21-15-9',
                weightKg: { male: 43, female: 30 },
                restSec: 10,
                note: 'Standart Rx ağırlık (95/65 lb).',
              },
              expert: {
                reps: '21-15-9',
                weightKg: { male: 52, female: 35 },
                restSec: 0,
                note: 'Rx+ Ağır Fran — hedef kesintisiz (unbroken) turlar.',
              },
            },
          },
          {
            movementId: 'pull-up',
            byLevel: {
              beginner: {
                reps: '15-12-9',
                variationOverride: 'Ring Row veya Direnç Bantlı Pull-Up',
                restSec: 20,
              },
              intermediate: {
                reps: '21-15-9',
                variationOverride: 'Jumping / Bantlı Pull-Up',
                restSec: 15,
              },
              experienced: {
                reps: '21-15-9',
                variationOverride: 'Kipping Pull-Up (Rx)',
                restSec: 10,
              },
              expert: {
                reps: '21-15-9',
                variationOverride: 'Chest-to-Bar Pull-Up (Rx+)',
                restSec: 0,
              },
            },
          },
        ],
      },
      {
        id: 'fran-cooldown',
        type: 'cooldown',
        format: 'rounds_with_rest',
        title: 'Soğuma & Esneme',
        durationSec: 300,
        instructions: '5 dakika yavaş yürüyüş, ardından ön kol, lat (sırt), göğüs ve kalça statik esnemesi (her bölge 45 sn).',
        exercises: [],
      },
    ],
  },
  {
    id: 'benchmark-cindy',
    title: 'CINDY',
    category: 'benchmark',
    benchmarkGroup: 'The Girls',
    primaryFormat: 'amrap',
    estimatedMinutes: 30,
    equipment: ['pullup_bar', 'bodyweight'],
    focus: 'Vücut Ağırlığı Dayanıklılık · Motor',
    description:
      'Sadece vücut ağırlığı ve barfiks barıyla yapılan klasik 20 dakikalık AMRAP. Üst vücut itiş, çekiş ve bacak dayanıklılığını dengeli test eder.',
    coachStrategy:
      'İlk 5 dakikada kendini tut! Push-Up setleri 10. dakikadan sonra zorlaşmaya başlar; baştan itibaren 10’u tek seferde zorlamak yerine gerekirse 6+4 bölerek istikrarlı tur hızı yakala.',
    blocks: [
      {
        id: 'cindy-warmup',
        type: 'warmup',
        format: 'rounds_with_rest',
        title: 'Eklem Isınması',
        rounds: 2,
        restBetweenRoundsSec: 30,
        instructions: '2 tur akıcı ısınma, tur arası 30 sn dinlenme.',
        exercises: [
          {
            movementId: 'air-squat',
            byLevel: {
              beginner: { reps: '10', restSec: 15 },
              intermediate: { reps: '12', restSec: 15 },
              experienced: { reps: '15', restSec: 15 },
              expert: { reps: '15', restSec: 10 },
            },
          },
          {
            movementId: 'push-up',
            byLevel: {
              beginner: { reps: '5', variationOverride: 'Eğimli Push-Up', restSec: 15 },
              intermediate: { reps: '6', restSec: 15 },
              experienced: { reps: '8', restSec: 15 },
              expert: { reps: '10', restSec: 10 },
            },
          },
        ],
      },
      {
        id: 'cindy-wod',
        type: 'metcon',
        format: 'amrap',
        title: 'Ana WOD — 20 dk AMRAP',
        subtitle: 'Mümkün olduğunca çok tur',
        durationSec: 1200,
        restBetweenRoundsSec: 15,
        instructions:
          '20 dakika boyunca 5 Pull-Up + 10 Push-Up + 15 Air Squat döngüsünü tekrarla. Başlangıç/Orta seviyede her tur sonunda 15–20 sn kısa dinlenme eklemek formu korur.',
        exercises: [
          {
            movementId: 'pull-up',
            byLevel: {
              beginner: { reps: '5', variationOverride: 'Ring Row', restSec: 15 },
              intermediate: { reps: '5', variationOverride: 'Bantlı / Jumping Pull-Up', restSec: 10 },
              experienced: { reps: '5', variationOverride: 'Standart Pull-Up (Rx)', restSec: 0 },
              expert: { reps: '5', variationOverride: 'Strict Pull-Up (+9/6 kg Yelek)', restSec: 0 },
            },
          },
          {
            movementId: 'push-up',
            byLevel: {
              beginner: { reps: '8', variationOverride: 'Eğimli Push-Up', restSec: 15 },
              intermediate: { reps: '10', variationOverride: 'Standart veya Diz Üstü Push-Up', restSec: 10 },
              experienced: { reps: '10', variationOverride: 'Standart Push-Up (Rx)', restSec: 0 },
              expert: { reps: '10', variationOverride: 'Yelekli Push-Up (Rx+)', restSec: 0 },
            },
          },
          {
            movementId: 'air-squat',
            byLevel: {
              beginner: { reps: '12', restSec: 20, note: 'Tur sonu 20 sn dinlenme' },
              intermediate: { reps: '15', restSec: 15, note: 'Tur sonu 15 sn dinlenme' },
              experienced: { reps: '15', restSec: 0 },
              expert: { reps: '15', variationOverride: 'Yelekli Air Squat', restSec: 0 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'strength-iron-foundation',
    title: 'DEMİR TEMEL — KUVVET + METCON',
    category: 'strength_metcon',
    primaryFormat: 'strength',
    estimatedMinutes: 45,
    equipment: ['barbell', 'box', 'bodyweight'],
    focus: 'Alt Vücut Kuvveti + Metabolik Bitiş',
    description:
      'Tam teşekküllü bir box seansı: önce set arası 120 sn dinlenmeli 5×5 Back Squat kuvvet bloğu, ardından 12 dakikalık hızlı bir Deadlift + Box Jump + Push-Up AMRAP.',
    coachStrategy:
      'Kuvvet bloğunda 120 saniyelik dinlenmeyi tam kullan, acele etme. WOD kısmına geçtiğinde Deadlift’i belini yormayacak orta ağırlıkta seçip sabit ritimde ak.',
    blocks: [
      {
        id: 'iron-warmup',
        type: 'warmup',
        format: 'rounds_with_rest',
        title: 'Dinamik Isınma & Kalça Aktivasyonu',
        rounds: 2,
        restBetweenRoundsSec: 30,
        instructions: '2 tur, hareketler arası 15 sn geçişle kalça ve bacakları hazırla.',
        exercises: [
          {
            movementId: 'air-squat',
            byLevel: {
              beginner: { reps: '10', restSec: 15 },
              intermediate: { reps: '12', restSec: 15 },
              experienced: { reps: '15', restSec: 15 },
              expert: { reps: '15', restSec: 10 },
            },
          },
          {
            movementId: 'walking-lunge',
            byLevel: {
              beginner: { reps: '10 adım', restSec: 15 },
              intermediate: { reps: '12 adım', restSec: 15 },
              experienced: { reps: '16 adım', restSec: 15 },
              expert: { reps: '16 adım', restSec: 10 },
            },
          },
        ],
      },
      {
        id: 'iron-strength',
        type: 'strength',
        format: 'strength',
        title: 'Kuvvet Bloğu — Back Squat',
        subtitle: 'Set arası 120 sn dinlenme',
        rounds: 5,
        restBetweenSetsSec: 120,
        instructions:
          'Her set arasında mutlaka 2 dakika (120 sn) tam dinlen. Günlükte Back Squat 1RM değerini girdiysen hedef kilon otomatik hesaplanır.',
        exercises: [
          {
            movementId: 'back-squat',
            byLevel: {
              beginner: {
                sets: 4,
                reps: '8',
                weightKg: { male: 25, female: 15 },
                variationOverride: 'Boş Bar / Goblet Squat',
                restSec: 120,
                note: '2 sn kontrollü inişle teknik oturt.',
              },
              intermediate: {
                sets: 5,
                reps: '5',
                weightKg: { percent1RM: 72 },
                restSec: 120,
              },
              experienced: {
                sets: 5,
                reps: '5',
                weightKg: { percent1RM: 80 },
                restSec: 120,
              },
              expert: {
                sets: 5,
                reps: '3',
                weightKg: { percent1RM: 88 },
                restSec: 150,
                note: 'Ağır kuvvet bloğu — 150 sn dinlenme.',
              },
            },
          },
        ],
      },
      {
        id: 'iron-metcon',
        type: 'metcon',
        format: 'amrap',
        title: 'Ana WOD — 12 dk AMRAP',
        subtitle: 'Deadlift + Box Jump + Push-Up',
        durationSec: 720,
        restBetweenMovementsSec: 10,
        instructions: '12 dakika boyunca 3 hareketi sırayla dön. İstasyon geçişlerinde kısa 10 sn nefes payı bırak.',
        exercises: [
          {
            movementId: 'deadlift',
            byLevel: {
              beginner: { reps: '8', weightKg: { male: 40, female: 25 }, restSec: 15 },
              intermediate: { reps: '9', weightKg: { male: 70, female: 45 }, restSec: 10 },
              experienced: { reps: '9', weightKg: { male: 102, female: 70 }, restSec: 10 },
              expert: { reps: '9', weightKg: { male: 125, female: 85 }, restSec: 5 },
            },
          },
          {
            movementId: 'box-jump',
            byLevel: {
              beginner: { reps: '10', variationOverride: 'Box Step-Up (40 cm)', restSec: 15 },
              intermediate: { reps: '12', variationOverride: 'Box Jump (50/40 cm)', restSec: 10 },
              experienced: { reps: '12', variationOverride: 'Box Jump (60/50 cm Rx)', restSec: 10 },
              expert: { reps: '15', variationOverride: 'Box Jump Over (60/50 cm)', restSec: 5 },
            },
          },
          {
            movementId: 'push-up',
            byLevel: {
              beginner: { reps: '8', variationOverride: 'Eğimli Push-Up', restSec: 20 },
              intermediate: { reps: '12', restSec: 15 },
              experienced: { reps: '15', restSec: 10 },
              expert: { reps: '15', variationOverride: 'Hand-Release Push-Up', restSec: 5 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'benchmark-helen',
    title: 'HELEN',
    category: 'benchmark',
    benchmarkGroup: 'The Girls',
    primaryFormat: 'for_time',
    estimatedMinutes: 25,
    equipment: ['kettlebell', 'pullup_bar', 'bodyweight'],
    focus: 'Kardiyo + Arka Zincir + Kavrama',
    description:
      '3 klasik modaliteyi (Koşu, Kettlebell Swing, Pull-Up) mükemmel dengede birleştiren 3 turluk efsane Benchmark.',
    coachStrategy:
      'Koşuyu %80–85 eforla çık ki Kettlebell Swing’i tek seferde (unbroken) yapabil. Kavramanı korumak için Pull-Up’ları 2. ve 3. turda 6+6 bölebilirsin.',
    blocks: [
      {
        id: 'helen-wod',
        type: 'metcon',
        format: 'for_time',
        title: 'Ana WOD — 3 Tur For Time',
        subtitle: 'Time Cap: 15 dk',
        rounds: 3,
        timeCapSec: 900,
        restBetweenRoundsSec: 20,
        instructions: '3 tur boyunca 400m Koşu + 21 Kettlebell Swing + 12 Pull-Up. Başlangıç seviyesinde tur arası 30 sn dinlen.',
        exercises: [
          {
            movementId: 'running',
            byLevel: {
              beginner: { reps: '250 m', note: 'Tempolu koşu veya hızlı yürüyüş', restSec: 15 },
              intermediate: { reps: '400 m', restSec: 10 },
              experienced: { reps: '400 m', restSec: 0 },
              expert: { reps: '400 m', note: 'Yüksek yarış temposu', restSec: 0 },
            },
          },
          {
            movementId: 'kettlebell-swing',
            byLevel: {
              beginner: { reps: '15', weightKg: { male: 12, female: 8 }, variationOverride: 'Russian KB Swing', restSec: 15 },
              intermediate: { reps: '21', weightKg: { male: 16, female: 12 }, variationOverride: 'Russian KB Swing', restSec: 10 },
              experienced: { reps: '21', weightKg: { male: 24, female: 16 }, variationOverride: 'American KB Swing (Rx)', restSec: 0 },
              expert: { reps: '21', weightKg: { male: 32, female: 24 }, variationOverride: 'American KB Swing (Rx+)', restSec: 0 },
            },
          },
          {
            movementId: 'pull-up',
            byLevel: {
              beginner: { reps: '10', variationOverride: 'Ring Row', restSec: 30 },
              intermediate: { reps: '12', variationOverride: 'Bantlı Pull-Up', restSec: 15 },
              experienced: { reps: '12', variationOverride: 'Kipping Pull-Up (Rx)', restSec: 0 },
              expert: { reps: '12', variationOverride: 'Chest-to-Bar Pull-Up (Rx+)', restSec: 0 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'emom-engine-16',
    title: 'EMOM MOTORU (16 DK)',
    category: 'daily_wod',
    primaryFormat: 'emom',
    estimatedMinutes: 28,
    equipment: ['dumbbell', 'kettlebell', 'bodyweight'],
    focus: 'Tempo Disiplini & Otomatik Dinlenme',
    description:
      '4 istasyonlu, 4 döngülük 16 dakikalık EMOM. Her dakika başında hedef işi bitir; artan saniyeler otomatik dinlenmendir + 4. dakika tam toparlanma!',
    coachStrategy:
      'Her çalışma dakikasını 35–42 saniyede bitirecek tekrar ve ağırlık seç. 4. dakika tam dinlenme olduğu için ilk 3 dakikada keskin ve temiz çalış.',
    blocks: [
      {
        id: 'emom16-main',
        type: 'metcon',
        format: 'emom',
        title: '16 Dakika EMOM (4 Tur × 4 İstasyon)',
        subtitle: 'Dk 1: DB Snatch · Dk 2: KB Swing · Dk 3: Burpee · Dk 4: 60 sn Tam Dinlenme',
        durationSec: 960,
        rounds: 16,
        intervalSec: 60,
        restBetweenRoundsSec: 60,
        instructions:
          'Her dakika başında sıradaki istasyonu yap, dakika sonuna kadar dinlen. Her 4. dakikada (Dk 4, 8, 12, 16) 60 saniye tam dinlenme uygula.',
        exercises: [
          {
            movementId: 'dumbbell-snatch',
            byLevel: {
              beginner: { reps: '10 (Dk 1)', weightKg: { male: 12.5, female: 7.5 }, restSec: 25 },
              intermediate: { reps: '12 (Dk 1)', weightKg: { male: 17.5, female: 12.5 }, restSec: 20 },
              experienced: { reps: '16 (Dk 1)', weightKg: { male: 22.5, female: 15 }, restSec: 18 },
              expert: { reps: '20 (Dk 1)', weightKg: { male: 25, female: 17.5 }, restSec: 15 },
            },
          },
          {
            movementId: 'kettlebell-swing',
            byLevel: {
              beginner: { reps: '12 (Dk 2)', weightKg: { male: 12, female: 8 }, variationOverride: 'Russian Swing', restSec: 25 },
              intermediate: { reps: '15 (Dk 2)', weightKg: { male: 16, female: 12 }, restSec: 20 },
              experienced: { reps: '18 (Dk 2)', weightKg: { male: 24, female: 16 }, restSec: 18 },
              expert: { reps: '22 (Dk 2)', weightKg: { male: 28, female: 20 }, restSec: 15 },
            },
          },
          {
            movementId: 'burpee',
            byLevel: {
              beginner: { reps: '8 (Dk 3)', variationOverride: 'Adımlı Burpee', restSec: 60, note: 'Dk 4 komple 60 sn dinlenme!' },
              intermediate: { reps: '10 (Dk 3)', restSec: 60, note: 'Dk 4 komple 60 sn dinlenme!' },
              experienced: { reps: '14 (Dk 3)', restSec: 60, note: 'Dk 4 komple 60 sn dinlenme!' },
              expert: { reps: '18 (Dk 3)', restSec: 60, note: 'Dk 4 komple 60 sn dinlenme!' },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'benchmark-annie',
    title: 'ANNIE',
    category: 'benchmark',
    benchmarkGroup: 'The Girls',
    primaryFormat: 'for_time',
    estimatedMinutes: 18,
    equipment: ['jump_rope', 'bodyweight'],
    focus: 'Koordinasyon · Karın · Hızlı Nefes',
    description:
      '50-40-30-20-10 tekrar merdiveniyle Double-Under ve AbMat Sit-Up. Sadece bir atlama ipiyle 10 dakikanın altında muazzam kondisyon.',
    coachStrategy:
      'Omuzlarını gevşet ve ip takıldığında panik yapmadan derin bir nefesle yeniden başla. Sit-Up’ları hiç durmadan ritmik bir metronom gibi akıt.',
    blocks: [
      {
        id: 'annie-wod',
        type: 'metcon',
        format: 'for_time',
        title: 'Ana WOD — 50-40-30-20-10 For Time',
        subtitle: 'Time Cap: 12 dk',
        timeCapSec: 720,
        restBetweenMovementsSec: 10,
        instructions: '50-40-30-20-10 tekrar şemasında sırayla İp Atlama ve AbMat Sit-Up tamamla.',
        exercises: [
          {
            movementId: 'double-under',
            byLevel: {
              beginner: { reps: '60-50-40-30-20', variationOverride: 'Single-Under (Tek Çevirme)', restSec: 15 },
              intermediate: { reps: '30-25-20-15-10', variationOverride: 'Double-Under (Ölçekli)', restSec: 10 },
              experienced: { reps: '50-40-30-20-10', variationOverride: 'Double-Under (Rx)', restSec: 0 },
              expert: { reps: '50-40-30-20-10', variationOverride: 'Unbroken Double-Under (Hedef <6 dk)', restSec: 0 },
            },
          },
          {
            movementId: 'sit-up',
            byLevel: {
              beginner: { reps: '30-25-20-15-10', restSec: 15 },
              intermediate: { reps: '40-30-25-15-10', restSec: 10 },
              experienced: { reps: '50-40-30-20-10', restSec: 0 },
              expert: { reps: '50-40-30-20-10', variationOverride: 'V-Up veya Hızlı AbMat Sit-Up', restSec: 0 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'interval-burn-rounds',
    title: 'TUR + DİNLENME İNTERVALİ',
    category: 'engine',
    primaryFormat: 'rounds_with_rest',
    estimatedMinutes: 30,
    equipment: ['rower', 'wall_ball', 'bodyweight'],
    focus: 'Anaerobik Patlama + Kontrollü Toparlanma',
    description:
      '4 yüksek yoğunluklu tur ve her tur arasında kesin 90 saniye dinlenme! Dinlenme süresi olduğu için her turda %90+ güç çıkışı hedeflenir.',
    coachStrategy:
      'Her turun bitiş süresini not et. Amaç 4. turun da 1. turla neredeyse aynı sürede bitmesidir. 90 sn dinlenmede oturma, yavaş yürüyerek derin nefes al.',
    blocks: [
      {
        id: 'int-burn-main',
        type: 'metcon',
        format: 'rounds_with_rest',
        title: '4 Tur Yüksek Efor + 90 sn Dinlenme',
        subtitle: 'Her tur arası 90 sn aktif dinlenme',
        rounds: 4,
        workSec: 150,
        restBetweenRoundsSec: 90,
        restBetweenMovementsSec: 10,
        instructions:
          'Her turda 3 hareketi yüksek eforla bitir, hemen ardından zamanlayıcıda 90 sn dinlen ve sonraki tura başla.',
        exercises: [
          {
            movementId: 'rowing',
            byLevel: {
              beginner: { reps: '10 cal (veya 250 m)', restSec: 15 },
              intermediate: { reps: '12 cal (veya 300 m)', restSec: 10 },
              experienced: { reps: '15 cal (veya 400 m)', restSec: 5 },
              expert: { reps: '20 cal (veya 500 m)', restSec: 0 },
            },
          },
          {
            movementId: 'wall-ball',
            byLevel: {
              beginner: { reps: '12', weightKg: { male: 6, female: 4 }, restSec: 15 },
              intermediate: { reps: '15', weightKg: { male: 7, female: 5 }, restSec: 10 },
              experienced: { reps: '18', weightKg: { male: 9, female: 6 }, restSec: 5 },
              expert: { reps: '22', weightKg: { male: 12, female: 9 }, restSec: 0 },
            },
          },
          {
            movementId: 'burpee',
            byLevel: {
              beginner: { reps: '8', variationOverride: 'Adımlı Burpee', restSec: 90, note: 'Tur sonu 90 sn dinlenme' },
              intermediate: { reps: '10', restSec: 90, note: 'Tur sonu 90 sn dinlenme' },
              experienced: { reps: '12', restSec: 90, note: 'Tur sonu 90 sn dinlenme' },
              expert: { reps: '15', restSec: 90, note: 'Tur sonu 90 sn dinlenme' },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'benchmark-grace',
    title: 'GRACE',
    category: 'benchmark',
    benchmarkGroup: 'The Girls',
    primaryFormat: 'for_time',
    estimatedMinutes: 20,
    equipment: ['barbell'],
    focus: 'Olimpik Halter Hızı & Güç Dayanıklılığı',
    description:
      'Sadece tek bir hareket, saf odak: 30 tekrar Clean & Jerk, zamana karşı! Hem teknik verimliliği hem kalp-akciğer patlayıcılığını ölçer.',
    coachStrategy:
      'Dokun-kalk (touch & go) setlerle kendini erken tüketme. Hızlı tekli tekrarlar (her 5–6 saniyede 1 temiz tekrar) 30 tekrarı 3 dakikanın altında bitirmenin sırrıdır.',
    blocks: [
      {
        id: 'grace-wod',
        type: 'metcon',
        format: 'for_time',
        title: 'Ana WOD — 30 Clean & Jerk For Time',
        subtitle: 'Time Cap: 8 dk',
        timeCapSec: 480,
        instructions: '30 tekrarı tam baş üstü kilidiyle en kısa sürede tamamla.',
        exercises: [
          {
            movementId: 'clean-and-jerk',
            byLevel: {
              beginner: {
                reps: '30',
                weightKg: { male: 15, female: 10, label: '(Çift DB)' },
                variationOverride: 'Dumbbell Clean & Push Press',
                restSec: 15,
                note: '5’erli setler arasında 15 sn nefes molası.',
              },
              intermediate: {
                reps: '30',
                weightKg: { male: 43, female: 30 },
                variationOverride: 'Power Clean & Push Jerk',
                restSec: 10,
              },
              experienced: {
                reps: '30',
                weightKg: { male: 61, female: 43 },
                variationOverride: 'Standart Rx Clean & Jerk (135/95 lb)',
                restSec: 0,
              },
              expert: {
                reps: '30',
                weightKg: { male: 75, female: 52 },
                variationOverride: 'Heavy Grace (Rx+)',
                restSec: 0,
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'home-tabata-zero',
    title: 'EVDE EKİPMANSIZ TABATA',
    category: 'home_minimal',
    primaryFormat: 'tabata',
    estimatedMinutes: 22,
    equipment: ['bodyweight'],
    focus: 'Ekipmansız · 20 sn Çalış / 10 sn Dinlen',
    description:
      'Hiçbir ekipman gerektirmeden evde, parkta veya otel odasında uygulayabileceğin 4 istasyonlu tam Tabata antrenmanı. İstasyonlar arası 60 sn dinlenme!',
    coachStrategy:
      '20 saniyede maksimum kaliteli tekrar yap, 10 saniyede hemen sıradaki pozisyonu al. Her 8 turluk istasyon bitiminde 60 saniye tam dinlenme hakkın var.',
    blocks: [
      {
        id: 'tabata-main',
        type: 'metcon',
        format: 'tabata',
        title: 'Tabata Bloğu (20 sn Çalış / 10 sn Dinlen)',
        subtitle: 'İstasyon başı 8 tur · İstasyonlar arası 60 sn dinlenme',
        rounds: 8,
        workSec: 20,
        restBetweenSetsSec: 10,
        restBetweenMovementsSec: 60,
        instructions:
          'Her hareket için 8 tur Tabata (20 sn çalış / 10 sn dinlen) veya 4 hareketi sırayla 2 kez dönerek toplam 8+8 tur uygula. İstasyonlar arası 60 sn dinlen.',
        exercises: [
          {
            movementId: 'air-squat',
            byLevel: {
              beginner: { reps: '20 sn maks', restSec: 10 },
              intermediate: { reps: '20 sn maks', restSec: 10 },
              experienced: { reps: '20 sn maks (12+ hedef)', restSec: 10 },
              expert: { reps: '20 sn Jump Squat', variationOverride: 'Jump Squat', restSec: 10 },
            },
          },
          {
            movementId: 'push-up',
            byLevel: {
              beginner: { reps: '20 sn maks', variationOverride: 'Eğimli Push-Up', restSec: 10 },
              intermediate: { reps: '20 sn maks', restSec: 10 },
              experienced: { reps: '20 sn maks', restSec: 10 },
              expert: { reps: '20 sn Hand-Release Push-Up', restSec: 10 },
            },
          },
          {
            movementId: 'walking-lunge',
            byLevel: {
              beginner: { reps: '20 sn Reverse Lunge', variationOverride: 'Reverse Lunge', restSec: 10 },
              intermediate: { reps: '20 sn Alternating Lunge', restSec: 10 },
              experienced: { reps: '20 sn Walking Lunge', restSec: 10 },
              expert: { reps: '20 sn Jumping Lunge', variationOverride: 'Jumping Lunge', restSec: 10 },
            },
          },
          {
            movementId: 'sit-up',
            byLevel: {
              beginner: { reps: '20 sn Sit-Up', restSec: 60, note: 'İstasyon arası 60 sn dinlenme' },
              intermediate: { reps: '20 sn Sit-Up', restSec: 60 },
              experienced: { reps: '20 sn Sit-Up', restSec: 60 },
              expert: { reps: '20 sn V-Up', variationOverride: 'V-Up', restSec: 60 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'benchmark-murph',
    title: 'MURPH (HERO WOD)',
    category: 'benchmark',
    benchmarkGroup: 'Hero',
    primaryFormat: 'chipper',
    estimatedMinutes: 55,
    equipment: ['pullup_bar', 'bodyweight'],
    focus: 'Zihinsel Dayanıklılık · Uzun Hacim',
    description:
      'Fonksiyonel fitness tarihinin en ikonik Hero WOD’u. Başta ve sonda 1.6 km koşu, ortada 100 Pull-Up, 200 Push-Up, 300 Air Squat.',
    coachStrategy:
      'Ortadaki 100-200-300 hacmini "20 tur × (5 Pull-Up + 10 Push-Up + 15 Air Squat)" şeklinde bölerek yapmak (partitioning) hem formu korur hem toplam süreyi ciddi şekilde iyileştirir.',
    blocks: [
      {
        id: 'murph-wod',
        type: 'metcon',
        format: 'chipper',
        title: 'Hero WOD — Murph',
        subtitle: 'Time Cap: 60 dk · Orta kısım bölünebilir',
        timeCapSec: 3600,
        restBetweenMovementsSec: 15,
        instructions:
          'Başta 1600m Koşu → Ortada 100 Pull-Up / 200 Push-Up / 300 Air Squat (20 tur 5-10-15 olarak bölünebilir) → Sonda 1600m Koşu. Başlangıç seviyesinde "Yarım Murph" uygulanır.',
        exercises: [
          {
            movementId: 'running',
            byLevel: {
              beginner: { reps: '800 m (Baş & Son)', note: 'Yarım Murph ölçeği', restSec: 30 },
              intermediate: { reps: '1200 m (Baş & Son)', restSec: 20 },
              experienced: { reps: '1600 m (Baş & Son)', restSec: 10 },
              expert: { reps: '1600 m (Baş & Son — 9/6 kg Yelek)', restSec: 0 },
            },
          },
          {
            movementId: 'pull-up',
            byLevel: {
              beginner: { reps: '50', variationOverride: 'Ring Row (10×5)', restSec: 20 },
              intermediate: { reps: '75', variationOverride: 'Bantlı Pull-Up (15×5)', restSec: 15 },
              experienced: { reps: '100', variationOverride: 'Standart Pull-Up (20×5)', restSec: 10 },
              expert: { reps: '100', variationOverride: 'Yelekli Pull-Up (Strict/Unpartitioned)', restSec: 0 },
            },
          },
          {
            movementId: 'push-up',
            byLevel: {
              beginner: { reps: '100', variationOverride: 'Eğimli Push-Up (10×10)', restSec: 20 },
              intermediate: { reps: '150', variationOverride: 'Standart Push-Up (15×10)', restSec: 15 },
              experienced: { reps: '200', variationOverride: 'Standart Push-Up (20×10)', restSec: 10 },
              expert: { reps: '200', variationOverride: 'Yelekli Push-Up', restSec: 0 },
            },
          },
          {
            movementId: 'air-squat',
            byLevel: {
              beginner: { reps: '150', note: '10×15 şeklinde böl', restSec: 30 },
              intermediate: { reps: '225', note: '15×15 şeklinde böl', restSec: 20 },
              experienced: { reps: '300', note: '20×15 şeklinde böl', restSec: 10 },
              expert: { reps: '300', variationOverride: 'Yelekli Air Squat', restSec: 0 },
            },
          },
        ],
      },
    ],
  },
];
