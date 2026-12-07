import type { TrainingProgram } from '../types/training';

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'prog-box-4w',
    title: '4 HAFTALIK BOX TEMEL & GÜÇ DÖNGÜSÜ',
    subtitle: 'Halter Kuvveti · Jimnastik Beceri · Karma Metcon (Tüm Seviyeler)',
    targetLevels: ['beginner', 'intermediate', 'experienced', 'expert'],
    weeksCount: 4,
    daysPerWeek: 5,
    description:
      'Tam donanımlı bir Box düzeninde 4 haftada alt/üst vücut kuvvetini, olimpik halter tekniğini, jimnastik kapasitesini ve metabolik motoru sistematik olarak yükselten döngü. Her gün seçili seviyene göre yük, %1RM, tekrar ve varyasyonları otomatik uyarlar.',
    weeks: [
      {
        weekNumber: 1,
        theme: 'Teknik & Hacim Temeli',
        goal: 'Temel kaldırışlarda kusursuz mekanik, orta yükte kaliteli hacim ve sürdürülebilir nefes ritmi kur.',
        days: [
          {
            id: 'box-w1-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'Alt Vücut Kuvvet & Kürek Motoru',
            focus: 'Back Squat Hacim · Arka Zincir · Aerobik Bitirici',
            estimatedMinutes: 45,
            warmupNote:
              '5 dk hafif kürek + 2 tur (10 Air Squat, 8 Glute Bridge, 6 Dünya’nın En İyi Esnemesi) + boş barla 2×6 yavaş Back Squat.',
            mainFormat: 'strength',
            mainInstructions:
              'Önce set arası 120 sn dinlenmeli Back Squat kuvvet bloğunu tamamla. Ardından 3 set RDL ile arka zinciri güçlendir ve 3 turluk kontrollü Kürek bitiricisiyle günü kapat.',
            rounds: 4,
            restBetweenSetsSec: 120,
            restBetweenRoundsSec: 90,
            exercises: [
              {
                movementId: 'back-squat',
                byLevel: {
                  beginner: {
                    sets: 4,
                    reps: '8',
                    weightKg: { male: 30, female: 20 },
                    variationOverride: 'Boş Bar / Hafif Back Squat',
                    restSec: 120,
                    note: '2 sn kontrollü iniş, tam derinlik.',
                  },
                  intermediate: {
                    sets: 4,
                    reps: '8',
                    weightKg: { percent1RM: 68 },
                    restSec: 120,
                    note: 'Son 2 tekrar zorlayıcı ama form temiz.',
                  },
                  experienced: {
                    sets: 4,
                    reps: '8',
                    weightKg: { percent1RM: 72 },
                    restSec: 120,
                    note: 'Her tekrarda net bracing ve dikey çıkış.',
                  },
                  expert: {
                    sets: 5,
                    reps: '6',
                    weightKg: { percent1RM: 78 },
                    restSec: 150,
                    note: 'Dip noktada 1 sn kontrollü duraklama opsiyonel.',
                  },
                },
              },
              {
                movementId: 'romanian-deadlift',
                byLevel: {
                  beginner: { sets: 3, reps: '10', weightKg: { male: 30, female: 20 }, restSec: 75 },
                  intermediate: { sets: 3, reps: '10', weightKg: { male: 55, female: 35 }, restSec: 90 },
                  experienced: { sets: 4, reps: '8', weightKg: { male: 80, female: 52.5 }, restSec: 90 },
                  expert: { sets: 4, reps: '8', weightKg: { male: 100, female: 67.5 }, restSec: 105 },
                },
              },
              {
                movementId: 'rowing',
                byLevel: {
                  beginner: { sets: 3, reps: '300 m', restSec: 90, note: '22–24 SPM teknik odaklı.' },
                  intermediate: { sets: 3, reps: '400 m', restSec: 90, note: 'Sabit 500m split hedefle.' },
                  experienced: { sets: 3, reps: '500 m', restSec: 90, note: 'Güçlü bacak itişi, 26–28 SPM.' },
                  expert: { sets: 4, reps: '500 m', restSec: 90, note: 'Tüm turlarda split sapması <2 sn.' },
                },
              },
            ],
            cooldownNote: '4 dk yavaş yürüyüş + quadriceps, hamstring ve kalça fleksörü statik esnemesi (45 sn/bölge).',
          },
          {
            id: 'box-w1-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: 'Üst Vücut İtiş-Çekiş & Kor AMRAP',
            focus: 'Push Press · Halka Çekişi · Pliometrik Ritim',
            estimatedMinutes: 35,
            warmupNote:
              '3 dk ip atlama/koşu + 2 tur (10 Scapula Push-Up, 8 Ring Row, 10 PVC Passthrough, 15 sn Hollow Hold).',
            mainFormat: 'amrap',
            mainInstructions:
              '14 dakika boyunca 4 istasyonu sabit, sürdürülebilir tempoda dön. Form bozulmadan önce setleri akıllıca böl; tur sonu 15 sn nefes toparlaması alabilirsin.',
            durationSec: 840,
            restBetweenRoundsSec: 15,
            exercises: [
              {
                movementId: 'push-press',
                byLevel: {
                  beginner: { reps: '8', weightKg: { male: 12.5, female: 7.5, label: '(Çift DB)' }, variationOverride: 'Dumbbell Push Press', restSec: 15 },
                  intermediate: { reps: '10', weightKg: { male: 35, female: 25 }, restSec: 10 },
                  experienced: { reps: '10', weightKg: { male: 45, female: 32.5 }, restSec: 5 },
                  expert: { reps: '12', weightKg: { male: 55, female: 37.5 }, restSec: 0 },
                },
              },
              {
                movementId: 'ring-row',
                byLevel: {
                  beginner: { reps: '10', variationOverride: '45° Dik Ring Row', restSec: 15 },
                  intermediate: { reps: '12', variationOverride: '30° Ring Row', restSec: 10 },
                  experienced: { reps: '14', variationOverride: 'Yatay Ring Row', restSec: 5 },
                  expert: { reps: '14', variationOverride: 'Ayaklar Kutuda Ring Row', restSec: 0 },
                },
              },
              {
                movementId: 'box-jump',
                byLevel: {
                  beginner: { reps: '10', variationOverride: 'Box Step-Up (40 cm)', restSec: 15 },
                  intermediate: { reps: '12', variationOverride: 'Box Jump (50/40 cm)', restSec: 10 },
                  experienced: { reps: '14', variationOverride: 'Box Jump (60/50 cm Rx)', restSec: 5 },
                  expert: { reps: '16', variationOverride: 'Box Jump Over (60/50 cm)', restSec: 0 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { reps: '20 sn', variationOverride: 'Tuck Hollow Hold', restSec: 20 },
                  intermediate: { reps: '30 sn', variationOverride: 'Tek Bacak Açık Hollow', restSec: 15 },
                  experienced: { reps: '35 sn', variationOverride: 'Standart Hollow Hold', restSec: 15 },
                  expert: { reps: '30 tekrar', variationOverride: 'Hollow Body Rock', restSec: 10 },
                },
              },
            ],
            cooldownNote: 'Omuz kapsülü, lat duvar esnemesi ve baldır (gastrocnemius/soleus) gevşetme — toplam 5 dk.',
          },
          {
            id: 'box-w1-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'Olimpik Teknik EMOM & Hava Bisikleti',
            focus: 'Hang Power Clean · Kalça Patlaması · Kor',
            estimatedMinutes: 35,
            warmupNote:
              '3 dk hafif Air Bike + Burgener Clean ısınması (boş barla 5 Down-and-Finish, 5 Elbows High & Outside, 5 Muscle Clean, 5 Hang Power Clean).',
            mainFormat: 'emom',
            mainInstructions:
              '16 dakika EMOM (4 istasyon × 4 tur). Her dakika başında hedef işi 35–40 saniyede temiz bitirip kalan saniyelerde dinlen.',
            durationSec: 960,
            rounds: 16,
            restBetweenSetsSec: 20,
            exercises: [
              {
                movementId: 'hang-power-clean',
                byLevel: {
                  beginner: { reps: '5 (Dk 1)', weightKg: { male: 25, female: 15 }, restSec: 25, note: 'Diz üstünden dikey çekişe odaklan.' },
                  intermediate: { reps: '5 (Dk 1)', weightKg: { male: 45, female: 30 }, restSec: 20 },
                  experienced: { reps: '6 (Dk 1)', weightKg: { male: 60, female: 42.5 }, restSec: 18 },
                  expert: { reps: '6 (Dk 1)', weightKg: { male: 75, female: 52.5 }, restSec: 15 },
                },
              },
              {
                movementId: 'kettlebell-swing',
                byLevel: {
                  beginner: { reps: '12 (Dk 2)', weightKg: { male: 12, female: 8 }, variationOverride: 'Russian KB Swing', restSec: 25 },
                  intermediate: { reps: '15 (Dk 2)', weightKg: { male: 16, female: 12 }, variationOverride: 'Russian KB Swing', restSec: 20 },
                  experienced: { reps: '18 (Dk 2)', weightKg: { male: 24, female: 16 }, variationOverride: 'American KB Swing', restSec: 18 },
                  expert: { reps: '20 (Dk 2)', weightKg: { male: 28, female: 20 }, variationOverride: 'American KB Swing', restSec: 15 },
                },
              },
              {
                movementId: 'toes-to-bar',
                byLevel: {
                  beginner: { reps: '10 (Dk 3)', variationOverride: 'Lying Leg Raise / Sit-Up', restSec: 25 },
                  intermediate: { reps: '10 (Dk 3)', variationOverride: 'Hanging Knee Raise', restSec: 20 },
                  experienced: { reps: '12 (Dk 3)', variationOverride: 'Kipping Toes-to-Bar', restSec: 18 },
                  expert: { reps: '15 (Dk 3)', variationOverride: 'Unbroken Toes-to-Bar', restSec: 15 },
                },
              },
              {
                movementId: 'assault-bike',
                byLevel: {
                  beginner: { reps: '8 cal (Dk 4)', restSec: 20 },
                  intermediate: { reps: '11 cal (Dk 4)', restSec: 20 },
                  experienced: { reps: '15 cal (Dk 4)', restSec: 18 },
                  expert: { reps: '18 cal (Dk 4)', restSec: 15 },
                },
              },
            ],
            cooldownNote: 'Ön kol/bilek açılışı, 90/90 kalça mobilitesi ve çocuk pozu (Child’s Pose) — 5 dk.',
          },
          {
            id: 'box-w1-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Aerobik Akış & Stabilite',
            focus: 'Aktif Toparlanma · Z2 Dolaşım · Omuz & Kor',
            isRestDay: true,
            estimatedMinutes: 25,
            warmupNote: '5 dk kedi-inek omurga mobilitesi, torasik rotasyonlar ve kalça dairesel açılışı.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              'Bugün yüksek nabız hedefi yok (RPE 4–5). 3 sakin tur boyunca burun nefesiyle kan dolaşımını artır, omuz paketleme ve kor stabilitesini tazele.',
            durationSec: 1500,
            rounds: 3,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'rowing',
                byLevel: {
                  beginner: { reps: '3 dk sakin (20 SPM)', restSec: 30, note: 'Konuşma temposunda.' },
                  intermediate: { reps: '3 dk sakin (22 SPM)', restSec: 30 },
                  experienced: { reps: '4 dk sakin (22 SPM)', restSec: 30 },
                  expert: { reps: '4 dk sakin (22–24 SPM)', restSec: 30 },
                },
              },
              {
                movementId: 'turkish-get-up',
                byLevel: {
                  beginner: { reps: '2 / kol', weightKg: { male: 8, female: 6 }, restSec: 30, note: 'Yavaş ve kontrollü.' },
                  intermediate: { reps: '2 / kol', weightKg: { male: 12, female: 8 }, restSec: 30 },
                  experienced: { reps: '2 / kol', weightKg: { male: 16, female: 12 }, restSec: 30 },
                  expert: { reps: '3 / kol', weightKg: { male: 20, female: 14 }, restSec: 30 },
                },
              },
              {
                movementId: 'plank-hold',
                byLevel: {
                  beginner: { reps: '30 sn', restSec: 60 },
                  intermediate: { reps: '40 sn', restSec: 60 },
                  experienced: { reps: '50 sn', restSec: 60 },
                  expert: { reps: '60 sn', restSec: 60 },
                },
              },
            ],
            cooldownNote: '10 dk tüm vücut foam roller ve derin diyafram nefesi (4 sn al · 6 sn ver).',
          },
          {
            id: 'box-w1-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Hafta Sonu Karma Metcon (3 Tur)',
            focus: 'Deadlift · Wall Ball · Çekiş · İp Atlama',
            estimatedMinutes: 35,
            warmupNote:
              '3 dk hafif koşu/ip + 2 tur (10 Banded Good Morning, 10 Goblet Squat, 6 Scapula Pull-Up) + çalışma ağırlığına ısınma setleri.',
            mainFormat: 'for_time',
            mainInstructions:
              '3 turu en kısa sürede (Time Cap: 16 dk) tamamla. Deadlift setlerinde sırt düzlüğünü asla bozma; başlangıç/orta seviyede tur sonu 30 sn dinlen.',
            durationSec: 960,
            rounds: 3,
            restBetweenRoundsSec: 30,
            exercises: [
              {
                movementId: 'deadlift',
                byLevel: {
                  beginner: { reps: '10', weightKg: { male: 40, female: 25 }, restSec: 15 },
                  intermediate: { reps: '12', weightKg: { male: 70, female: 45 }, restSec: 10 },
                  experienced: { reps: '12', weightKg: { male: 100, female: 70 }, restSec: 5 },
                  expert: { reps: '15', weightKg: { male: 115, female: 80 }, restSec: 0 },
                },
              },
              {
                movementId: 'wall-ball',
                byLevel: {
                  beginner: { reps: '12', weightKg: { male: 6, female: 4 }, restSec: 15 },
                  intermediate: { reps: '15', weightKg: { male: 7, female: 5 }, restSec: 10 },
                  experienced: { reps: '20', weightKg: { male: 9, female: 6 }, restSec: 5 },
                  expert: { reps: '25', weightKg: { male: 10, female: 7 }, restSec: 0 },
                },
              },
              {
                movementId: 'pull-up',
                byLevel: {
                  beginner: { reps: '10', variationOverride: 'Ring Row', restSec: 15 },
                  intermediate: { reps: '10', variationOverride: 'Bantlı / Jumping Pull-Up', restSec: 10 },
                  experienced: { reps: '12', variationOverride: 'Kipping Pull-Up (Rx)', restSec: 5 },
                  expert: { reps: '15', variationOverride: 'Chest-to-Bar Pull-Up', restSec: 0 },
                },
              },
              {
                movementId: 'double-under',
                byLevel: {
                  beginner: { reps: '50', variationOverride: 'Single-Under', restSec: 30 },
                  intermediate: { reps: '30', variationOverride: 'Double-Under (veya 60 Single)', restSec: 20 },
                  experienced: { reps: '50', variationOverride: 'Double-Under (Rx)', restSec: 10 },
                  expert: { reps: '65', variationOverride: 'Unbroken Double-Under', restSec: 0 },
                },
              },
            ],
            cooldownNote: 'Hamstring, bel (dizler göğse), omuz ve baldır statik esneme — 6 dk.',
          },
        ],
      },
      {
        weekNumber: 2,
        theme: 'Yük Artışı & Tempo',
        goal: 'Kuvvet bloklarında ağırlığı artır, front rack ve dikey itiş verimliliğini yükselt, anaerobik eşiği zorla.',
        days: [
          {
            id: 'box-w2-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'Front Squat Kuvvet & Çift DB Motor',
            focus: 'Front Squat 5×5 · DB Thruster · Kavrama',
            estimatedMinutes: 45,
            warmupNote:
              '4 dk kürek + bilek, lat ve triseps front-rack mobilitesi + 2 tur (10 Goblet Squat, 20 m hafif Farmer’s Carry).',
            mainFormat: 'strength',
            mainInstructions:
              'Önce 5×5 Front Squat kuvvet bloğunu (set arası 120 sn dinlenme) tamamla. Ardından 4 tur Dumbbell Thruster + Farmer’s Carry süper setiyle (tur arası 60 sn) bacak ve kavrama dayanıklılığını bitir.',
            rounds: 5,
            restBetweenSetsSec: 120,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'front-squat',
                byLevel: {
                  beginner: { sets: 4, reps: '6', weightKg: { male: 25, female: 15 }, variationOverride: 'Hafif Front / DB Front Squat', restSec: 120 },
                  intermediate: { sets: 5, reps: '5', weightKg: { percent1RM: 74 }, restSec: 120 },
                  experienced: { sets: 5, reps: '5', weightKg: { percent1RM: 78 }, restSec: 120 },
                  expert: { sets: 5, reps: '4', weightKg: { percent1RM: 84 }, restSec: 150 },
                },
              },
              {
                movementId: 'dumbbell-thruster',
                byLevel: {
                  beginner: { sets: 4, reps: '8', weightKg: { male: 10, female: 6 }, restSec: 20 },
                  intermediate: { sets: 4, reps: '10', weightKg: { male: 15, female: 10 }, restSec: 15 },
                  experienced: { sets: 4, reps: '12', weightKg: { male: 20, female: 12.5 }, restSec: 10 },
                  expert: { sets: 4, reps: '14', weightKg: { male: 22.5, female: 15 }, restSec: 10 },
                },
              },
              {
                movementId: 'farmers-carry',
                byLevel: {
                  beginner: { sets: 4, reps: '30 m', weightKg: { male: 16, female: 10 }, restSec: 60 },
                  intermediate: { sets: 4, reps: '40 m', weightKg: { male: 24, female: 16 }, restSec: 60 },
                  experienced: { sets: 4, reps: '50 m', weightKg: { male: 32, female: 24 }, restSec: 60 },
                  expert: { sets: 4, reps: '60 m', weightKg: { male: 36, female: 24 }, restSec: 60 },
                },
              },
            ],
            cooldownNote: 'Ön kol esnetme, quadriceps duvar esnemesi (couch stretch) ve üst sırt gevşetme — 5 dk.',
          },
          {
            id: 'box-w2-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: 'Push Jerk & Halka Dips Yoğunluk Turları',
            focus: 'Push Jerk · Ring Dip · Göğüs Bara Çekiş',
            estimatedMinutes: 40,
            warmupNote:
              '3 dk Air Bike + 2 tur (10 Band Pull-Apart, 8 Push-Up, 20 sn Ring Support Hold) + boş barla 2×5 Push Jerk dip-catch drili.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '5 yüksek kaliteli tur, her tur arasında tam 90 sn dinlenme! Dinlenme süresi olduğu için Push Jerk ve çekiş/itiş setlerini olabildiğince kesintisiz uygula.',
            rounds: 5,
            workSec: 120,
            restBetweenSetsSec: 90,
            restBetweenRoundsSec: 90,
            exercises: [
              {
                movementId: 'push-jerk',
                byLevel: {
                  beginner: { reps: '6', weightKg: { male: 25, female: 15 }, restSec: 15, note: 'Kilitli dirsek yakalamasına odaklan.' },
                  intermediate: { reps: '6', weightKg: { male: 45, female: 30 }, restSec: 10 },
                  experienced: { reps: '6', weightKg: { male: 65, female: 42.5 }, restSec: 5 },
                  expert: { reps: '6', weightKg: { male: 80, female: 55 }, restSec: 0 },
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
                movementId: 'chest-to-bar',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Göğüs Temaslı Ring Row', restSec: 90 },
                  intermediate: { reps: '8', variationOverride: 'Standart Pull-Up', restSec: 90 },
                  experienced: { reps: '10', variationOverride: 'Kipping Chest-to-Bar (Rx)', restSec: 90 },
                  expert: { reps: '12', variationOverride: 'Unbroken Chest-to-Bar', restSec: 90 },
                },
              },
            ],
            cooldownNote: 'Göğüs (pectoralis), triseps ve lat esnemesi — her bölge 45 sn.',
          },
          {
            id: 'box-w2-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'Yüksek Kalori Engine İntervali',
            focus: 'Anaerobik Eşik · Air Bike · SDHP · Burpee',
            estimatedMinutes: 32,
            linkedWorkoutId: 'interval-burn-rounds',
            warmupNote:
              '4 dk artan tempolu Air Bike (son 1 dk her 20 sn’de 5 sn hızlanma) + 2 tur (10 Kettlebell Swing, 6 yavaş Burpee).',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '4 yüksek eforlu tur + her tur arası kesin 90 sn aktif dinlenme! Her turun süresini benzer aralıkta tutmaya çalış.',
            rounds: 4,
            workSec: 150,
            restBetweenRoundsSec: 90,
            exercises: [
              {
                movementId: 'assault-bike',
                byLevel: {
                  beginner: { reps: '9 cal', restSec: 15 },
                  intermediate: { reps: '12 cal', restSec: 10 },
                  experienced: { reps: '16 cal (E) / 12 cal (K)', restSec: 5 },
                  expert: { reps: '20 cal (E) / 15 cal (K)', restSec: 0 },
                },
              },
              {
                movementId: 'sdhp',
                byLevel: {
                  beginner: { reps: '10', weightKg: { male: 16, female: 12 }, variationOverride: 'Kettlebell SDHP', restSec: 15 },
                  intermediate: { reps: '12', weightKg: { male: 35, female: 25 }, restSec: 10 },
                  experienced: { reps: '15', weightKg: { male: 43, female: 30 }, restSec: 5 },
                  expert: { reps: '18', weightKg: { male: 47.5, female: 32.5 }, restSec: 0 },
                },
              },
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Adımlı Burpee', restSec: 90 },
                  intermediate: { reps: '10', restSec: 90 },
                  experienced: { reps: '12', variationOverride: 'Bar-Facing Burpee', restSec: 90 },
                  expert: { reps: '15', variationOverride: 'Bar-Facing Burpee', restSec: 90 },
                },
              },
            ],
            cooldownNote: '3 dk çok yavaş pedal çevirme + alt sırt ve kalça gevşetme esnemeleri.',
          },
          {
            id: 'box-w2-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Baş Üstü Mobilite & Kor',
            focus: 'Aktif Toparlanma · Torasik Açılış · OHS Tekniği',
            isRestDay: true,
            estimatedMinutes: 25,
            warmupNote: '5 dk PVC omuz çevirmeleri, ayak bileği diz-duvar mobilitesi ve derin squat bekleyişi (2×45 sn).',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '3 sakin teknik tur. Amaç nabzı 125–135 bandında tutarken 3. haftadaki Overhead Squat seansı için omuz ve bilek açıklığını hazırlamaktır.',
            durationSec: 1500,
            rounds: 3,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'assault-bike',
                byLevel: {
                  beginner: { reps: '3 dk hafif tempo', restSec: 30 },
                  intermediate: { reps: '3 dk hafif tempo', restSec: 30 },
                  experienced: { reps: '4 dk Z2 tempo', restSec: 30 },
                  expert: { reps: '4 dk Z2 tempo', restSec: 30 },
                },
              },
              {
                movementId: 'overhead-squat',
                byLevel: {
                  beginner: { reps: '6 (3 sn iniş)', variationOverride: 'PVC Boru OHS Mobilite', restSec: 30 },
                  intermediate: { reps: '6 (3 sn iniş)', weightKg: { male: 20, female: 15 }, variationOverride: 'Boş Bar Tempo OHS', restSec: 30 },
                  experienced: { reps: '6 (3 sn iniş)', weightKg: { male: 30, female: 20 }, variationOverride: 'Hafif Pause OHS', restSec: 30 },
                  expert: { reps: '6 (3 sn iniş)', weightKg: { male: 40, female: 25 }, variationOverride: 'Tempo Pause OHS', restSec: 30 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { reps: '25 sn', variationOverride: 'Tuck Hollow', restSec: 60 },
                  intermediate: { reps: '35 sn', restSec: 60 },
                  experienced: { reps: '45 sn', restSec: 60 },
                  expert: { reps: '50 sn', restSec: 60 },
                },
              },
            ],
            cooldownNote: 'Torasik köpük rulo açılışı ve sırtüstü bacak çevirme (spinal twist) — 5 dk.',
          },
          {
            id: 'box-w2-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Box Chipper — Arka Zincir & Halat Tırmanışı',
            focus: 'Uzun Dayanıklılık · Kavrama · Tek Bacak',
            estimatedMinutes: 38,
            warmupNote:
              '4 dk kürek + 2 tur (8 Deadlift boş bar, 12 Walking Lunge) + 2 pratik J-Hook halat ayak kilidi denemesi.',
            mainFormat: 'chipper',
            mainInstructions:
              'Listeyi sırayla tek geçişte tamamla (Time Cap: 20 dk). Kavramayı korumak için Deadlift’leri 5–8’li kontrollü setlere böl, halat inişlerinde mutlaka el-el kontrollü in.',
            durationSec: 1200,
            restBetweenSetsSec: 15,
            exercises: [
              {
                movementId: 'rowing',
                byLevel: {
                  beginner: { reps: '600 m', restSec: 20 },
                  intermediate: { reps: '800 m', restSec: 15 },
                  experienced: { reps: '1000 m', restSec: 10 },
                  expert: { reps: '1200 m', restSec: 5 },
                },
              },
              {
                movementId: 'deadlift',
                byLevel: {
                  beginner: { reps: '25', weightKg: { male: 45, female: 30 }, restSec: 20 },
                  intermediate: { reps: '30', weightKg: { male: 75, female: 50 }, restSec: 15 },
                  experienced: { reps: '35', weightKg: { male: 102, female: 70 }, restSec: 10 },
                  expert: { reps: '40', weightKg: { male: 120, female: 82.5 }, restSec: 5 },
                },
              },
              {
                movementId: 'rope-climb',
                byLevel: {
                  beginner: { reps: '8 çekiş', variationOverride: 'Yerden Halat Çekişi (Lay-to-Stand)', restSec: 20 },
                  intermediate: { reps: '4 tırmanış', variationOverride: '3 m Kontrollü Halat Tırmanışı', restSec: 15 },
                  experienced: { reps: '6 tırmanış', variationOverride: '4.5 m Rx Halat Tırmanışı', restSec: 10 },
                  expert: { reps: '6 tırmanış', variationOverride: '3 Legless + 3 Standart Tırmanış', restSec: 5 },
                },
              },
              {
                movementId: 'walking-lunge',
                byLevel: {
                  beginner: { reps: '30 adım', variationOverride: 'Vücut Ağırlığı Lunge', restSec: 15 },
                  intermediate: { reps: '40 adım', weightKg: { male: 12.5, female: 7.5, label: '(Çift DB)' }, restSec: 10 },
                  experienced: { reps: '50 adım', weightKg: { male: 20, female: 12.5, label: '(Çift DB)' }, restSec: 5 },
                  expert: { reps: '60 adım', weightKg: { male: 22.5, female: 15, label: '(Front Rack DB)' }, restSec: 0 },
                },
              },
            ],
            cooldownNote: 'Ön kol masajı, kalça fleksörü ve arka bacak statik esnemesi — 6 dk.',
          },
        ],
      },
      {
        weekNumber: 3,
        theme: 'Yoğunluk & Karma Metcon',
        goal: 'Yüksek %1RM kuvvet uyaranı, olimpik koparma-OHS kompleksleri ve ileri jimnastik becerileriyle pik forma yaklaş.',
        days: [
          {
            id: 'box-w3-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'Ağır Back Squat & Patlayıcı Bitiş',
            focus: 'Maksimal Kuvvet · Kutu Sıçraması · İtiş',
            estimatedMinutes: 45,
            linkedWorkoutId: 'strength-iron-foundation',
            warmupNote:
              '4 dk koşu/kürek + 2 tur (10 Air Squat, 10 Walking Lunge, 5 düşük Box Jump) + 4 kademeli Back Squat ısınma seti.',
            mainFormat: 'strength',
            mainInstructions:
              '5 set ağır Back Squat (set arası tam 150 sn dinlenme). Kuvvet bloğu sonrası 4 hızlı tur Box Jump + Push-Up bitiricisiyle patlayıcılığı koru.',
            rounds: 5,
            restBetweenSetsSec: 150,
            restBetweenRoundsSec: 45,
            exercises: [
              {
                movementId: 'back-squat',
                byLevel: {
                  beginner: { sets: 5, reps: '5', weightKg: { male: 40, female: 25 }, restSec: 150 },
                  intermediate: { sets: 5, reps: '5', weightKg: { percent1RM: 78 }, restSec: 150 },
                  experienced: { sets: 5, reps: '4', weightKg: { percent1RM: 84 }, restSec: 150 },
                  expert: { sets: 5, reps: '3', weightKg: { percent1RM: 88 }, restSec: 180 },
                },
              },
              {
                movementId: 'box-jump',
                byLevel: {
                  beginner: { sets: 4, reps: '10', variationOverride: 'Box Step-Up (45 cm)', restSec: 15 },
                  intermediate: { sets: 4, reps: '12', variationOverride: 'Box Jump (50/40 cm)', restSec: 10 },
                  experienced: { sets: 4, reps: '15', variationOverride: 'Box Jump (60/50 cm)', restSec: 10 },
                  expert: { sets: 4, reps: '15', variationOverride: 'Yüksek Box Jump (75/60 cm)', restSec: 10 },
                },
              },
              {
                movementId: 'push-up',
                byLevel: {
                  beginner: { sets: 4, reps: '10', variationOverride: 'Eğimli Push-Up', restSec: 45 },
                  intermediate: { sets: 4, reps: '14', restSec: 45 },
                  experienced: { sets: 4, reps: '18', variationOverride: 'Hand-Release Push-Up', restSec: 45 },
                  expert: { sets: 4, reps: '20', variationOverride: 'Deficit / Ring Push-Up', restSec: 45 },
                },
              },
            ],
            cooldownNote: 'Alt vücut esneme + 3 dk derin nefes ile sinir sistemi toparlanması.',
          },
          {
            id: 'box-w3-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: 'Koparma & Baş Üstü Squat Kompleksi EMOM',
            focus: 'Power Snatch · Overhead Squat · Koordinasyon',
            estimatedMinutes: 35,
            warmupNote:
              '3 dk ip atlama + PVC/boş bar Snatch ısınması (5 Snatch Deadlift, 5 Snatch High Pull, 5 Overhead Squat, 5 Hang Power Snatch).',
            mainFormat: 'emom',
            mainInstructions:
              '15 dakika EMOM (3 istasyon × 5 tur). Dk 1: Power Snatch, Dk 2: Overhead Squat, Dk 3: İp Atlama. Teknik keskinlik hızdan önce gelir.',
            durationSec: 900,
            rounds: 15,
            restBetweenSetsSec: 25,
            exercises: [
              {
                movementId: 'power-snatch',
                byLevel: {
                  beginner: { reps: '4 (Dk 1)', weightKg: { male: 20, female: 15 }, variationOverride: 'Hang Power Snatch', restSec: 25 },
                  intermediate: { reps: '3 (Dk 1)', weightKg: { male: 35, female: 25 }, restSec: 25 },
                  experienced: { reps: '3 (Dk 1)', weightKg: { male: 47.5, female: 32.5 }, restSec: 20 },
                  expert: { reps: '3 (Dk 1)', weightKg: { male: 60, female: 42.5 }, restSec: 20 },
                },
              },
              {
                movementId: 'overhead-squat',
                byLevel: {
                  beginner: { reps: '5 (Dk 2)', weightKg: { male: 20, female: 15 }, restSec: 25 },
                  intermediate: { reps: '4 (Dk 2)', weightKg: { male: 35, female: 25 }, restSec: 25 },
                  experienced: { reps: '4 (Dk 2)', weightKg: { male: 47.5, female: 32.5 }, restSec: 20 },
                  expert: { reps: '4 (Dk 2)', weightKg: { male: 60, female: 42.5 }, restSec: 20 },
                },
              },
              {
                movementId: 'double-under',
                byLevel: {
                  beginner: { reps: '45 (Dk 3)', variationOverride: 'Single-Under', restSec: 20 },
                  intermediate: { reps: '25 (Dk 3)', variationOverride: 'Double-Under', restSec: 20 },
                  experienced: { reps: '45 (Dk 3)', variationOverride: 'Double-Under (Rx)', restSec: 15 },
                  expert: { reps: '60 (Dk 3)', variationOverride: 'Unbroken Double-Under', restSec: 15 },
                },
              },
            ],
            cooldownNote: 'Omuz dış rotasyon açılışı, el bileği esnemesi ve kalça gevşetme — 5 dk.',
          },
          {
            id: 'box-w3-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'İleri Jimnastik & Koşu AMRAP (18 dk)',
            focus: 'Bar Muscle-Up · Tek Bacak · Amutta İtiş · Koşu',
            estimatedMinutes: 38,
            warmupNote:
              '400 m hafif koşu + 2 tur (8 Scapula Pull-Up, 6 Pike Push-Up, 6/bacak Reverse Lunge, 20 sn Hollow Hold).',
            mainFormat: 'amrap',
            mainInstructions:
              '18 dakika boyunca 4 yüksek becerili istasyonu akıcı bir ritimle dön. Kas tükenmesine gelmeden küçük temiz setler yap.',
            durationSec: 1080,
            restBetweenRoundsSec: 15,
            exercises: [
              {
                movementId: 'bar-muscle-up',
                byLevel: {
                  beginner: { reps: '6 + 6', variationOverride: 'Ring Row + Eğimli Push-Up', restSec: 15 },
                  intermediate: { reps: '6', variationOverride: 'Jumping BMU veya Pull-Up + Dips', restSec: 15 },
                  experienced: { reps: '4', variationOverride: 'Bar Muscle-Up (veya 8 C2B)', restSec: 10 },
                  expert: { reps: '6', variationOverride: 'Unbroken Bar Muscle-Up', restSec: 5 },
                },
              },
              {
                movementId: 'pistol-squat',
                byLevel: {
                  beginner: { reps: '10 toplam', variationOverride: 'Kutu Hedefli Tek Bacak Squat', restSec: 15 },
                  intermediate: { reps: '10 toplam', variationOverride: 'Topuk Destekli / Kutu Kenarı Pistol', restSec: 10 },
                  experienced: { reps: '12 toplam', variationOverride: 'Alternating Pistol Squat (Rx)', restSec: 5 },
                  expert: { reps: '16 toplam', weightKg: { male: 12, female: 8 }, variationOverride: 'Ağırlıklı Pistol Squat', restSec: 0 },
                },
              },
              {
                movementId: 'hspu',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Pike Push-Up', restSec: 15 },
                  intermediate: { reps: '8', variationOverride: 'Box Pike Push-Up', restSec: 10 },
                  experienced: { reps: '8', variationOverride: 'Kipping HSPU (Rx)', restSec: 5 },
                  expert: { reps: '10', variationOverride: 'Strict HSPU', restSec: 0 },
                },
              },
              {
                movementId: 'running',
                byLevel: {
                  beginner: { reps: '200 m', restSec: 20 },
                  intermediate: { reps: '250 m', restSec: 15 },
                  experienced: { reps: '300 m', restSec: 10 },
                  expert: { reps: '400 m', restSec: 0 },
                },
              },
            ],
            cooldownNote: 'Omuz, boyun, baldır ve kalça fleksörü esneme — 6 dk.',
          },
          {
            id: 'box-w3-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Z2 Kürek & Taşıma Stabilitesi',
            focus: 'Aktif Toparlanma · Kavrama & Postür · Kor',
            isRestDay: true,
            estimatedMinutes: 25,
            warmupNote: '5 dk kalça açma akışı, kedi-inek ve omuz dairesel mobilite.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '3 sakin toparlanma turu (RPE 4–5). Ağır 3. hafta yükünü eklemlerden temizle ve nefes kontrolünü derinleştir.',
            durationSec: 1500,
            rounds: 3,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'rowing',
                byLevel: {
                  beginner: { reps: '3 dk sakin', restSec: 30 },
                  intermediate: { reps: '4 dk sakin', restSec: 30 },
                  experienced: { reps: '4 dk Z2', restSec: 30 },
                  expert: { reps: '5 dk Z2', restSec: 30 },
                },
              },
              {
                movementId: 'farmers-carry',
                byLevel: {
                  beginner: { reps: '30 m', weightKg: { male: 12, female: 8 }, restSec: 30, note: 'Tam dik postür.' },
                  intermediate: { reps: '40 m', weightKg: { male: 16, female: 12 }, restSec: 30 },
                  experienced: { reps: '40 m', weightKg: { male: 24, female: 16 }, restSec: 30 },
                  expert: { reps: '50 m', weightKg: { male: 28, female: 20 }, restSec: 30 },
                },
              },
              {
                movementId: 'plank-hold',
                byLevel: {
                  beginner: { reps: '35 sn', restSec: 60 },
                  intermediate: { reps: '45 sn', restSec: 60 },
                  experienced: { reps: '60 sn', restSec: 60 },
                  expert: { reps: '75 sn', restSec: 60 },
                },
              },
            ],
            cooldownNote: 'Foam roller + sırt ve bacak gevşetme — 6 dk.',
          },
          {
            id: 'box-w3-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Olimpik Silkme & Sprint İntervali (5 Tur)',
            focus: 'Clean & Jerk · Air Bike Sprint · Toes-to-Bar',
            estimatedMinutes: 35,
            warmupNote:
              '3 dk Air Bike + boş barla 5 Deadlift, 5 Hang Power Clean, 5 Front Squat, 5 Push Jerk + 2 kademeli ağırlık artışı.',
            mainFormat: 'for_time',
            mainInstructions:
              '5 turu her tur sonrası 60 sn kontrollü dinlenmeyle (Time Cap: 15 dk) tamamla. Clean & Jerk tekrarlarını hızlı teklilerle temiz akıt.',
            durationSec: 900,
            rounds: 5,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'clean-and-jerk',
                byLevel: {
                  beginner: { reps: '5', weightKg: { male: 15, female: 10, label: '(Çift DB)' }, variationOverride: 'DB Clean & Push Press', restSec: 15 },
                  intermediate: { reps: '5', weightKg: { male: 45, female: 30 }, restSec: 10 },
                  experienced: { reps: '5', weightKg: { male: 61, female: 43 }, restSec: 5 },
                  expert: { reps: '5', weightKg: { male: 75, female: 52.5 }, restSec: 0 },
                },
              },
              {
                movementId: 'assault-bike',
                byLevel: {
                  beginner: { reps: '8 cal', restSec: 15 },
                  intermediate: { reps: '12 cal', restSec: 10 },
                  experienced: { reps: '15 cal', restSec: 5 },
                  expert: { reps: '18 cal', restSec: 0 },
                },
              },
              {
                movementId: 'toes-to-bar',
                byLevel: {
                  beginner: { reps: '10', variationOverride: 'AbMat Sit-Up', restSec: 60 },
                  intermediate: { reps: '10', variationOverride: 'Hanging Knee Raise', restSec: 60 },
                  experienced: { reps: '12', variationOverride: 'Kipping Toes-to-Bar', restSec: 60 },
                  expert: { reps: '15', variationOverride: 'Unbroken Toes-to-Bar', restSec: 60 },
                },
              },
            ],
            cooldownNote: '4 dk yavaş yürüyüş + lat, kalça ve alt sırt statik esneme.',
          },
        ],
      },
      {
        weekNumber: 4,
        theme: 'Pik Hafta & Benchmark Testi',
        goal: '3 haftalık çalışmanın karşılığını 3RM kuvvet testi ve efsane Benchmark WOD skorlarıyla ölçüp Günlüğe kaydet!',
        days: [
          {
            id: 'box-w4-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'Pik Kuvvet Testi (3RM Back Squat & Push Jerk)',
            focus: 'Maksimal Kuvvet · 1RM Güncelleme · Kor',
            estimatedMinutes: 45,
            warmupNote:
              '5 dk kürek + tam eklem mobilitesi + Back Squat ve Push Jerk için %40 → %60 → %75 kademeli ısınma setleri.',
            mainFormat: 'strength',
            mainInstructions:
              'Setler arası 180 sn tam dinlenmeyle ağır 3’lü pik setlere çık (5 çalışma seti). Yeni tahmini 1RM değerlerini Günlük sekmesine kaydet!',
            rounds: 5,
            restBetweenSetsSec: 180,
            exercises: [
              {
                movementId: 'back-squat',
                byLevel: {
                  beginner: { sets: 5, reps: '5', weightKg: { male: 45, female: 30 }, restSec: 150, note: 'Temiz 5RM hedefle.' },
                  intermediate: { sets: 5, reps: '3', weightKg: { percent1RM: 85 }, restSec: 180 },
                  experienced: { sets: 5, reps: '3', weightKg: { percent1RM: 90 }, restSec: 180 },
                  expert: { sets: 5, reps: '2', weightKg: { percent1RM: 93 }, restSec: 180, note: 'Ağır ikili pik testi.' },
                },
              },
              {
                movementId: 'push-jerk',
                byLevel: {
                  beginner: { sets: 4, reps: '5', weightKg: { male: 30, female: 20 }, restSec: 120 },
                  intermediate: { sets: 5, reps: '3', weightKg: { percent1RM: 82 }, restSec: 150 },
                  experienced: { sets: 5, reps: '3', weightKg: { percent1RM: 88 }, restSec: 180 },
                  expert: { sets: 5, reps: '2', weightKg: { percent1RM: 92 }, restSec: 180 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { sets: 3, reps: '30 sn', restSec: 45 },
                  intermediate: { sets: 3, reps: '40 sn', restSec: 45 },
                  experienced: { sets: 3, reps: '50 sn', restSec: 45 },
                  expert: { sets: 3, reps: '60 sn', restSec: 45 },
                },
              },
            ],
            cooldownNote: 'Uzun statik bacak, kalça ve omuz esnemesi — 6 dk.',
          },
          {
            id: 'box-w4-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: 'Benchmark Testi — FRAN (21-15-9)',
            focus: 'Sprint Metcon · Thruster · Pull-Up',
            estimatedMinutes: 28,
            linkedWorkoutId: 'benchmark-fran',
            warmupNote:
              '3 dk hafif kardiyo + 2 tur (10 Air Squat, 8 Push-Up, 6 Scapula Pull-Up) + 2×5 çalışma kilolu Thruster ve 2×4 Pull-Up denemesi.',
            mainFormat: 'for_time',
            mainInstructions:
              '21-15-9 Thruster ve Pull-Up kombinasyonunu Time Cap 10 dk içinde en yüksek yoğunlukla bitir ve süreni Günlüğe kaydet!',
            durationSec: 600,
            restBetweenSetsSec: 10,
            exercises: [
              {
                movementId: 'thruster',
                byLevel: {
                  beginner: { reps: '15-12-9', weightKg: { male: 10, female: 6, label: '(Çift DB)' }, variationOverride: 'Dumbbell Thruster', restSec: 20 },
                  intermediate: { reps: '21-15-9', weightKg: { male: 30, female: 20 }, restSec: 15 },
                  experienced: { reps: '21-15-9', weightKg: { male: 43, female: 30 }, restSec: 10 },
                  expert: { reps: '21-15-9', weightKg: { male: 52, female: 35 }, restSec: 0 },
                },
              },
              {
                movementId: 'pull-up',
                byLevel: {
                  beginner: { reps: '15-12-9', variationOverride: 'Ring Row / Bantlı Pull-Up', restSec: 20 },
                  intermediate: { reps: '21-15-9', variationOverride: 'Jumping / Bantlı Pull-Up', restSec: 15 },
                  experienced: { reps: '21-15-9', variationOverride: 'Kipping Pull-Up (Rx)', restSec: 10 },
                  expert: { reps: '21-15-9', variationOverride: 'Chest-to-Bar Pull-Up (Rx+)', restSec: 0 },
                },
              },
            ],
            cooldownNote: '5 dk yürüyüş + ön kol, göğüs, omuz ve bacak soğuma esnemesi.',
          },
          {
            id: 'box-w4-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'Kardiyo & Arka Zincir Testi — HELEN',
            focus: '3 Modalite · Koşu · Kettlebell · Barfiks',
            estimatedMinutes: 30,
            linkedWorkoutId: 'benchmark-helen',
            warmupNote:
              '400 m rahat tempo koşu + kalça menteşesi aktivasyonu + 2×8 KB Swing ve 2×4 Pull-Up ısınması.',
            mainFormat: 'for_time',
            mainInstructions:
              '3 tur For Time (Time Cap: 15 dk). Koşudan gelir gelmez beklemeden Kettlebell’i kavra, kavramanı korumak için Pull-Up’ları akıllıca böl.',
            durationSec: 900,
            rounds: 3,
            restBetweenRoundsSec: 15,
            exercises: [
              {
                movementId: 'running',
                byLevel: {
                  beginner: { reps: '250 m', restSec: 15 },
                  intermediate: { reps: '400 m', restSec: 10 },
                  experienced: { reps: '400 m', restSec: 0 },
                  expert: { reps: '400 m', restSec: 0 },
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
                  beginner: { reps: '10', variationOverride: 'Ring Row', restSec: 25 },
                  intermediate: { reps: '12', variationOverride: 'Bantlı Pull-Up', restSec: 15 },
                  experienced: { reps: '12', variationOverride: 'Kipping Pull-Up (Rx)', restSec: 0 },
                  expert: { reps: '12', variationOverride: 'Chest-to-Bar Pull-Up', restSec: 0 },
                },
              },
            ],
            cooldownNote: 'Baldır, hamstring, lat ve ön kol esnemesi — 5 dk.',
          },
          {
            id: 'box-w4-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Deload & Esneme',
            focus: 'Aktif Toparlanma · Final Hazırlığı · Mobilite',
            isRestDay: true,
            estimatedMinutes: 22,
            warmupNote: '5 dk yavaş yürüyüş ve tam eklem dairesel mobilitesi.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              'Final benchmark günü öncesi 2 çok rahat tur (RPE 4). Kasları tazele, erken uyu ve hidrasyonu artır.',
            durationSec: 1200,
            rounds: 2,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'assault-bike',
                byLevel: {
                  beginner: { reps: '4 dk çok hafif', restSec: 30 },
                  intermediate: { reps: '4 dk çok hafif', restSec: 30 },
                  experienced: { reps: '5 dk Z1–Z2', restSec: 30 },
                  expert: { reps: '5 dk Z1–Z2', restSec: 30 },
                },
              },
              {
                movementId: 'turkish-get-up',
                byLevel: {
                  beginner: { reps: '2 / kol', weightKg: { male: 6, female: 4 }, restSec: 30 },
                  intermediate: { reps: '2 / kol', weightKg: { male: 12, female: 8 }, restSec: 30 },
                  experienced: { reps: '2 / kol', weightKg: { male: 16, female: 12 }, restSec: 30 },
                  expert: { reps: '2 / kol', weightKg: { male: 20, female: 14 }, restSec: 30 },
                },
              },
              {
                movementId: 'sit-up',
                byLevel: {
                  beginner: { reps: '15 sakin', restSec: 60 },
                  intermediate: { reps: '20 sakin', restSec: 60 },
                  experienced: { reps: '25 sakin', restSec: 60 },
                  expert: { reps: '25 sakin', restSec: 60 },
                },
              },
            ],
            cooldownNote: '10 dk derin esneme ve köpük rulo — tüm vücut.',
          },
          {
            id: 'box-w4-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Final Benchmark — GRACE + Motor Bitirici',
            focus: '30 Clean & Jerk · Kürek · Burpee Finali',
            estimatedMinutes: 30,
            linkedWorkoutId: 'benchmark-grace',
            warmupNote:
              '4 dk kürek + Burgener Clean & Jerk ısınması + 3 kademeli ağırlık artışıyla Grace ağırlığında 3 temiz tekli tekrar.',
            mainFormat: 'for_time',
            mainInstructions:
              'Önce 30 Clean & Jerk (Grace) süreni kaydet (Time Cap: 8 dk). 3 dk tam dinlenmenin ardından 4 dk’lık Kürek + Burpee finaliyle 4 haftalık döngüyü zaferle kapat!',
            durationSec: 720,
            restBetweenSetsSec: 15,
            exercises: [
              {
                movementId: 'clean-and-jerk',
                byLevel: {
                  beginner: { reps: '30', weightKg: { male: 15, female: 10, label: '(Çift DB)' }, variationOverride: 'DB Clean & Push Press', restSec: 15 },
                  intermediate: { reps: '30', weightKg: { male: 43, female: 30 }, variationOverride: 'Power Clean & Push Jerk', restSec: 10 },
                  experienced: { reps: '30', weightKg: { male: 61, female: 43 }, variationOverride: 'Grace Rx (135/95 lb)', restSec: 0 },
                  expert: { reps: '30', weightKg: { male: 75, female: 52.5 }, variationOverride: 'Heavy Grace (Rx+)', restSec: 0 },
                },
              },
              {
                movementId: 'rowing',
                byLevel: {
                  beginner: { reps: '300 m (Bitirici)', restSec: 15 },
                  intermediate: { reps: '400 m (Bitirici)', restSec: 10 },
                  experienced: { reps: '500 m (Bitirici)', restSec: 5 },
                  expert: { reps: '600 m (Bitirici)', restSec: 0 },
                },
              },
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '12 (Bitirici)', variationOverride: 'Adımlı Burpee', restSec: 0 },
                  intermediate: { reps: '15 (Bitirici)', restSec: 0 },
                  experienced: { reps: '20 (Bitirici)', restSec: 0 },
                  expert: { reps: '25 (Bitirici)', restSec: 0 },
                },
              },
            ],
            cooldownNote: '5 dk yürüyüş + tam vücut soğuma esnemesi. Tebrikler — 4 haftalık Box döngüsünü tamamladın!',
          },
        ],
      },
    ],
  },
  {
    id: 'prog-home-4w',
    title: '4 HAFTALIK EVDE EKİPMANSIZ / DUMBBELL MOTOR',
    subtitle: 'Vücut Ağırlığı + Minimal Dumbbell/Kettlebell · Her Yerde Uygulanabilir',
    targetLevels: ['beginner', 'intermediate', 'experienced', 'expert'],
    weeksCount: 4,
    daysPerWeek: 5,
    description:
      'Evde, parkta veya seyahatte sadece vücut ağırlığı ve opsiyonel 1–2 dumbbell/kettlebell ile yüksek kondisyon, güçlü bacak-kor bütünlüğü ve yağ yakımı sağlayan 4 haftalık motor programı. Her gün tüm 4 seviyeye özel ölçekleme içerir.',
    weeks: [
      {
        weekNumber: 1,
        theme: 'Evde Ritim & Temel Form',
        goal: 'Sıfır ekipman ve tek dumbbell hareketlerinde tam hareket menzili, kor aktivasyonu ve düzenli antrenman alışkanlığı kur.',
        days: [
          {
            id: 'home-w1-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'Alt Vücut & Kalça Temeli (Goblet + RDL)',
            focus: 'Squat Derinliği · Arka Bacak · Kor Stabilitesi',
            estimatedMinutes: 30,
            warmupNote:
              '3 dk yerinde hafif koşu/jumping jack + 2 tur (10 Air Squat, 10 Glute Bridge, 8/bacak kalça dairesi).',
            mainFormat: 'strength',
            mainInstructions:
              '4 kaliteli tur, hareketler arası kısa geçiş ve tur sonu 75 sn dinlenme. Ekipmanın yoksa Goblet Squat yerine 3 sn inişli Tempo Air Squat, RDL yerine tek bacak ağırlıksız hip hinge uygula.',
            rounds: 4,
            restBetweenSetsSec: 75,
            restBetweenRoundsSec: 75,
            exercises: [
              {
                movementId: 'goblet-squat',
                byLevel: {
                  beginner: { sets: 4, reps: '10', weightKg: { male: 10, female: 6 }, restSec: 20, note: 'Ağırlıksız 3 sn inişli Air Squat de olur.' },
                  intermediate: { sets: 4, reps: '12', weightKg: { male: 16, female: 12 }, restSec: 20 },
                  experienced: { sets: 4, reps: '15', weightKg: { male: 24, female: 16 }, restSec: 15 },
                  expert: { sets: 4, reps: '18', weightKg: { male: 32, female: 24 }, restSec: 15 },
                },
              },
              {
                movementId: 'romanian-deadlift',
                byLevel: {
                  beginner: { sets: 4, reps: '10', weightKg: { male: 12, female: 8, label: '(Çift DB)' }, restSec: 20 },
                  intermediate: { sets: 4, reps: '12', weightKg: { male: 17.5, female: 12.5, label: '(Çift DB)' }, restSec: 20 },
                  experienced: { sets: 4, reps: '12', weightKg: { male: 22.5, female: 15, label: '(Çift DB)' }, restSec: 15 },
                  expert: { sets: 4, reps: '15', weightKg: { male: 27.5, female: 17.5, label: '(Çift DB)' }, restSec: 15 },
                },
              },
              {
                movementId: 'plank-hold',
                byLevel: {
                  beginner: { sets: 4, reps: '30 sn', restSec: 75 },
                  intermediate: { sets: 4, reps: '45 sn', restSec: 75 },
                  experienced: { sets: 4, reps: '60 sn', restSec: 75 },
                  expert: { sets: 4, reps: '75 sn', restSec: 75 },
                },
              },
            ],
            cooldownNote: 'Hamstring, quadriceps ve alt sırt statik esnemesi — 5 dk.',
          },
          {
            id: 'home-w1-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: 'Üst Vücut İtiş & Tek Kol Patlama AMRAP',
            focus: 'Push-Up · DB Snatch · Karın Kondisyonu',
            estimatedMinutes: 28,
            warmupNote:
              '2 tur (30 sn Jumping Jack, 10 Omuz Çevirme, 8 Scapula Push-Up, 10 Sit-Up) + 6 hafif tek kol DB Snatch denemesi.',
            mainFormat: 'amrap',
            mainInstructions:
              '14 dakika boyunca 3 hareketi dengeli tempoda tekrarla. Push-Up setlerini kolların kilitlenmeden önce 2 parçaya bölerek ritmi koru.',
            durationSec: 840,
            restBetweenRoundsSec: 15,
            exercises: [
              {
                movementId: 'push-up',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Eğimli (Masa/Koltuk) Push-Up', restSec: 15 },
                  intermediate: { reps: '10', restSec: 10 },
                  experienced: { reps: '14', restSec: 5 },
                  expert: { reps: '16', variationOverride: 'Hand-Release Push-Up', restSec: 0 },
                },
              },
              {
                movementId: 'dumbbell-snatch',
                byLevel: {
                  beginner: { reps: '10 toplam', weightKg: { male: 10, female: 6 }, restSec: 15, note: 'DB yoksa 10 yüksek tempo Jump Squat.' },
                  intermediate: { reps: '12 toplam', weightKg: { male: 15, female: 10 }, restSec: 10 },
                  experienced: { reps: '16 toplam', weightKg: { male: 22.5, female: 15 }, restSec: 5 },
                  expert: { reps: '20 toplam', weightKg: { male: 25, female: 17.5 }, restSec: 0 },
                },
              },
              {
                movementId: 'sit-up',
                byLevel: {
                  beginner: { reps: '12', restSec: 20 },
                  intermediate: { reps: '16', restSec: 15 },
                  experienced: { reps: '20', restSec: 10 },
                  expert: { reps: '20', variationOverride: 'V-Up / Hızlı Sit-Up', restSec: 0 },
                },
              },
            ],
            cooldownNote: 'Göğüs kapı esnemesi, omuz ve karın (kobra pozu) gevşetme — 4 dk.',
          },
          {
            id: 'home-w1-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'Evde Ekipmansız Tabata Ateşi',
            focus: '20 sn Çalış / 10 sn Dinlen · Sıfır Ekipman',
            estimatedMinutes: 25,
            linkedWorkoutId: 'home-tabata-zero',
            warmupNote: '3 dk dinamik eklem ısınması: yüksek diz çekme, kol çevirme, 10 Air Squat ve 8 Reverse Lunge.',
            mainFormat: 'tabata',
            mainInstructions:
              'Her istasyonda 8 tur Tabata (20 sn yüksek tempo / 10 sn dinlenme), istasyonlar arası 60 sn tam dinlenme! En düşük tekrar yaptığın tur skorunu not et.',
            rounds: 8,
            workSec: 20,
            restBetweenSetsSec: 10,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'air-squat',
                byLevel: {
                  beginner: { reps: '20 sn maks', restSec: 10 },
                  intermediate: { reps: '20 sn maks', restSec: 10 },
                  experienced: { reps: '20 sn maks (13+ hedef)', restSec: 10 },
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
                  beginner: { reps: '20 sn Sit-Up', restSec: 60 },
                  intermediate: { reps: '20 sn Sit-Up', restSec: 60 },
                  experienced: { reps: '20 sn Sit-Up', restSec: 60 },
                  expert: { reps: '20 sn V-Up', variationOverride: 'V-Up', restSec: 60 },
                },
              },
            ],
            cooldownNote: '4 dk yavaş yürüyüş ve bacak-göğüs statik esnemesi.',
          },
          {
            id: 'home-w1-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Türk Kalkışı & Mobilite',
            focus: 'Aktif Toparlanma · Omuz Kontrolü · Kalça Açılışı',
            isRestDay: true,
            estimatedMinutes: 22,
            warmupNote: '5 dk kedi-inek, torasik açılış, 90/90 kalça geçişleri ve bilek esnemesi.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '3 sakin teknik tur (RPE 4). Turkish Get-Up’ı ağırlıksız (elde ayakkabı/su şişesiyle) veya hafif dumbbell ile sıfır aceleyle uygula.',
            durationSec: 1200,
            rounds: 3,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'turkish-get-up',
                byLevel: {
                  beginner: { reps: '2 / kol', variationOverride: 'Ağırlıksız / Ayakkabı Dengeli TGU', restSec: 30 },
                  intermediate: { reps: '2 / kol', weightKg: { male: 10, female: 6 }, restSec: 30 },
                  experienced: { reps: '3 / kol', weightKg: { male: 16, female: 10 }, restSec: 30 },
                  expert: { reps: '3 / kol', weightKg: { male: 20, female: 14 }, restSec: 30 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { reps: '20 sn', variationOverride: 'Tuck Hollow', restSec: 30 },
                  intermediate: { reps: '30 sn', restSec: 30 },
                  experienced: { reps: '40 sn', restSec: 30 },
                  expert: { reps: '50 sn', restSec: 30 },
                },
              },
              {
                movementId: 'walking-lunge',
                byLevel: {
                  beginner: { reps: '10 yavaş adım', restSec: 60, note: 'Her adımda kalça fleksörünü esnet.' },
                  intermediate: { reps: '12 yavaş adım', restSec: 60 },
                  experienced: { reps: '16 yavaş adım', restSec: 60 },
                  expert: { reps: '16 yavaş adım (Baş Üstü Uzanışlı)', restSec: 60 },
                },
              },
            ],
            cooldownNote: '5 dk sırtüstü diz-göğüs ve derin burun nefesi.',
          },
          {
            id: 'home-w1-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Tüm Vücut 4 Tur Motor (Swing · Thruster · Burpee)',
            focus: 'Kalça Patlaması · Tam Vücut Metcon',
            estimatedMinutes: 30,
            warmupNote:
              '3 dk tempolu ısınma + 2 tur (10 Hip Hinge, 8 Air Squat, 6 Push-Up) + çalışma ağırlığıyla 5’er deneme tekrarı.',
            mainFormat: 'for_time',
            mainInstructions:
              '4 turu Time Cap 16 dk içinde tamamla. Tur sonlarında başlangıç/orta seviyede 30 sn nefes molası ver, tekniği bozmadan bitir.',
            durationSec: 960,
            rounds: 4,
            restBetweenRoundsSec: 30,
            exercises: [
              {
                movementId: 'kettlebell-swing',
                byLevel: {
                  beginner: { reps: '12', weightKg: { male: 12, female: 8 }, variationOverride: 'Russian KB/DB Swing', restSec: 15 },
                  intermediate: { reps: '16', weightKg: { male: 16, female: 12 }, variationOverride: 'Russian KB/DB Swing', restSec: 10 },
                  experienced: { reps: '20', weightKg: { male: 24, female: 16 }, variationOverride: 'American KB Swing', restSec: 5 },
                  expert: { reps: '24', weightKg: { male: 28, female: 20 }, variationOverride: 'American KB Swing', restSec: 0 },
                },
              },
              {
                movementId: 'dumbbell-thruster',
                byLevel: {
                  beginner: { reps: '8', weightKg: { male: 8, female: 5 }, restSec: 15, note: 'Tek DB Goblet Thruster olarak da yapılabilir.' },
                  intermediate: { reps: '10', weightKg: { male: 12.5, female: 7.5 }, restSec: 10 },
                  experienced: { reps: '12', weightKg: { male: 17.5, female: 12.5 }, restSec: 5 },
                  expert: { reps: '15', weightKg: { male: 22.5, female: 15 }, restSec: 0 },
                },
              },
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Adımlı Burpee', restSec: 30 },
                  intermediate: { reps: '10', restSec: 20 },
                  experienced: { reps: '12', restSec: 10 },
                  expert: { reps: '15', variationOverride: 'Lateral DB Burpee', restSec: 0 },
                },
              },
            ],
            cooldownNote: '5 dk yürüyüş + kalça, omuz ve arka bacak statik esnemesi.',
          },
        ],
      },
      {
        weekNumber: 2,
        theme: 'Metabolik Hacim & Tek Taraflı Kuvvet',
        goal: 'Tek bacak dengesi, kavrama dayanıklılığı ve EMOM tempo disipliniyle iş kapasitesini belirgin biçimde artır.',
        days: [
          {
            id: 'home-w2-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'Tek Bacak Kuvvet & Ağır Taşıma',
            focus: 'Lunge · Pistol Progresyonu · Farmer’s Carry',
            estimatedMinutes: 32,
            warmupNote:
              '3 dk ayak bileği ve kalça açılışı + 2 tur (10 Air Squat, 8/bacak tek bacak denge, 10 topuk kaldırma).',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '4 kontrollü kuvvet-dayanıklılık turu, her tur arası 60 sn dinlenme. Pistol Squat’ı seviyene uygun kutu/destek progresyonuyla temiz uygula.',
            rounds: 4,
            restBetweenSetsSec: 20,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'walking-lunge',
                byLevel: {
                  beginner: { reps: '14 adım', variationOverride: 'Reverse Lunge', restSec: 20 },
                  intermediate: { reps: '16 adım', weightKg: { male: 12.5, female: 7.5, label: '(Çift DB)' }, restSec: 20 },
                  experienced: { reps: '20 adım', weightKg: { male: 17.5, female: 12.5, label: '(Çift DB)' }, restSec: 15 },
                  expert: { reps: '24 adım', weightKg: { male: 22.5, female: 15, label: '(Front Rack DB)' }, restSec: 15 },
                },
              },
              {
                movementId: 'pistol-squat',
                byLevel: {
                  beginner: { reps: '8 toplam', variationOverride: 'Sandalye Hedefli Tek Bacak Squat', restSec: 20 },
                  intermediate: { reps: '10 toplam', variationOverride: 'Kapı/Destekli Pistol Squat', restSec: 20 },
                  experienced: { reps: '12 toplam', variationOverride: 'Alternating Pistol Squat', restSec: 15 },
                  expert: { reps: '16 toplam', weightKg: { male: 12, female: 8 }, variationOverride: 'Ağırlıklı Pistol Squat', restSec: 15 },
                },
              },
              {
                movementId: 'farmers-carry',
                byLevel: {
                  beginner: { reps: '30 sn yürüyüş/hold', weightKg: { male: 12.5, female: 7.5 }, restSec: 60 },
                  intermediate: { reps: '40 sn yürüyüş/hold', weightKg: { male: 17.5, female: 12.5 }, restSec: 60 },
                  experienced: { reps: '45 sn yürüyüş', weightKg: { male: 24, female: 16 }, restSec: 60 },
                  expert: { reps: '60 sn Suitcase Carry (30/30)', weightKg: { male: 28, female: 20 }, restSec: 60 },
                },
              },
            ],
            cooldownNote: 'Kalça fleksörü, gluteus (güvercin pozu) ve ön kol esnemesi — 5 dk.',
          },
          {
            id: 'home-w2-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: '16 Dakika Ev EMOM Motoru',
            focus: 'Tempo Disiplini · DB Snatch · KB Swing · Burpee',
            estimatedMinutes: 28,
            linkedWorkoutId: 'emom-engine-16',
            warmupNote: '3 dk ısınma + 2 tur (8 Hip Hinge, 6 hafif DB Snatch, 4 Burpee).',
            mainFormat: 'emom',
            mainInstructions:
              '16 dakika EMOM (4 tur × 4 dk): Dk 1 DB Snatch, Dk 2 KB/DB Swing, Dk 3 Burpee, Dk 4 komple 60 sn tam dinlenme! İlk 3 dakikada keskin çalış.',
            durationSec: 960,
            rounds: 16,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'dumbbell-snatch',
                byLevel: {
                  beginner: { reps: '10 (Dk 1)', weightKg: { male: 10, female: 6 }, restSec: 25 },
                  intermediate: { reps: '12 (Dk 1)', weightKg: { male: 15, female: 10 }, restSec: 20 },
                  experienced: { reps: '16 (Dk 1)', weightKg: { male: 22.5, female: 15 }, restSec: 18 },
                  expert: { reps: '20 (Dk 1)', weightKg: { male: 25, female: 17.5 }, restSec: 15 },
                },
              },
              {
                movementId: 'kettlebell-swing',
                byLevel: {
                  beginner: { reps: '12 (Dk 2)', weightKg: { male: 12, female: 8 }, variationOverride: 'Russian Swing', restSec: 25 },
                  intermediate: { reps: '16 (Dk 2)', weightKg: { male: 16, female: 12 }, restSec: 20 },
                  experienced: { reps: '18 (Dk 2)', weightKg: { male: 24, female: 16 }, restSec: 18 },
                  expert: { reps: '22 (Dk 2)', weightKg: { male: 28, female: 20 }, restSec: 15 },
                },
              },
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '8 (Dk 3)', variationOverride: 'Adımlı Burpee', restSec: 60, note: 'Dk 4 tam dinlenme!' },
                  intermediate: { reps: '10 (Dk 3)', restSec: 60, note: 'Dk 4 tam dinlenme!' },
                  experienced: { reps: '14 (Dk 3)', restSec: 60, note: 'Dk 4 tam dinlenme!' },
                  expert: { reps: '18 (Dk 3)', restSec: 60, note: 'Dk 4 tam dinlenme!' },
                },
              },
            ],
            cooldownNote: '4 dk yavaş yürüyüş + arka zincir ve omuz soğuması.',
          },
          {
            id: 'home-w2-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'Omuz & Bacak Hacmi AMRAP (15 dk)',
            focus: 'Dumbbell Push Press · Goblet Squat · Hollow Kor',
            estimatedMinutes: 28,
            warmupNote: '2 tur (10 kol çevirme, 10 Air Squat, 8 Push-Up, 20 sn Plank).',
            mainFormat: 'amrap',
            mainInstructions:
              '15 dakika boyunca 3 hareketi akıcı bir tempoyla dön. DB Push Press’te bacak itişini aktif kullanarak omuzlarını ekonomik kullan.',
            durationSec: 900,
            restBetweenRoundsSec: 15,
            exercises: [
              {
                movementId: 'push-press',
                byLevel: {
                  beginner: { reps: '10', weightKg: { male: 10, female: 6, label: '(Çift DB)' }, variationOverride: 'Dumbbell Push Press', restSec: 15 },
                  intermediate: { reps: '12', weightKg: { male: 15, female: 10, label: '(Çift DB)' }, variationOverride: 'Dumbbell Push Press', restSec: 10 },
                  experienced: { reps: '12', weightKg: { male: 20, female: 12.5, label: '(Çift DB)' }, variationOverride: 'Dumbbell Push Press', restSec: 5 },
                  expert: { reps: '15', weightKg: { male: 22.5, female: 15, label: '(Çift DB)' }, variationOverride: 'Dumbbell Push Press', restSec: 0 },
                },
              },
              {
                movementId: 'goblet-squat',
                byLevel: {
                  beginner: { reps: '12', weightKg: { male: 10, female: 6 }, restSec: 15 },
                  intermediate: { reps: '15', weightKg: { male: 16, female: 12 }, restSec: 10 },
                  experienced: { reps: '18', weightKg: { male: 24, female: 16 }, restSec: 5 },
                  expert: { reps: '20', weightKg: { male: 28, female: 20 }, restSec: 0 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { reps: '20 sn', variationOverride: 'Tuck Hollow', restSec: 20 },
                  intermediate: { reps: '30 sn', restSec: 15 },
                  experienced: { reps: '40 sn', restSec: 10 },
                  expert: { reps: '25 tekrar', variationOverride: 'Hollow Body Rock', restSec: 10 },
                },
              },
            ],
            cooldownNote: 'Omuz, üst sırt ve quadriceps statik esnemesi — 5 dk.',
          },
          {
            id: 'home-w2-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Nefes, Yürüyüş & Kor',
            focus: 'Aktif Toparlanma · Aerobik Taban · Postür',
            isRestDay: true,
            estimatedMinutes: 25,
            warmupNote: '3 dk ayak bileği, diz ve kalça açma hareketleri.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '3 rahat tur (RPE 4–5). Açık havada hafif koşu/tempolu yürüyüş veya evde yüksek diz yürüyüşüyle toparlanmayı hızlandır.',
            durationSec: 1200,
            rounds: 3,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'running',
                byLevel: {
                  beginner: { reps: '3 dk tempolu yürüyüş', restSec: 30 },
                  intermediate: { reps: '3 dk hafif jog', restSec: 30 },
                  experienced: { reps: '4 dk Z2 koşu', restSec: 30 },
                  expert: { reps: '5 dk Z2 koşu', restSec: 30 },
                },
              },
              {
                movementId: 'plank-hold',
                byLevel: {
                  beginner: { reps: '30 sn', restSec: 30 },
                  intermediate: { reps: '45 sn', restSec: 30 },
                  experienced: { reps: '60 sn', restSec: 30 },
                  expert: { reps: '70 sn', restSec: 30 },
                },
              },
              {
                movementId: 'air-squat',
                byLevel: {
                  beginner: { reps: '10 yavaş (dip 2 sn)', restSec: 60 },
                  intermediate: { reps: '12 yavaş (dip 2 sn)', restSec: 60 },
                  experienced: { reps: '15 yavaş (dip 2 sn)', restSec: 60 },
                  expert: { reps: '15 yavaş (dip 2 sn)', restSec: 60 },
                },
              },
            ],
            cooldownNote: '8 dk tüm vücut rahatlatıcı esneme.',
          },
          {
            id: 'home-w2-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'İp & Karın Merdiveni (ANNIE + Push-Up)',
            focus: 'Koordinasyon · Hızlı Nefes · Karın',
            estimatedMinutes: 25,
            linkedWorkoutId: 'benchmark-annie',
            warmupNote: '2 dk hafif ip atlama (veya jumping jack) + 15 Sit-Up + 10 Push-Up.',
            mainFormat: 'for_time',
            mainInstructions:
              '50-40-30-20-10 tekrar şemasında İp Atlama ve Sit-Up, her bloğun sonuna küçük Push-Up seti ekle (Time Cap: 12 dk). İp yoksa 1:1 Jumping Jack uygula.',
            durationSec: 720,
            restBetweenSetsSec: 15,
            exercises: [
              {
                movementId: 'double-under',
                byLevel: {
                  beginner: { reps: '50-40-30-20-10', variationOverride: 'Single-Under / Jumping Jack', restSec: 15 },
                  intermediate: { reps: '30-25-20-15-10', variationOverride: 'Double-Under', restSec: 10 },
                  experienced: { reps: '50-40-30-20-10', variationOverride: 'Double-Under (Rx)', restSec: 0 },
                  expert: { reps: '50-40-30-20-10', variationOverride: 'Unbroken Double-Under', restSec: 0 },
                },
              },
              {
                movementId: 'sit-up',
                byLevel: {
                  beginner: { reps: '25-20-15-10-5', restSec: 15 },
                  intermediate: { reps: '35-30-25-15-10', restSec: 10 },
                  experienced: { reps: '50-40-30-20-10', restSec: 0 },
                  expert: { reps: '50-40-30-20-10', variationOverride: 'Hızlı AbMat Sit-Up / V-Up', restSec: 0 },
                },
              },
              {
                movementId: 'push-up',
                byLevel: {
                  beginner: { reps: '5-5-5-5-5', variationOverride: 'Eğimli Push-Up', restSec: 15 },
                  intermediate: { reps: '8-8-8-8-8', restSec: 10 },
                  experienced: { reps: '10-10-10-10-10', restSec: 0 },
                  expert: { reps: '12-12-12-12-12', restSec: 0 },
                },
              },
            ],
            cooldownNote: 'Baldır, karın ve göğüs esnemesi — 5 dk.',
          },
        ],
      },
      {
        weekNumber: 3,
        theme: 'İnterval Patlaması & Yoğunluk',
        goal: 'Yüksek nabız altında bacak-omuz dayanıklılığını test et, kısa dinlenmeli sprintlerle anaerobik tavanı yükselt.',
        days: [
          {
            id: 'home-w3-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: '21-15-9 Evde Thruster + Burpee Sprinti',
            focus: 'Yüksek Yoğunluk · İtiş · Nabız Zirvesi',
            estimatedMinutes: 25,
            warmupNote:
              '3 dk ısınma + 2 tur (10 Air Squat, 6 Push-Up, 20 sn Hollow Hold) + çalışma ağırlığıyla 5 DB Thruster.',
            mainFormat: 'for_time',
            mainInstructions:
              '21-15-9 Dumbbell Thruster ve Burpee kombinasyonunu en yüksek kontrollü hızla tamamla (Time Cap: 12 dk), ardından 3 set Hollow Hold ile koru kilitle.',
            durationSec: 720,
            restBetweenSetsSec: 15,
            exercises: [
              {
                movementId: 'dumbbell-thruster',
                byLevel: {
                  beginner: { reps: '15-12-9', weightKg: { male: 10, female: 6 }, restSec: 20 },
                  intermediate: { reps: '21-15-9', weightKg: { male: 15, female: 10 }, restSec: 15 },
                  experienced: { reps: '21-15-9', weightKg: { male: 20, female: 12.5 }, restSec: 10 },
                  expert: { reps: '21-15-9', weightKg: { male: 22.5, female: 15 }, restSec: 0 },
                },
              },
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '15-12-9', variationOverride: 'Adımlı Burpee', restSec: 20 },
                  intermediate: { reps: '21-15-9', restSec: 15 },
                  experienced: { reps: '21-15-9', variationOverride: 'Dumbbell Üstü Burpee', restSec: 10 },
                  expert: { reps: '21-15-9', variationOverride: 'Hızlı DB-Facing Burpee', restSec: 0 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { sets: 3, reps: '25 sn (Bitirici)', restSec: 45 },
                  intermediate: { sets: 3, reps: '35 sn (Bitirici)', restSec: 45 },
                  experienced: { sets: 3, reps: '45 sn (Bitirici)', restSec: 45 },
                  expert: { sets: 3, reps: '60 sn (Bitirici)', restSec: 45 },
                },
              },
            ],
            cooldownNote: '4 dk yürüyüş + omuz, bacak ve bel rahatlatma esnemesi.',
          },
          {
            id: 'home-w3-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: 'Arka Zincir & Tam Vücut Kontrol EMOM (16 dk)',
            focus: 'RDL · Turkish Get-Up · Farmer’s Carry · Squat',
            estimatedMinutes: 30,
            warmupNote: '3 dk kalça ve omuz mobilitesi + 2 tur (8 Glute Bridge, 6 Air Squat, 1/kol hafif TGU).',
            mainFormat: 'emom',
            mainInstructions:
              '16 dakika EMOM (4 istasyon × 4 tur). Ağırlıklı hareketlerde kontrolü elden bırakma; 4. dakikadaki hızlı Air Squat ile nabzı canlı tut.',
            durationSec: 960,
            rounds: 16,
            restBetweenSetsSec: 20,
            exercises: [
              {
                movementId: 'romanian-deadlift',
                byLevel: {
                  beginner: { reps: '10 (Dk 1)', weightKg: { male: 12.5, female: 7.5, label: '(Çift DB)' }, restSec: 25 },
                  intermediate: { reps: '12 (Dk 1)', weightKg: { male: 17.5, female: 12.5, label: '(Çift DB)' }, restSec: 20 },
                  experienced: { reps: '12 (Dk 1)', weightKg: { male: 22.5, female: 15, label: '(Çift DB)' }, restSec: 20 },
                  expert: { reps: '14 (Dk 1)', weightKg: { male: 27.5, female: 17.5, label: '(Çift DB)' }, restSec: 18 },
                },
              },
              {
                movementId: 'turkish-get-up',
                byLevel: {
                  beginner: { reps: '2 toplam (Dk 2)', weightKg: { male: 8, female: 6 }, restSec: 20 },
                  intermediate: { reps: '2 toplam (Dk 2)', weightKg: { male: 14, female: 10 }, restSec: 20 },
                  experienced: { reps: '2 toplam (Dk 2)', weightKg: { male: 20, female: 14 }, restSec: 20 },
                  expert: { reps: '2 toplam (Dk 2)', weightKg: { male: 24, female: 16 }, restSec: 15 },
                },
              },
              {
                movementId: 'farmers-carry',
                byLevel: {
                  beginner: { reps: '35 sn (Dk 3)', weightKg: { male: 15, female: 10 }, restSec: 25 },
                  intermediate: { reps: '40 sn (Dk 3)', weightKg: { male: 20, female: 14 }, restSec: 20 },
                  experienced: { reps: '45 sn (Dk 3)', weightKg: { male: 28, female: 20 }, restSec: 15 },
                  expert: { reps: '45 sn (Dk 3)', weightKg: { male: 32, female: 24 }, restSec: 15 },
                },
              },
              {
                movementId: 'air-squat',
                byLevel: {
                  beginner: { reps: '14 (Dk 4)', restSec: 25 },
                  intermediate: { reps: '18 (Dk 4)', restSec: 20 },
                  experienced: { reps: '22 (Dk 4)', restSec: 18 },
                  expert: { reps: '25 (Dk 4)', variationOverride: 'Hızlı Air / Jump Squat', restSec: 15 },
                },
              },
            ],
            cooldownNote: 'Hamstring, ön kol ve omuz açıcı esnemeler — 5 dk.',
          },
          {
            id: 'home-w3-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: '4 Tur Yüksek Efor + 90 sn Dinlenme',
            focus: 'Koşu Sprint · DB Snatch · Dikey İtiş',
            estimatedMinutes: 30,
            warmupNote: '3 dk hafif jog + 2 tur (8 Pike Push-Up, 8 DB Snatch, 10 Lunge).',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '4 hızlı tur, her tur arasında kesin 90 sn dinlenme! Koşu alanın yoksa 400m yerine 75 sn yüksek tempolu ip atlama veya yerinde sprint uygula.',
            rounds: 4,
            workSec: 150,
            restBetweenRoundsSec: 90,
            exercises: [
              {
                movementId: 'running',
                byLevel: {
                  beginner: { reps: '200 m', restSec: 15 },
                  intermediate: { reps: '300 m', restSec: 10 },
                  experienced: { reps: '400 m', restSec: 5 },
                  expert: { reps: '400 m (Sprint)', restSec: 0 },
                },
              },
              {
                movementId: 'dumbbell-snatch',
                byLevel: {
                  beginner: { reps: '10 toplam', weightKg: { male: 10, female: 6 }, restSec: 15 },
                  intermediate: { reps: '14 toplam', weightKg: { male: 17.5, female: 12.5 }, restSec: 10 },
                  experienced: { reps: '16 toplam', weightKg: { male: 22.5, female: 15 }, restSec: 5 },
                  expert: { reps: '20 toplam', weightKg: { male: 27.5, female: 17.5 }, restSec: 0 },
                },
              },
              {
                movementId: 'hspu',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Pike Push-Up', restSec: 90 },
                  intermediate: { reps: '8', variationOverride: 'Ayaklar Yüksekte Pike Push-Up', restSec: 90 },
                  experienced: { reps: '10', variationOverride: 'Duvarda Kipping HSPU', restSec: 90 },
                  expert: { reps: '10', variationOverride: 'Strict HSPU', restSec: 90 },
                },
              },
            ],
            cooldownNote: '4 dk yürüyüş + boyun, omuz ve baldır esnemesi.',
          },
          {
            id: 'home-w3-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Kalça Açılışı & Stabilite',
            focus: 'Aktif Toparlanma · Derin Squat · Kor',
            isRestDay: true,
            estimatedMinutes: 20,
            warmupNote: '4 dk torasik açılış ve ayak bileği mobilitesi.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              '3 yavaş, kaliteli mobilite ve kor turu. Goblet Squat dip noktasında dirseklerinle dizlerini hafifçe dışa açıp 3 sn bekle.',
            durationSec: 1200,
            rounds: 3,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'goblet-squat',
                byLevel: {
                  beginner: { reps: '6 (3 sn dip bekle)', weightKg: { male: 8, female: 4 }, restSec: 30 },
                  intermediate: { reps: '6 (3 sn dip bekle)', weightKg: { male: 12, female: 8 }, restSec: 30 },
                  experienced: { reps: '8 (3 sn dip bekle)', weightKg: { male: 16, female: 12 }, restSec: 30 },
                  expert: { reps: '8 (3 sn dip bekle)', weightKg: { male: 20, female: 14 }, restSec: 30 },
                },
              },
              {
                movementId: 'plank-hold',
                byLevel: {
                  beginner: { reps: '35 sn', restSec: 30 },
                  intermediate: { reps: '45 sn', restSec: 30 },
                  experienced: { reps: '60 sn', restSec: 30 },
                  expert: { reps: '75 sn', restSec: 30 },
                },
              },
              {
                movementId: 'walking-lunge',
                byLevel: {
                  beginner: { reps: '12 sakin adım', restSec: 60 },
                  intermediate: { reps: '14 sakin adım', restSec: 60 },
                  experienced: { reps: '16 sakin adım', restSec: 60 },
                  expert: { reps: '16 sakin adım', restSec: 60 },
                },
              },
            ],
            cooldownNote: '6 dk kalça fleksörü, adduktor ve alt sırt statik esnemesi.',
          },
          {
            id: 'home-w3-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Evde Uzun Chipper — 200+ Tekrarlı Mücadele',
            focus: 'Kas Dayanıklılığı · Mental Direnç',
            estimatedMinutes: 30,
            warmupNote: '3 dk dinamik ısınma + 1 mini tur (10 Air Squat, 8 Swing, 6 Push-Up, 10 Sit-Up).',
            mainFormat: 'chipper',
            mainInstructions:
              '4 hareketi baştan sona sırayla bitir (Time Cap: 20 dk). Her hareketi baştan planladığın 10–15’lik temiz setlere bölerek duraksamadan ilerle.',
            durationSec: 1200,
            restBetweenSetsSec: 20,
            exercises: [
              {
                movementId: 'air-squat',
                byLevel: {
                  beginner: { reps: '50', restSec: 20 },
                  intermediate: { reps: '70', restSec: 15 },
                  experienced: { reps: '90', restSec: 10 },
                  expert: { reps: '100', variationOverride: 'Ağırlık Yelekli / Hızlı Air Squat', restSec: 5 },
                },
              },
              {
                movementId: 'kettlebell-swing',
                byLevel: {
                  beginner: { reps: '40', weightKg: { male: 12, female: 8 }, variationOverride: 'Russian Swing', restSec: 20 },
                  intermediate: { reps: '50', weightKg: { male: 16, female: 12 }, restSec: 15 },
                  experienced: { reps: '60', weightKg: { male: 24, female: 16 }, restSec: 10 },
                  expert: { reps: '75', weightKg: { male: 24, female: 16 }, restSec: 5 },
                },
              },
              {
                movementId: 'push-up',
                byLevel: {
                  beginner: { reps: '30', variationOverride: 'Eğimli Push-Up', restSec: 20 },
                  intermediate: { reps: '45', restSec: 15 },
                  experienced: { reps: '60', restSec: 10 },
                  expert: { reps: '75', restSec: 5 },
                },
              },
              {
                movementId: 'sit-up',
                byLevel: {
                  beginner: { reps: '40', restSec: 0 },
                  intermediate: { reps: '60', restSec: 0 },
                  experienced: { reps: '80', restSec: 0 },
                  expert: { reps: '100', restSec: 0 },
                },
              },
            ],
            cooldownNote: '5 dk tam vücut soğuma ve derin nefes.',
          },
        ],
      },
      {
        weekNumber: 4,
        theme: 'Motor Testi & Zirve Haftası',
        goal: '4 haftalık ev motorunun gücünü ileri vücut ağırlığı becerileri, 20 dk AMRAP testi ve final şampiyonasıyla taçlandır.',
        days: [
          {
            id: 'home-w4-d1',
            dayNumber: 1,
            dayLabel: '1. Gün · Pazartesi',
            title: 'İleri Vücut Ağırlığı Kuvvet (Pistol & HSPU)',
            focus: 'Tek Bacak Gücü · Dikey İtiş · Kavrama',
            estimatedMinutes: 35,
            warmupNote: '4 dk bilek, omuz ve ayak bileği açılışı + 2 tur (8 Pike Push-Up, 8 Reverse Lunge).',
            mainFormat: 'strength',
            mainInstructions:
              '4 odaklanmış kuvvet seti, hareketler arası kontrollü geçiş ve tur sonu 90 sn tam dinlenme. Maksimum tekrar yerine en kaliteli teknik tekrarı hedefle.',
            rounds: 4,
            restBetweenSetsSec: 90,
            restBetweenRoundsSec: 90,
            exercises: [
              {
                movementId: 'pistol-squat',
                byLevel: {
                  beginner: { sets: 4, reps: '6 / bacak', variationOverride: 'Kutu/Sandalye Pistol', restSec: 30 },
                  intermediate: { sets: 4, reps: '6 / bacak', variationOverride: 'Topuk Destekli Pistol', restSec: 30 },
                  experienced: { sets: 4, reps: '8 / bacak', variationOverride: 'Serbest Pistol Squat', restSec: 30 },
                  expert: { sets: 4, reps: '8 / bacak', weightKg: { male: 16, female: 12 }, variationOverride: 'Ağırlıklı Pistol Squat', restSec: 30 },
                },
              },
              {
                movementId: 'hspu',
                byLevel: {
                  beginner: { sets: 4, reps: '8', variationOverride: 'Pike Push-Up', restSec: 30 },
                  intermediate: { sets: 4, reps: '8', variationOverride: 'Ayaklar Koltukta Pike Push-Up', restSec: 30 },
                  experienced: { sets: 4, reps: '8', variationOverride: 'Duvarda Kipping HSPU', restSec: 30 },
                  expert: { sets: 4, reps: '8', variationOverride: 'Strict / Deficit HSPU', restSec: 30 },
                },
              },
              {
                movementId: 'farmers-carry',
                byLevel: {
                  beginner: { sets: 4, reps: '40 sn', weightKg: { male: 16, female: 10 }, restSec: 90 },
                  intermediate: { sets: 4, reps: '45 sn', weightKg: { male: 22.5, female: 15 }, restSec: 90 },
                  experienced: { sets: 4, reps: '50 sn', weightKg: { male: 30, female: 20 }, restSec: 90 },
                  expert: { sets: 4, reps: '60 sn', weightKg: { male: 36, female: 24 }, restSec: 90 },
                },
              },
            ],
            cooldownNote: 'Omuz, triseps, kalça ve ön kol statik esnemesi — 5 dk.',
          },
          {
            id: 'home-w4-d2',
            dayNumber: 2,
            dayLabel: '2. Gün · Salı',
            title: '20 Dakika Ev AMRAP Motor Testi',
            focus: 'Aerobik Dayanıklılık · Tüm Vücut Akışı',
            estimatedMinutes: 32,
            warmupNote: '3 dk hafif ip/jog + 2 mini tur (6 DB Snatch, 6 Push-Up, 8 Goblet Squat).',
            mainFormat: 'amrap',
            mainInstructions:
              '20 dakika boyunca olabildiğince çok tur tamamla ve toplam skorunu Günlüğe kaydet! İlk 6 dakikada aşırı hızlı çıkma; sabit metronom kazanır.',
            durationSec: 1200,
            restBetweenRoundsSec: 15,
            exercises: [
              {
                movementId: 'dumbbell-snatch',
                byLevel: {
                  beginner: { reps: '10 toplam', weightKg: { male: 10, female: 6 }, restSec: 15 },
                  intermediate: { reps: '12 toplam', weightKg: { male: 15, female: 10 }, restSec: 10 },
                  experienced: { reps: '14 toplam', weightKg: { male: 22.5, female: 15 }, restSec: 5 },
                  expert: { reps: '16 toplam', weightKg: { male: 25, female: 17.5 }, restSec: 0 },
                },
              },
              {
                movementId: 'push-up',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Eğimli Push-Up', restSec: 15 },
                  intermediate: { reps: '12', restSec: 10 },
                  experienced: { reps: '15', restSec: 5 },
                  expert: { reps: '18', restSec: 0 },
                },
              },
              {
                movementId: 'goblet-squat',
                byLevel: {
                  beginner: { reps: '12', weightKg: { male: 10, female: 6 }, restSec: 15 },
                  intermediate: { reps: '15', weightKg: { male: 16, female: 12 }, restSec: 10 },
                  experienced: { reps: '18', weightKg: { male: 24, female: 16 }, restSec: 5 },
                  expert: { reps: '20', weightKg: { male: 28, female: 20 }, restSec: 0 },
                },
              },
              {
                movementId: 'double-under',
                byLevel: {
                  beginner: { reps: '40', variationOverride: 'Single-Under / Jumping Jack', restSec: 20 },
                  intermediate: { reps: '25', variationOverride: 'Double-Under', restSec: 15 },
                  experienced: { reps: '40', variationOverride: 'Double-Under (Rx)', restSec: 10 },
                  expert: { reps: '55', variationOverride: 'Unbroken Double-Under', restSec: 0 },
                },
              },
            ],
            cooldownNote: '5 dk yürüyüş + tam vücut gevşetme esnemesi.',
          },
          {
            id: 'home-w4-d3',
            dayNumber: 3,
            dayLabel: '3. Gün · Çarşamba',
            title: 'Anaerobik Tabata Sprinti',
            focus: 'Maksimum Güç · Burpee · Swing · Hollow',
            estimatedMinutes: 22,
            warmupNote: '3 dk dinamik ısınma + 10 Hip Hinge + 6 yavaş Burpee + 20 sn Hollow Hold.',
            mainFormat: 'tabata',
            mainInstructions:
              '3 istasyon × 8 tur Tabata (20 sn maksimum efor / 10 sn dinlenme), istasyonlar arası 60 sn tam dinlenme!',
            rounds: 8,
            workSec: 20,
            restBetweenSetsSec: 10,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '20 sn Adımlı Burpee', variationOverride: 'Adımlı Burpee', restSec: 10 },
                  intermediate: { reps: '20 sn Standart Burpee', restSec: 10 },
                  experienced: { reps: '20 sn Hızlı Burpee', restSec: 10 },
                  expert: { reps: '20 sn Maks Burpee (7+ hedef)', restSec: 10 },
                },
              },
              {
                movementId: 'kettlebell-swing',
                byLevel: {
                  beginner: { reps: '20 sn Russian Swing', weightKg: { male: 12, female: 8 }, restSec: 10 },
                  intermediate: { reps: '20 sn Russian Swing', weightKg: { male: 16, female: 12 }, restSec: 10 },
                  experienced: { reps: '20 sn Russian/American Swing', weightKg: { male: 24, female: 16 }, restSec: 10 },
                  expert: { reps: '20 sn Ağır Russian Swing', weightKg: { male: 32, female: 24 }, restSec: 10 },
                },
              },
              {
                movementId: 'hollow-hold',
                byLevel: {
                  beginner: { reps: '20 sn Tuck Hollow', variationOverride: 'Tuck Hollow', restSec: 60 },
                  intermediate: { reps: '20 sn Hollow Hold', restSec: 60 },
                  experienced: { reps: '20 sn Hollow Hold', restSec: 60 },
                  expert: { reps: '20 sn Hollow Rock', variationOverride: 'Hollow Body Rock', restSec: 60 },
                },
              },
            ],
            cooldownNote: '4 dk yavaş nefes ve bel-kalça rahatlatma.',
          },
          {
            id: 'home-w4-d4',
            dayNumber: 4,
            dayLabel: '4. Gün · Perşembe',
            title: 'Aktif Toparlanma · Final Öncesi Mobilite',
            focus: 'Aktif Toparlanma · Sinir Sistemi Tazelenmesi',
            isRestDay: true,
            estimatedMinutes: 20,
            warmupNote: '5 dk kedi-inek, torasik rotasyon ve ayak bileği açılışı.',
            mainFormat: 'rounds_with_rest',
            mainInstructions:
              'Final şampiyonası öncesi 2 sakin tur (RPE 4). Vücudu yormadan eklemleri yağla ve hareket menzilini koru.',
            durationSec: 1200,
            rounds: 2,
            restBetweenRoundsSec: 60,
            exercises: [
              {
                movementId: 'turkish-get-up',
                byLevel: {
                  beginner: { reps: '2 / kol', variationOverride: 'Ağırlıksız TGU', restSec: 30 },
                  intermediate: { reps: '2 / kol', weightKg: { male: 10, female: 6 }, restSec: 30 },
                  experienced: { reps: '2 / kol', weightKg: { male: 16, female: 10 }, restSec: 30 },
                  expert: { reps: '2 / kol', weightKg: { male: 20, female: 14 }, restSec: 30 },
                },
              },
              {
                movementId: 'plank-hold',
                byLevel: {
                  beginner: { reps: '30 sn', restSec: 30 },
                  intermediate: { reps: '45 sn', restSec: 30 },
                  experienced: { reps: '60 sn', restSec: 30 },
                  expert: { reps: '60 sn', restSec: 30 },
                },
              },
              {
                movementId: 'air-squat',
                byLevel: {
                  beginner: { reps: '12 sakin', restSec: 60 },
                  intermediate: { reps: '15 sakin', restSec: 60 },
                  experienced: { reps: '15 sakin', restSec: 60 },
                  expert: { reps: '15 sakin', restSec: 60 },
                },
              },
            ],
            cooldownNote: '8 dk derin esneme ve diyafram nefesi.',
          },
          {
            id: 'home-w4-d5',
            dayNumber: 5,
            dayLabel: '5. Gün · Cumartesi',
            title: 'Final Testi — 5 Tur Evde Tam Vücut Şampiyonası',
            focus: 'Final Benchmark · Motor · Bacak · İtiş',
            estimatedMinutes: 32,
            warmupNote:
              '3 dk hafif koşu/ip + 2 mini tur (6 DB Thruster, 8 Walking Lunge, 4 Burpee) + nefes odaklanması.',
            mainFormat: 'for_time',
            mainInstructions:
              '5 turu Time Cap 20 dk içinde bitir ve final süreni Günlüğe kaydet! Koşu yerine 45–60 sn yüksek tempolu ip atlama veya yerinde sprint uygulanabilir.',
            durationSec: 1200,
            rounds: 5,
            restBetweenRoundsSec: 20,
            exercises: [
              {
                movementId: 'running',
                byLevel: {
                  beginner: { reps: '200 m (veya 45 sn hızlı adım)', restSec: 15 },
                  intermediate: { reps: '300 m (veya 60 sn ip)', restSec: 10 },
                  experienced: { reps: '400 m', restSec: 5 },
                  expert: { reps: '400 m', restSec: 0 },
                },
              },
              {
                movementId: 'dumbbell-thruster',
                byLevel: {
                  beginner: { reps: '8', weightKg: { male: 10, female: 6 }, restSec: 15 },
                  intermediate: { reps: '10', weightKg: { male: 15, female: 10 }, restSec: 10 },
                  experienced: { reps: '12', weightKg: { male: 20, female: 12.5 }, restSec: 5 },
                  expert: { reps: '15', weightKg: { male: 22.5, female: 15 }, restSec: 0 },
                },
              },
              {
                movementId: 'walking-lunge',
                byLevel: {
                  beginner: { reps: '12 adım', restSec: 15 },
                  intermediate: { reps: '16 adım', restSec: 10 },
                  experienced: { reps: '20 adım', weightKg: { male: 15, female: 10, label: '(Çift DB)' }, restSec: 5 },
                  expert: { reps: '24 adım', weightKg: { male: 20, female: 12.5, label: '(Çift DB)' }, restSec: 0 },
                },
              },
              {
                movementId: 'burpee',
                byLevel: {
                  beginner: { reps: '8', variationOverride: 'Adımlı Burpee', restSec: 25 },
                  intermediate: { reps: '10', restSec: 15 },
                  experienced: { reps: '12', restSec: 10 },
                  expert: { reps: '15', restSec: 0 },
                },
              },
            ],
            cooldownNote: '5 dk yürüyüş + tam vücut soğuma esnemesi. Tebrikler — 4 haftalık Evde Motor programını tamamladın!',
          },
        ],
      },
    ],
  },
];
