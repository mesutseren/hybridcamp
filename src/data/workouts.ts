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
    equipmentByLevel: {
      beginner: ['dumbbell', 'rings', 'resistance_band'],
      intermediate: ['barbell', 'pullup_bar', 'resistance_band'],
    },
    focus: 'Yüksek Yoğunluk · İtiş & Çekiş',
    description:
      'Fonksiyonel antrenman dünyasının en ünlü kısa ve yakıcı Benchmark WOD’u. Klasik şema 21-15-9’dur; başlangıç seviyesinde 15-12-9 olarak ölçeklenir.',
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
        titleByLevel: {
          beginner: 'Ana WOD — 15-12-9 For Time (Başlangıç Ölçeği)',
        },
        subtitle: 'Time Cap: 10 dk',
        timeCapSec: 600,
        restBetweenMovementsSec: 10,
        instructions:
          '21 Thruster → 21 Pull-Up → 15 Thruster → 15 Pull-Up → 9 Thruster → 9 Pull-Up sırasıyla en kısa sürede tamamla. Gerekirse set aralarında 10–15 sn kısa nefes molaları ver.',
        instructionsByLevel: {
          beginner:
            '15 Dumbbell Thruster → 15 Ring Row / Bantlı Pull-Up → 12 → 9 sırasıyla en kısa sürede tamamla. (Klasik Fran şeması 21-15-9’dur; başlangıçta teknik akıcılık için 15-12-9 uygulanır.)',
        },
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
    equipmentByLevel: {
      beginner: ['rings', 'bodyweight'],
      intermediate: ['pullup_bar', 'resistance_band', 'bodyweight'],
    },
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
        titleByLevel: {
          beginner: 'Ana WOD — 20 dk AMRAP (5-8-12 Başlangıç Ölçeği)',
        },
        subtitle: 'Mümkün olduğunca çok tur',
        durationSec: 1200,
        restBetweenRoundsSec: 15,
        instructions:
          '20 dakika boyunca 5 Pull-Up + 10 Push-Up + 15 Air Squat döngüsünü tekrarla. Orta seviyede her tur sonunda 15 sn kısa dinlenme eklemek formu korur.',
        instructionsByLevel: {
          beginner:
            '20 dakika boyunca 5 Ring Row + 8 Eğimli Push-Up + 12 Air Squat döngüsünü tekrarla (klasik Rx şeması 5-10-15’tir). Tur sonlarında 20 sn kontrollü dinlenme al.',
        },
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
    equipmentByLevel: {
      beginner: ['kettlebell', 'rings', 'bodyweight'],
      intermediate: ['kettlebell', 'pullup_bar', 'resistance_band', 'bodyweight'],
    },
    focus: 'Koşu + Arka Zincir + Kavrama',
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
        titleByLevel: {
          beginner: 'Ana WOD — 3 Tur For Time (250m / 15 / 10 Başlangıç)',
        },
        subtitle: 'Time Cap: 15 dk',
        rounds: 3,
        timeCapSec: 900,
        restBetweenRoundsSec: 20,
        instructions: '3 tur boyunca 400m Koşu + 21 Kettlebell Swing + 12 Pull-Up. Orta seviyede tur arası 15 sn kısa nefes molası ver.',
        instructionsByLevel: {
          beginner:
            '3 tur boyunca 250 m Koşu/Tempolu Yürüyüş + 15 Russian KB Swing + 10 Ring Row tamamla (klasik Rx: 400m / 21 / 12). Tur arası 30 sn dinlen.',
        },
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
        titleByLevel: {
          beginner: 'Ana WOD — 60-50-40-30-20 / 30-25-20-15-10 (Başlangıç)',
          intermediate: 'Ana WOD — 30-25-20-15-10 / 40-30-25-15-10 (Orta)',
        },
        subtitle: 'Time Cap: 12 dk',
        timeCapSec: 720,
        restBetweenMovementsSec: 10,
        instructions: '50-40-30-20-10 tekrar şemasında sırayla Double-Under ve AbMat Sit-Up tamamla.',
        instructionsByLevel: {
          beginner:
            'Her turda sırayla 60-50-40-30-20 Single-Under (tek çevirme) ve 30-25-20-15-10 AbMat Sit-Up tamamla. (Klasik Rx: 50-40-30-20-10 Double-Under & Sit-Up.)',
          intermediate:
            'Her turda sırayla 30-25-20-15-10 Double-Under ve 40-30-25-15-10 AbMat Sit-Up tamamla. (Klasik Rx: 50-40-30-20-10.)',
        },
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
    equipmentByLevel: {
      beginner: ['dumbbell'],
    },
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
    equipmentByLevel: {
      beginner: ['rings', 'bodyweight'],
      intermediate: ['pullup_bar', 'resistance_band', 'bodyweight'],
    },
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
        titleByLevel: {
          beginner: 'Hero WOD — Yarım Murph (800m · 50 / 100 / 150)',
          intermediate: 'Hero WOD — 3/4 Murph (1200m · 75 / 150 / 225)',
        },
        subtitle: 'Time Cap: 60 dk · Orta kısım bölünebilir',
        timeCapSec: 3600,
        restBetweenMovementsSec: 15,
        instructions:
          'Başta 1600m Koşu → Ortada 100 Pull-Up / 200 Push-Up / 300 Air Squat (20 tur 5-10-15 olarak bölünebilir) → Sonda 1600m Koşu.',
        instructionsByLevel: {
          beginner:
            'Yarım Murph: Başta 800 m Koşu → Ortada 50 Ring Row / 100 Eğimli Push-Up / 150 Air Squat (10 tur 5-10-15 şeklinde böl) → Sonda 800 m Koşu. (Klasik Rx: 1600m / 100-200-300.)',
          intermediate:
            '3/4 Murph: Başta 1200 m Koşu → Ortada 75 Bantlı Pull-Up / 150 Push-Up / 225 Air Squat (15 tur 5-10-15 şeklinde böl) → Sonda 1200 m Koşu. (Klasik Rx: 1600m / 100-200-300.)',
        },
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
  {
    id: 'benchmark-dt',
    title: 'DT — HALTER KOMPLEKSİ',
    category: 'benchmark',
    benchmarkGroup: 'Hero',
    primaryFormat: 'for_time',
    estimatedMinutes: 25,
    equipment: ['barbell'],
    focus: 'Barbell Cycling · Kavrama & Patlayıcı Güç',
    description:
      'Efsanevi 5 turluk halter kompleksi: her turda 12 Deadlift, 9 Hang Power Clean ve 6 Push Jerk. Kavrama yönetimi ve akıcı bar geçişlerinin en keskin sınavıdır.',
    coachStrategy:
      'En kritik taktik: 11. Deadlift’ten sonra barı 3 saniye bırak, nefes al; 12. Deadlift ile kalkıp hiç bırakmadan Hang Power Clean’e bağla. Aynı stratejiyi 8+1 Clean → Push Jerk geçişinde uygula.',
    blocks: [
      {
        id: 'dt-warmup',
        type: 'warmup',
        format: 'rounds_with_rest',
        title: 'Arka Zincir & Bar Isınması',
        rounds: 2,
        restBetweenRoundsSec: 30,
        instructions: 'Boş barla 2 akıcı tur RDL ve omuz açışı; bel ve ön kolları komplekse hazırla.',
        exercises: [
          {
            movementId: 'romanian-deadlift',
            byLevel: {
              beginner: { reps: '8', weightKg: { male: 20, female: 15 }, restSec: 15, note: '3 sn kontrollü iniş' },
              intermediate: { reps: '8', weightKg: { male: 30, female: 20 }, restSec: 15 },
              experienced: { reps: '10', weightKg: { male: 40, female: 25 }, restSec: 15 },
              expert: { reps: '10', weightKg: { male: 50, female: 35 }, restSec: 10 },
            },
          },
        ],
      },
      {
        id: 'dt-wod',
        type: 'metcon',
        format: 'for_time',
        title: 'Ana WOD — 5 Tur DT For Time',
        subtitle: 'Time Cap: 12 dk · 12-9-6 Halter Kompleksi',
        rounds: 5,
        timeCapSec: 720,
        restBetweenRoundsSec: 20,
        instructions:
          '5 tur boyunca 12 Deadlift + 9 Hang Power Clean + 6 Push Jerk tamamla. Ağırlığı her turda 9 Hang Power Clean’i en fazla 2 parçada bitirebileceğin düzeyde seç.',
        exercises: [
          {
            movementId: 'deadlift',
            byLevel: {
              beginner: { reps: '12', weightKg: { male: 35, female: 25 }, restSec: 15, note: '6+5+1 bölerek kavramayı koru.' },
              intermediate: { reps: '12', weightKg: { male: 50, female: 35 }, restSec: 10, note: '11+1 geçiş taktiği uygula.' },
              experienced: { reps: '12', weightKg: { male: 70, female: 47.5 }, restSec: 5, note: 'Standart Rx DT ağırlığı (155/105 lb).' },
              expert: { reps: '12', weightKg: { male: 85, female: 57.5 }, restSec: 0, note: 'Ağır DT (Rx+) — keskin Hook Grip.' },
            },
          },
          {
            movementId: 'hang-power-clean',
            byLevel: {
              beginner: { reps: '9', weightKg: { male: 35, female: 25 }, restSec: 15 },
              intermediate: { reps: '9', weightKg: { male: 50, female: 35 }, restSec: 10 },
              experienced: { reps: '9', weightKg: { male: 70, female: 47.5 }, restSec: 5, note: '5+3+1 veya 8+1 böl.' },
              expert: { reps: '9', weightKg: { male: 85, female: 57.5 }, restSec: 0 },
            },
          },
          {
            movementId: 'push-jerk',
            byLevel: {
              beginner: { reps: '6', weightKg: { male: 35, female: 25 }, variationOverride: 'Push Press veya Push Jerk', restSec: 25 },
              intermediate: { reps: '6', weightKg: { male: 50, female: 35 }, restSec: 15 },
              experienced: { reps: '6', weightKg: { male: 70, female: 47.5 }, restSec: 10, note: 'Kesintisiz 6 tekrar hedefle.' },
              expert: { reps: '6', weightKg: { male: 85, female: 57.5 }, restSec: 0 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hybrid-canakkale-engine',
    title: 'ÇANAKKALE HİBRİT MOTORU',
    category: 'engine',
    primaryFormat: 'for_time',
    estimatedMinutes: 30,
    equipment: ['bike', 'kettlebell', 'dumbbell', 'bodyweight'],
    focus: 'Hibrit Kondisyon · Taşıma Gücü & Kor',
    description:
      'HYBRID CAMP Çanakkale imzalı 4 turluk hibrit dayanıklılık testi: Air Bike kalori patlaması, ağır Farmer’s Carry, Goblet Squat ve Plank stabilitesi.',
    coachStrategy:
      'Air Bike’ta 1. turda aşırı sprint atıp bacaklarını kilitleme; sürdürülebilir RPM bul. Farmer’s Carry’de kısa seri adımlarla omuzları dik tut, Plank’ta nefesi düzenle.',
    blocks: [
      {
        id: 'canakkale-wod',
        type: 'metcon',
        format: 'for_time',
        title: 'Ana WOD — 4 Tur Hibrit Akış',
        subtitle: 'Time Cap: 18 dk',
        rounds: 4,
        timeCapSec: 1080,
        restBetweenMovementsSec: 10,
        instructions:
          '4 tur boyunca 4 istasyonu sırayla tamamla. Amaç tüm turları benzer tempoda, taşıma ve kor formunu bozmadan bitirmektir.',
        exercises: [
          {
            movementId: 'assault-bike',
            byLevel: {
              beginner: { reps: '10 cal', restSec: 15, note: 'Sabit 50–55 RPM tempo.' },
              intermediate: { reps: '14 cal', restSec: 10 },
              experienced: { reps: '18 cal (E) / 14 cal (K)', restSec: 5 },
              expert: { reps: '24 cal (E) / 18 cal (K)', restSec: 0 },
            },
          },
          {
            movementId: 'farmers-carry',
            byLevel: {
              beginner: { reps: '30 m', weightKg: { male: 16, female: 10, label: '(El başı)' }, restSec: 15 },
              intermediate: { reps: '40 m', weightKg: { male: 24, female: 16, label: '(El başı)' }, restSec: 10 },
              experienced: { reps: '50 m', weightKg: { male: 32, female: 24, label: '(El başı)' }, restSec: 5 },
              expert: { reps: '60 m', weightKg: { male: 36, female: 24, label: '(El başı)' }, restSec: 0 },
            },
          },
          {
            movementId: 'goblet-squat',
            byLevel: {
              beginner: { reps: '12', weightKg: { male: 12, female: 8 }, restSec: 15 },
              intermediate: { reps: '15', weightKg: { male: 16, female: 12 }, restSec: 10 },
              experienced: { reps: '18', weightKg: { male: 24, female: 16 }, restSec: 5 },
              expert: { reps: '20', weightKg: { male: 32, female: 24 }, restSec: 0 },
            },
          },
          {
            movementId: 'plank-hold',
            byLevel: {
              beginner: { reps: '30 sn', restSec: 20 },
              intermediate: { reps: '40 sn', restSec: 15 },
              experienced: { reps: '50 sn', restSec: 10 },
              expert: { reps: '60 sn', variationOverride: 'Ağırlıklı veya RKC Plank', restSec: 0 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'daily-dikey-zirve',
    title: 'DİKEY ZİRVE (16 DK AMRAP)',
    category: 'daily_wod',
    primaryFormat: 'amrap',
    estimatedMinutes: 28,
    equipment: ['rope', 'rings', 'dumbbell', 'bodyweight'],
    focus: 'Halat Tırmanışı · Halka Dips · Çift DB & Kor',
    description:
      'Üst vücut çekiş-itiş dayanıklılığını çift dumbbell bacak motoru ve jimnastik kor kontrolüyle birleştiren 16 dakikalık tempolu AMRAP.',
    coachStrategy:
      'Halat tırmanışında bacak kilidini (J-Hook) sağlam kurarak kollarını koru. Ring Dip’lerde tükenmeye yaklaşmadan 2–3 tekrar kala kısa mola ver; Hollow Hold’da beli zemine yapıştır.',
    blocks: [
      {
        id: 'dikey-warmup',
        type: 'warmup',
        format: 'rounds_with_rest',
        title: 'Halka Çekiş & Omuz Isınması',
        rounds: 2,
        restBetweenRoundsSec: 30,
        instructions: '2 tur kontrollü Ring Row ile kürek kemiklerini ve kavramayı tırmanışa hazırla.',
        exercises: [
          {
            movementId: 'ring-row',
            byLevel: {
              beginner: { reps: '8', variationOverride: '45° Dik Ring Row', restSec: 20 },
              intermediate: { reps: '10', variationOverride: '30° Ring Row', restSec: 15 },
              experienced: { reps: '12', variationOverride: 'Yatay Ring Row', restSec: 15 },
              expert: { reps: '12', variationOverride: 'Ayaklar Kutuda Ring Row', restSec: 10 },
            },
          },
        ],
      },
      {
        id: 'dikey-wod',
        type: 'metcon',
        format: 'amrap',
        title: 'Ana WOD — 16 dk AMRAP',
        subtitle: 'Mümkün olduğunca çok tur',
        durationSec: 960,
        restBetweenRoundsSec: 15,
        instructions:
          '16 dakika boyunca 4 istasyonu akıcı bir ritimle dön. Halat inişlerinde her zaman el-el kontrollü in.',
        exercises: [
          {
            movementId: 'rope-climb',
            byLevel: {
              beginner: { reps: '6 çekiş', variationOverride: 'Ring Row veya Yerden Halat Çekişi', restSec: 15 },
              intermediate: { reps: '1 tırmanış', variationOverride: '3.5 m Kontrollü Halat Tırmanışı', restSec: 10 },
              experienced: { reps: '2 tırmanış', variationOverride: '4.5 m Rx Halat Tırmanışı', restSec: 5 },
              expert: { reps: '2 tırmanış', variationOverride: '1 Legless + 1 Standart Tırmanış', restSec: 0 },
            },
          },
          {
            movementId: 'ring-dip',
            byLevel: {
              beginner: { reps: '8', variationOverride: 'Kutu Dips / Bantlı Ring Dip', restSec: 15 },
              intermediate: { reps: '8', variationOverride: 'Bantlı Ring Dip / Paralel Dip', restSec: 10 },
              experienced: { reps: '10', variationOverride: 'Standart Ring Dip (Rx)', restSec: 5 },
              expert: { reps: '12', variationOverride: 'Strict Ring Dip (RTO)', restSec: 0 },
            },
          },
          {
            movementId: 'dumbbell-thruster',
            byLevel: {
              beginner: { reps: '8', weightKg: { male: 10, female: 6, label: '(Çift DB)' }, restSec: 15 },
              intermediate: { reps: '10', weightKg: { male: 15, female: 10, label: '(Çift DB)' }, restSec: 10 },
              experienced: { reps: '12', weightKg: { male: 22.5, female: 15, label: '(Çift DB)' }, restSec: 5 },
              expert: { reps: '14', weightKg: { male: 25, female: 17.5, label: '(Çift DB)' }, restSec: 0 },
            },
          },
          {
            movementId: 'hollow-hold',
            byLevel: {
              beginner: { reps: '20 sn', variationOverride: 'Tuck Hollow Hold', restSec: 20 },
              intermediate: { reps: '30 sn', variationOverride: 'Tek Bacak Açık Hollow', restSec: 15 },
              experienced: { reps: '35 sn', variationOverride: 'Standart Hollow Hold', restSec: 10 },
              expert: { reps: '25 tekrar', variationOverride: 'Hollow Body Rock', restSec: 0 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'strength-denge-kontrol',
    title: 'DENGE VE KONTROL (16 DK EMOM)',
    category: 'strength_metcon',
    primaryFormat: 'emom',
    estimatedMinutes: 26,
    equipment: ['barbell', 'kettlebell', 'pullup_bar', 'bodyweight'],
    focus: 'Baş Üstü Stabilite · Tek Bacak · Jimnastik',
    description:
      'Teknik ustalık ve gövde kontrolüne adanmış 4 istasyonlu 16 dakikalık EMOM: Overhead Squat, Pistol Squat, Turkish Get-Up ve Chest-to-Bar Pull-Up.',
    coachStrategy:
      'Bu seans hız yarışı değil kalite sınavıdır. Her dakika 35–42 saniye içinde keskin formla bitirip kalan 18–25 saniyede nabzını düşür.',
    blocks: [
      {
        id: 'denge-emom',
        type: 'metcon',
        format: 'emom',
        title: '16 Dakika Teknik EMOM (4 Tur × 4 İstasyon)',
        subtitle: 'Dk 1: OHS · Dk 2: Pistol Squat · Dk 3: Turkish Get-Up · Dk 4: Chest-to-Bar',
        durationSec: 960,
        rounds: 16,
        intervalSec: 60,
        instructions:
          'Her dakika başında ilgili istasyonu kusursuz formda tamamla. Denge gerektiren hareketlerde acele etme.',
        exercises: [
          {
            movementId: 'overhead-squat',
            byLevel: {
              beginner: { reps: '6 (Dk 1)', weightKg: { male: 15, female: 10 }, variationOverride: 'PVC / Boş Bar OHS', restSec: 25 },
              intermediate: { reps: '5 (Dk 1)', weightKg: { percent1RM: 65 }, restSec: 22 },
              experienced: { reps: '5 (Dk 1)', weightKg: { percent1RM: 72 }, restSec: 20 },
              expert: { reps: '4 (Dk 1)', weightKg: { percent1RM: 80 }, restSec: 18 },
            },
          },
          {
            movementId: 'pistol-squat',
            byLevel: {
              beginner: { reps: '8 toplam (Dk 2)', variationOverride: 'Kutu Hedefli Tek Bacak Squat', restSec: 25 },
              intermediate: { reps: '8 toplam (Dk 2)', variationOverride: 'Topuk Destekli / Bantlı Pistol', restSec: 22 },
              experienced: { reps: '10 toplam (Dk 2)', variationOverride: 'Alternating Pistol Squat (Rx)', restSec: 20 },
              expert: { reps: '12 toplam (Dk 2)', weightKg: { male: 12, female: 8 }, variationOverride: 'Ağırlıklı Pistol Squat', restSec: 18 },
            },
          },
          {
            movementId: 'turkish-get-up',
            byLevel: {
              beginner: { reps: '2 toplam (Dk 3)', weightKg: { male: 8, female: 6 }, restSec: 25, note: '1 sağ + 1 sol kontrollü' },
              intermediate: { reps: '2 toplam (Dk 3)', weightKg: { male: 12, female: 8 }, restSec: 20 },
              experienced: { reps: '2 toplam (Dk 3)', weightKg: { male: 16, female: 12 }, restSec: 18 },
              expert: { reps: '2 toplam (Dk 3)', weightKg: { male: 24, female: 16 }, restSec: 15 },
            },
          },
          {
            movementId: 'chest-to-bar',
            byLevel: {
              beginner: { reps: '8 (Dk 4)', variationOverride: 'Göğüs Temaslı Ring Row', restSec: 25 },
              intermediate: { reps: '8 (Dk 4)', variationOverride: 'Bantlı / Standart Pull-Up', restSec: 20 },
              experienced: { reps: '10 (Dk 4)', variationOverride: 'Kipping Chest-to-Bar (Rx)', restSec: 18 },
              expert: { reps: '12 (Dk 4)', variationOverride: 'Unbroken Chest-to-Bar', restSec: 15 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'engine-bes-istasyon',
    title: 'BEŞ İSTASYON MOTORU',
    category: 'engine',
    primaryFormat: 'rounds_with_rest',
    estimatedMinutes: 32,
    equipment: ['wall_ball', 'barbell', 'box', 'rower', 'pullup_bar'],
    focus: '5 Dakikalık Yüksek İş · 1 Dk Dinlenme × 3 Tur',
    description:
      'Önce kısa Bar Muscle-Up / üst vücut patlayıcılık bloğu, ardından klasik 5 istasyonlu (Wall Ball, SDHP, Box Jump, Push Press, Kürek) 3 turluk anaerobik motor sınavı.',
    coachStrategy:
      'Her istasyonda 60 saniye boyunca durmadan puan/tekrar topla; son 5 saniyede ekipmanı bırakıp sıradaki istasyona geç. 3 turun sonunda toplam tekrar + kalori skorunu kaydet!',
    blocks: [
      {
        id: 'bes-istasyon-skill',
        type: 'strength',
        format: 'strength',
        title: 'Beceri Aktivasyonu — Bar Muscle-Up / Çekiş-İtiş',
        subtitle: '3 set · Set arası 90 sn dinlenme',
        rounds: 3,
        restBetweenSetsSec: 90,
        instructions: 'Ana motor öncesi sinir sistemini uyandırmak için 3 temiz, patlayıcı beceri seti uygula.',
        exercises: [
          {
            movementId: 'bar-muscle-up',
            byLevel: {
              beginner: { sets: 3, reps: '6 + 6', variationOverride: 'Ring Row + Kutu Dips', restSec: 90 },
              intermediate: { sets: 3, reps: '4', variationOverride: 'Jumping Bar Muscle-Up / Pull-Up + Dip', restSec: 90 },
              experienced: { sets: 3, reps: '3', variationOverride: 'Bar Muscle-Up (veya 6 C2B)', restSec: 90 },
              expert: { sets: 3, reps: '5', variationOverride: 'Unbroken Bar Muscle-Up', restSec: 90 },
            },
          },
        ],
      },
      {
        id: 'bes-istasyon-main',
        type: 'metcon',
        format: 'rounds_with_rest',
        title: 'Ana WOD — 3 Tur × 5 İstasyon + 60 sn Dinlenme',
        subtitle: 'Her istasyon 60 sn maks tekrar/kalori · Tur arası 60 sn dinlenme',
        rounds: 3,
        restBetweenRoundsSec: 60,
        restBetweenMovementsSec: 5,
        instructions:
          '3 tur boyunca 5 istasyonu arka arkaya dön (istasyon başı ~60 sn). Her 5 istasyon sonunda tam 60 saniye dinlen.',
        exercises: [
          {
            movementId: 'wall-ball',
            byLevel: {
              beginner: { reps: '60 sn maks', weightKg: { male: 6, female: 4 }, restSec: 5 },
              intermediate: { reps: '60 sn maks', weightKg: { male: 7, female: 5 }, restSec: 5 },
              experienced: { reps: '60 sn maks', weightKg: { male: 9, female: 6 }, restSec: 5 },
              expert: { reps: '60 sn maks', weightKg: { male: 10, female: 7 }, restSec: 0 },
            },
          },
          {
            movementId: 'sdhp',
            byLevel: {
              beginner: { reps: '60 sn maks', weightKg: { male: 16, female: 12 }, variationOverride: 'Kettlebell SDHP', restSec: 5 },
              intermediate: { reps: '60 sn maks', weightKg: { male: 30, female: 20 }, restSec: 5 },
              experienced: { reps: '60 sn maks', weightKg: { male: 35, female: 25 }, restSec: 5 },
              expert: { reps: '60 sn maks', weightKg: { male: 43, female: 30 }, restSec: 0 },
            },
          },
          {
            movementId: 'box-jump',
            byLevel: {
              beginner: { reps: '60 sn maks', variationOverride: 'Box Step-Up (40 cm)', restSec: 5 },
              intermediate: { reps: '60 sn maks', variationOverride: 'Box Jump (50/40 cm)', restSec: 5 },
              experienced: { reps: '60 sn maks', variationOverride: 'Box Jump (50 cm Rx)', restSec: 5 },
              expert: { reps: '60 sn maks', variationOverride: 'Box Jump (60/50 cm)', restSec: 0 },
            },
          },
          {
            movementId: 'push-press',
            byLevel: {
              beginner: { reps: '60 sn maks', weightKg: { male: 20, female: 15 }, restSec: 5 },
              intermediate: { reps: '60 sn maks', weightKg: { male: 30, female: 20 }, restSec: 5 },
              experienced: { reps: '60 sn maks', weightKg: { male: 35, female: 25 }, restSec: 5 },
              expert: { reps: '60 sn maks', weightKg: { male: 43, female: 30 }, restSec: 0 },
            },
          },
          {
            movementId: 'rowing',
            byLevel: {
              beginner: { reps: '60 sn maks cal', restSec: 60, note: 'Tur sonu 60 sn tam dinlenme!' },
              intermediate: { reps: '60 sn maks cal', restSec: 60, note: 'Tur sonu 60 sn tam dinlenme!' },
              experienced: { reps: '60 sn maks cal', restSec: 60, note: 'Tur sonu 60 sn tam dinlenme!' },
              expert: { reps: '60 sn maks cal', restSec: 60, note: 'Tur sonu 60 sn tam dinlenme!' },
            },
          },
        ],
      },
    ],
  },
];
