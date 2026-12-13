import type { Movement } from '../types/training';
import { EXTRA_MOVEMENTS } from './movementsExpansion';

const BASE_MOVEMENTS: Movement[] = [
  {
    id: 'back-squat',
    name: 'Back Squat',
    turkishSubtitle: 'Barbell Arka Çömelme',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['barbell'],
    primaryMuscles: ['Quadriceps', 'Gluteus (Kalça)', 'Core'],
    secondaryMuscles: ['Hamstring', 'Erector Spinae (Bel)'],
    sensitivitySafe: ['shoulder_friendly'],
    summary:
      'Alt vücut kuvvetinin ve tüm fonksiyonel kaldırışların temel taşı. Omuz arkasında taşınan bar ile kalça kırılımının diz altına inmesi ve kontrollü yükselişi hedefler.',
    steps: [
      {
        phase: '1. Kurulum (Setup)',
        instruction:
          'Barı trapez kaslarının üstüne yerleştir, kürek kemiklerini sık. Ayakları omuz genişliğinde aç, parmak uçlarını hafifçe (10–15°) dışa çevir, derin karın nefesi al (bracing).',
      },
      {
        phase: '2. İniş (Eccentric)',
        instruction:
          'Kalçayı hafifçe geriye ve aşağı doğru indir. Dizler ayak parmak uçlarıyla aynı hizada dışa doğru açılsın. Kalça kıvrımı diz hizasının altına (paralel altı) inene kadar göğsü dik tut.',
      },
      {
        phase: '3. Yükseliş (Drive)',
        instruction:
          'Tüm ayak tabanıyla yeri iterek dikey yüksel. Tepede kalçayı ve dizleri tam kilitle, üst noktada nefesi verip yeni tekrara hazırlan.',
      },
    ],
    cues: [
      'Karın duvarını 360° sıkı tut (bracing)',
      'Dizleri ayak parmak uçları yönünde dışa it',
      'Göğsü dik tut, topuklar yerden kalkmasın',
    ],
    commonFaults: [
      {
        fault: 'Dizlerin içe doğru çökmesi (valgus)',
        fix: 'Ağırlığı hafiflet, dizlerini dışa doğru itmeye odaklan ve ayak kemerini aktif tut.',
      },
      {
        fault: 'Topukların yerden kalkması',
        fix: 'Ayak bileği mobilitesi çalış, duruşu biraz genişlet veya topuk altı ince destek/halter ayakkabısı kullan.',
      },
    ],
    media: {
      animationKey: 'squat_barbell',
      animationPhases: ['Kurulum & Nefes', 'Paralel Altı İniş', 'Dikey İtiş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Goblet Squat veya Boş Bar Back Squat',
        suggestedWeightKg: { male: 20, female: 15 },
        repRange: '8–10 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 120,
        notes: 'Öncelik tam hareket menzili (ROM) ve nötr omurgadır.',
      },
      intermediate: {
        variationName: 'Back Squat (%65–75 1RM)',
        suggestedWeightKg: { male: 60, female: 40 },
        repRange: '5–8 tekrar',
        recommendedSets: '4–5 set',
        recommendedRestSec: 120,
        notes: 'Kontrollü 2 saniyelik iniş, patlayıcı yükseliş uygula.',
      },
      experienced: {
        variationName: 'Back Squat (%75–85 1RM)',
        suggestedWeightKg: { male: 90, female: 60 },
        repRange: '3–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 150,
        notes: 'Her set öncesi sabit nefes kilidi ve bar hızı takibi.',
      },
      expert: {
        variationName: 'Ağır Back Squat / Pause Back Squat (%85–92 1RM)',
        suggestedWeightKg: { male: 120, female: 80 },
        repRange: '1–3 tekrar',
        recommendedSets: '5–6 set',
        recommendedRestSec: 180,
        notes: 'Dip noktada 2 sn beklemeli (pause) varyasyonla güç üretimi artırılabilir.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell yok / Ev ortamı',
        alternativeMovementId: 'air-squat',
        note: 'Dumbbell veya sırt çantasıyla Goblet Squat ya da tempolu Air Squat yap.',
      },
      {
        reason: 'Bel hassasiyeti',
        alternativeMovementId: 'walking-lunge',
        note: 'Omurgaya aksiyel yük bindirmeyen tek bacaklı lunge varyasyonuna geç.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'front-squat',
    name: 'Front Squat',
    turkishSubtitle: 'Ön Rack Pozisyonunda Çömelme',
    modality: 'weightlifting',
    difficultyBase: 'intermediate',
    equipment: ['barbell'],
    primaryMuscles: ['Quadriceps', 'Üst Sırt', 'Core'],
    secondaryMuscles: ['Gluteus', 'Ön Omuz'],
    sensitivitySafe: ['back_friendly'],
    summary:
      'Barı önde omuz yuvasında (front rack) tutarak yapılan, gövdeyi daha dik tutan ve Clean yakalamasını doğrudan güçlendiren squat varyasyonu.',
    steps: [
      {
        phase: '1. Front Rack Kurulumu',
        instruction:
          'Barı ön omuzların üzerine oturt, parmak uçları barı hafifçe kavrasın. Dirsekleri yere paralel olacak kadar yukarı kaldır.',
      },
      {
        phase: '2. Dik İniş',
        instruction:
          'Dirseklerin düşmesine izin vermeden kalçayı aşağı indir. Göğüs kafesi tamamen dik kalır, dizler ileri ve dışa açılır.',
      },
      {
        phase: '3. Güçlü Çıkış',
        instruction:
          'Dip noktadan dirsekleri daha da yukarı yönlendirerek kalça ve bacaklarla yüksel.',
      },
    ],
    cues: ['Dirsekler daima yüksek', 'Bar boğaza yakın omuz rafında', 'Gövde dik, sırt kilitli'],
    commonFaults: [
      {
        fault: 'İnişte dirseklerin düşmesi ve barın öne yuvarlanması',
        fix: 'Lat ve triseps esnekliği çalış; bilek zorlanıyorsa çapraz kol veya 2 parmak tutuş kullan.',
      },
    ],
    media: {
      animationKey: 'squat_front',
      animationPhases: ['Front Rack', 'Dik Çömelme', 'Dirsekler Yukarı Çıkış'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Dumbbell Front Squat',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '8–10 tekrar',
        recommendedSets: '3 set',
        recommendedRestSec: 90,
        notes: 'Dumbbell ile bilek baskısı olmadan dik gövde mekaniğini öğren.',
      },
      intermediate: {
        variationName: 'Barbell Front Squat',
        suggestedWeightKg: { male: 50, female: 35 },
        repRange: '5–6 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 120,
        notes: 'Dirsek yüksekliğini son tekrara kadar koru.',
      },
      experienced: {
        variationName: 'Front Squat (%75–85 1RM)',
        suggestedWeightKg: { male: 75, female: 50 },
        repRange: '3–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 150,
        notes: 'Clean sonrası kalkış gücünü destekler.',
      },
      expert: {
        variationName: 'Heavy Front Squat / 1.5 Rep Front Squat',
        suggestedWeightKg: { male: 100, female: 65 },
        repRange: '2–3 tekrar',
        recommendedSets: '5–6 set',
        recommendedRestSec: 180,
        notes: 'Yüksek yoğunlukta gövde rijitliği ve dip çıkışı odaklı.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell yok',
        alternativeMovementId: 'air-squat',
        note: 'İki dumbbell veya tek kettlebell ile Goblet/Front Squat uygula.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'deadlift',
    name: 'Deadlift',
    turkishSubtitle: 'Yerden Tam Vücut Kaldırış',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['barbell'],
    primaryMuscles: ['Hamstring', 'Gluteus', 'Erector Spinae (Bel/Sırt)'],
    secondaryMuscles: ['Latissimus Dorsi', 'Ön Kol (Kavrama)', 'Core'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly'],
    summary:
      'Arka zinciri (posterior chain) en güçlü geliştiren temel menteşe (hip hinge) hareketi. Yerden duran yükü nötr omurgayla kalça kilidine taşımayı öğretir.',
    steps: [
      {
        phase: '1. Kurulum & Gerginlik',
        instruction:
          'Ayaklar kalça genişliğinde, bar tam orta ayak hizasında olsun. Kaval kemiklerini bara yaklaştır, barı omuz genişliğinin hemen dışından tut ve koltuk altlarını sık (bar boşluğunu al).',
      },
      {
        phase: '2. Yerden İtiş',
        instruction:
          'Sırt açısını bozmadan bacaklarla yeri it. Bar diz hizasına kadar kaval kemiklerine yakın dikey yükselsin.',
      },
      {
        phase: '3. Kalça Kilidi (Lockout)',
        instruction:
          'Bar dizi geçtiğinde kalçayı öne sürerek tam dik duruşa gel. Beli geriye aşırı bükme; kontrollü biçimde önce kalçayı geriye alarak barı indir.',
      },
    ],
    cues: [
      'Bar vücuda yapışık yükselsin',
      'Koltuk altlarında portakal sıkıyormuş gibi lat’ları aktive et',
      'Kaldırmadan önce barın tık sesini (slack) al',
    ],
    commonFaults: [
      {
        fault: 'Alt sırtın (belin) yuvarlanması',
        fix: 'Ağırlığı düşür, kaldırmadan önce göğsü ileri çıkar ve karın kilidini kur.',
      },
      {
        fault: 'Kalçanın bar yükselmeden önce çok hızlı kalkması',
        fix: 'Başlangıçta bacaklarla yeri itmeye odaklan; omuz ve kalça aynı hızda yükselsin.',
      },
    ],
    media: {
      animationKey: 'deadlift',
      animationPhases: ['Kurulum & Gerginlik', 'Dikey Çekiş', 'Kalça Kilidi'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Kettlebell veya Hafif Barbell Deadlift',
        suggestedWeightKg: { male: 40, female: 25 },
        repRange: '8–10 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 120,
        notes: 'Kalça menteşesi (hip hinge) refleksini sıfır bel yuvarlanmasıyla oturt.',
      },
      intermediate: {
        variationName: 'Standart Barbell Deadlift',
        suggestedWeightKg: { male: 70, female: 45 },
        repRange: '5–8 tekrar',
        recommendedSets: '4–5 set',
        recommendedRestSec: 120,
        notes: 'Metcon içinde dokun-kalk (touch & go) yerine kontrollü reset yap.',
      },
      experienced: {
        variationName: 'Rx Barbell Deadlift (102/70 kg Metcon veya %80 1RM)',
        suggestedWeightKg: { male: 102, female: 70 },
        repRange: '5 tekrar (Kuvvet) / 9–15 (WOD)',
        recommendedSets: '5 set',
        recommendedRestSec: 150,
        notes: 'Ağır setlerde Hook Grip veya kontrollü ters tutuş kullanabilirsin.',
      },
      expert: {
        variationName: 'Ağır Deadlift (%85–92 1RM) / Yüksek Hacim Rx+',
        suggestedWeightKg: { male: 140, female: 95 },
        repRange: '2–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 180,
        notes: 'Nefes kilidi ve arka zincir dayanıklılığı maksimum seviyede.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell yok',
        alternativeMovementId: 'kettlebell-swing',
        note: 'Ağır Kettlebell Deadlift veya Kettlebell Swing ile arka zinciri çalıştır.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'thruster',
    name: 'Thruster',
    turkishSubtitle: 'Ön Squat + Patlayıcı Baş Üstü İtiş',
    modality: 'weightlifting',
    difficultyBase: 'intermediate',
    equipment: ['barbell', 'dumbbell'],
    primaryMuscles: ['Quadriceps', 'Omuz (Deltoid)', 'Gluteus'],
    secondaryMuscles: ['Triceps', 'Core', 'Kardiyovasküler Sistem'],
    sensitivitySafe: [],
    summary:
      'Front Squat ile Push Press’in tek bir akıcı harekette birleşimi. Nabzı saniyeler içinde zirveye çıkaran, tüm vücudu çalıştıran en ikonik WOD hareketlerinden biridir.',
    steps: [
      {
        phase: '1. Front Rack & Squat',
        instruction:
          'Barı veya dumbbell’ları omuzlarda front rack pozisyonuna al. Dirsekler önde yüksekken paralel altına kadar kontrollü çömel.',
      },
      {
        phase: '2. Patlayıcı Kalça İtişi',
        instruction:
          'Çömelmeden agresif bir bacak ve kalça itişiyle yüksel. Momentumun barı omuzlardan hafifletmesini bekle.',
      },
      {
        phase: '3. Baş Üstü Kilitleme',
        instruction:
          'Kalça tam açıldığı anda kollarla barı baş üstünde kulak hizasına kilitle. İnerken barı doğrudan omuzlara alıp kesintisiz yeni squata geç.',
      },
    ],
    cues: [
      'Önce kalça tam açılsın, sonra kollar itsin',
      'Tepede nefes al, inerken barla birlikte squata ak',
      'Dirsekler squat boyunca önde kalsın',
    ],
    commonFaults: [
      {
        fault: 'Kalça açılmadan kollarla erken itmeye çalışmak',
        fix: 'Bacak gücünü kullan; omuzların erken yanmaması için dip çıkışını hızlandır.',
      },
      {
        fault: 'Baş üstünde barın önde kalması',
        fix: 'Kilitleme anında başı kolların arasından hafifçe ileri pencereden çıkar.',
      },
    ],
    media: {
      animationKey: 'thruster',
      animationPhases: ['Ön Squat İnişi', 'Kalça Patlaması', 'Baş Üstü Kilit'],
      videoUrl: './videos/thruster.mp4',
    },
    levelGuide: {
      beginner: {
        variationName: 'Hafif Dumbbell Thruster',
        suggestedWeightKg: { male: 10, female: 6 },
        repRange: '8–12 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 75,
        notes: 'Çift dumbbell ile omuz ve bilek konforunu koruyarak ritmi öğren.',
      },
      intermediate: {
        variationName: 'Barbell Thruster (Ölçekli)',
        suggestedWeightKg: { male: 30, female: 20 },
        repRange: '10–15 tekrar',
        recommendedSets: '3–5 tur',
        recommendedRestSec: 60,
        notes: 'Nefes ritmini kur: tepede kısa nefes, inişte kontrollü akış.',
      },
      experienced: {
        variationName: 'Standart Rx Barbell Thruster (43/30 kg)',
        suggestedWeightKg: { male: 43, female: 30 },
        repRange: '12–21 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Klasik Benchmark (Fran) standardı. Büyük setleri akıllıca böl.',
      },
      expert: {
        variationName: 'Ağır Barbell Thruster (52–60 / 38–43 kg)',
        suggestedWeightKg: { male: 55, female: 38 },
        repRange: '15–21 kesintisiz (Unbroken)',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek nabızda kesintisiz bar döngüsü (barbell cycling).',
      },
    },
    substitutions: [
      {
        reason: 'Omuz hassasiyeti',
        alternativeMovementId: 'front-squat',
        note: 'Baş üstü itişi çıkarıp sadece Front Squat veya Goblet Squat uygula.',
      },
      {
        reason: 'Ekipman yok',
        alternativeMovementId: 'air-squat',
        note: 'Sıçramalı Squat (Jump Squat) ile benzer bacak + nabız uyaranı yakala.',
      },
    ],
  },
  {
    id: 'clean-and-jerk',
    name: 'Clean & Jerk',
    turkishSubtitle: 'Olimpik Silkme (Omuzlama + Baş Üstü)',
    modality: 'weightlifting',
    difficultyBase: 'experienced',
    equipment: ['barbell'],
    primaryMuscles: ['Gluteus', 'Quadriceps', 'Omuz', 'Trapez'],
    secondaryMuscles: ['Hamstring', 'Core', 'Triceps'],
    sensitivitySafe: [],
    summary:
      'Barı yerden patlayıcı bir çekişle omuzlara alıp (Clean), bacak itişiyle baş üstünde kilitleme (Jerk). Güç, hız ve koordinasyonun zirvesidir.',
    steps: [
      {
        phase: '1. İlk Çekiş & Patlama',
        instruction:
          'Deadlift pozisyonunda başla. Bar diz hizasını geçince kalçayı hızla açıp omuzları silk (triple extension).',
      },
      {
        phase: '2. Yakalama (Clean Catch)',
        instruction:
          'Dirsekleri hızla barın altından öne çevirerek barı omuz rafında (front rack) yarı squat (Power) veya tam squat ile yakala.',
      },
      {
        phase: '3. Dip & Jerk',
        instruction:
          'Dizleri 10–15 cm dikey bük (dip), patlayıcı biçimde yukarı it ve kolları kilitleyerek barın altına hızla otur (Push Jerk / Split Jerk), ardından tam ayağa kalk.',
      },
    ],
    cues: [
      'Kollar erken bükülmesin — önce bacak ve kalça',
      'Dirsekler şimşek gibi öne dönsün',
      'Jerk’te dikey dip, kalça geriye kaçmasın',
    ],
    commonFaults: [
      {
        fault: 'Barı vücuttan uzağa savurarak çekmek',
        fix: 'Bar kalçaya yakın temas etsin; dirsekleri yukarı-dışa çekerek yolu dikey tut.',
      },
      {
        fault: 'Jerk sırasında göğsün öne düşmesi',
        fix: 'Dip hareketini kısa, yavaş ve dikey yap; ağırlık topuk-orta ayakta kalsın.',
      },
    ],
    media: {
      animationKey: 'clean_jerk',
      animationPhases: ['Yerden Çekiş', 'Omuz Yakalama', 'Baş Üstü Jerk'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Dumbbell Hang Clean & Push Press',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '6–8 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Diz üstünden (hang) başlayarak kalça açılımı ve itiş zamanlamasını öğren.',
      },
      intermediate: {
        variationName: 'Power Clean & Push Jerk',
        suggestedWeightKg: { male: 45, female: 30 },
        repRange: '3–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 90,
        notes: 'Barı her tekrarda kontrollü indirip pozisyonu sıfırla.',
      },
      experienced: {
        variationName: 'Rx Clean & Jerk (61/43 kg Grace standardı)',
        suggestedWeightKg: { male: 61, female: 43 },
        repRange: '3–5 (Kuvvet) / 30 (Grace)',
        recommendedSets: 'EMOM veya For Time',
        recommendedRestSec: 90,
        notes: 'Hızlı tekli tekrarlar (fast singles) ile tekniği koruyarak hız kazan.',
      },
      expert: {
        variationName: 'Squat Clean & Split Jerk (%80–90 1RM)',
        suggestedWeightKg: { male: 85, female: 60 },
        repRange: '1–2 tekrar',
        recommendedSets: '6 set',
        recommendedRestSec: 150,
        notes: 'Tam squat yakalama ve keskin ayak yerleşimiyle ağır tekli/ikililer.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell yok',
        alternativeMovementId: 'dumbbell-snatch',
        note: 'Dumbbell Clean & Jerk veya Dumbbell Snatch ile patlayıcı tüm vücut çalış.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'power-snatch',
    name: 'Power Snatch',
    turkishSubtitle: 'Geniş Tutuş Olimpik Koparma',
    modality: 'weightlifting',
    difficultyBase: 'experienced',
    equipment: ['barbell'],
    primaryMuscles: ['Kalça', 'Hamstring', 'Omuz Stabilizatörleri', 'Üst Sırt'],
    secondaryMuscles: ['Quadriceps', 'Core'],
    sensitivitySafe: [],
    summary:
      'Barı yerden tek kesintisiz patlayıcı hareketle baş üstünde kilitleme. Atletik güç, hız ve mobiliteyi en üst düzeyde birleştirir.',
    steps: [
      {
        phase: '1. Geniş Tutuş Kurulumu',
        instruction:
          'Bar dik dururken kalça kıvrımına gelecek genişlikte Hook Grip tutuş al. Sırt düz, omuzlar barın hafifçe önünde olsun.',
      },
      {
        phase: '2. Patlayıcı Üçlü Uzama',
        instruction:
          'Bacaklarla yeri it, bar kalça kıvrımına ulaştığında kalça, diz ve bilekleri patlayıcı şekilde aç.',
      },
      {
        phase: '3. Baş Üstü Yakalama',
        instruction:
          'Bar yükselişinin zirvesindeyken kendini aktif biçimde barın altına çek, yarı squat pozisyonunda kollar tam kilitli yakala ve ayağa kalk.',
      },
    ],
    cues: [
      'Geniş tutuş + Hook Grip',
      'Bar kalçadan dikey fırlar, öne sekmez',
      'Yakalamada kollar taş gibi kilitli, omuzlar aktif',
    ],
    commonFaults: [
      {
        fault: 'Barı kalçayla öne vurmak (looping)',
        fix: 'Kalçayı öne itmek yerine yukarı uzan; dirsekleri tavana doğru çek.',
      },
    ],
    media: {
      animationKey: 'snatch',
      animationPhases: ['Geniş Kurulum', 'Kalça Patlaması', 'Baş Üstü Kilit'],
      videoUrl: './videos/snatch.mp4',
    },
    levelGuide: {
      beginner: {
        variationName: 'PVC / Boş Bar Hang Power Snatch',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '5–6 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Ağırlık eklemeden önce omuz mobilitesi ve bar yolunu mükemmel hale getir.',
      },
      intermediate: {
        variationName: 'Hang Power Snatch / Hafif Power Snatch',
        suggestedWeightKg: { male: 35, female: 25 },
        repRange: '3–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 90,
        notes: 'Yakalama pozisyonunda 1 sn sabit kalarak dengeyi kontrol et.',
      },
      experienced: {
        variationName: 'Rx Power Snatch (43–52 / 30–35 kg)',
        suggestedWeightKg: { male: 45, female: 32 },
        repRange: '3–5 (EMOM/WOD)',
        recommendedSets: '5–6 set',
        recommendedRestSec: 90,
        notes: 'Metcon içinde kontrollü dokun-kalk veya seri tekliler.',
      },
      expert: {
        variationName: 'Squat Snatch / Ağır Power Snatch (%80–88 1RM)',
        suggestedWeightKg: { male: 65, female: 45 },
        repRange: '1–2 tekrar',
        recommendedSets: '6 set',
        recommendedRestSec: 150,
        notes: 'Yüksek hız ve derin baş üstü stabilite.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell veya omuz mobilitesi yetersiz',
        alternativeMovementId: 'dumbbell-snatch',
        note: 'Tek kol Dumbbell Snatch çok daha kolay öğrenilir ve omuz için rahattır.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'push-press',
    name: 'Push Press',
    turkishSubtitle: 'Kalça Destekli Baş Üstü İtiş',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['barbell', 'dumbbell'],
    primaryMuscles: ['Omuz (Deltoid)', 'Triceps'],
    secondaryMuscles: ['Quadriceps', 'Gluteus', 'Core'],
    sensitivitySafe: ['back_friendly'],
    summary:
      'Kısa bir diz bükme ve patlayıcı bacak itişiyle barı omuzdan baş üstüne taşıyan, üst vücut itiş gücünü artıran temel hareket.',
    steps: [
      {
        phase: '1. Rack Pozisyonu',
        instruction:
          'Bar omuzların önünde, dirsekler hafif önde, karın ve kalça sıkı. Ayaklar kalça genişliğinde.',
      },
      {
        phase: '2. Dikey Dip & Drive',
        instruction:
          'Gövdeyi dik tutarak dizleri 10 cm bük ve anında kalçayla patlayıcı şekilde yukarı it.',
      },
      {
        phase: '3. Kilit (Lockout)',
        instruction:
          'Bacak ivmesini kollarınla devam ettirip barı baş üstünde tam kilitle, dizler tekrar bükülmeden sabit kal.',
      },
    ],
    cues: ['Sırt duvara yaslıymış gibi dik in', 'Önce bacak patlar, sonra kol iter', 'Kaburgaları içeri çek, beli çukurlaştırma'],
    commonFaults: [
      {
        fault: 'İtiş sırasında belin aşırı geriye bükülmesi',
        fix: 'Kalçayı ve karın kaslarını kilitle, ağırlığı hafiflet.',
      },
    ],
    media: {
      animationKey: 'push_press',
      animationPhases: ['Omuz Kurulum', 'Kısa Dip', 'Baş Üstü İtiş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Dumbbell Push Press',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '8–10 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 90,
        notes: 'Nötr tutuşlu dumbbell ile omuz sağlığını koru.',
      },
      intermediate: {
        variationName: 'Barbell Push Press',
        suggestedWeightKg: { male: 40, female: 25 },
        repRange: '5–8 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Her tekrarda barı omuzlara yumuşakça indirip ritim kur.',
      },
      experienced: {
        variationName: 'Rx Barbell Push Press (%75–82 1RM)',
        suggestedWeightKg: { male: 60, female: 40 },
        repRange: '5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 120,
        notes: 'Hızlı dip-drive geçişiyle ağır yükleri kilitle.',
      },
      expert: {
        variationName: 'Heavy Push Press (%85+ 1RM)',
        suggestedWeightKg: { male: 80, female: 52 },
        repRange: '2–3 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 150,
        notes: 'Sıfır ikinci diz bükmesiyle (re-dip yok) saf itiş gücü.',
      },
    },
    substitutions: [
      {
        reason: 'Ekipman yok',
        alternativeMovementId: 'push-up',
        note: 'Pike Push-Up veya standart Push-Up ile itiş kaslarını çalıştır.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'kettlebell-swing',
    name: 'Kettlebell Swing',
    turkishSubtitle: 'Kettlebell Kalça Savurma',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['kettlebell'],
    primaryMuscles: ['Gluteus (Kalça)', 'Hamstring', 'Core'],
    secondaryMuscles: ['Omuz', 'Üst Sırt', 'Ön Kol'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      'Kollarla değil tamamen patlayıcı kalça açılımıyla güç üretilen, arka zinciri ve kondisyonu aynı anda ateşleyen dinamik hareket.',
    steps: [
      {
        phase: '1. Hike (Geri Çekiş)',
        instruction:
          'Kettlebell’i ayakların bir adım önüne koy. Sırt düzken kalçayı geri it ve ağırlığı bacak arasına yüksekten çek.',
      },
      {
        phase: '2. Kalça Patlaması (Snap)',
        instruction:
          'Kalçayı ve karnı sertçe sıkarak dimdik ayağa kalk. Kollar sadece bir ip görevi görür; ağırlık göz hizasına (Russian) veya baş üstüne (American) yükselir.',
      },
      {
        phase: '3. Kontrollü Düşüş',
        instruction:
          'Ağırlık düşerken ön kollar kalçaya yaklaşana kadar bekle, son anda kalçayı geriye menteşeleyerek yeni tekrara geç.',
      },
    ],
    cues: [
      'Bu bir squat değil, kalça menteşesidir (hinge)',
      'Kollar gevşek, kalça patlayıcı',
      'İnişte son ana kadar dik bekle, erken eğilme',
    ],
    commonFaults: [
      {
        fault: 'Kettlebell’i omuz ve kollarla kaldırmaya çalışmak',
        fix: 'Göz hizasında (Russian Swing) dur ve sadece kalça itişiyle ağırlığı havalandır.',
      },
    ],
    media: {
      animationKey: 'kb_swing',
      animationPhases: ['Kalça Menteşesi', 'Patlayıcı Açılış', 'Üst Nokta'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Russian Kettlebell Swing (Göz Hizası)',
        suggestedWeightKg: { male: 12, female: 8 },
        repRange: '12–15 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 60,
        notes: 'Bel kontrolü ve kalça zamanlamasına odaklan.',
      },
      intermediate: {
        variationName: 'Russian KB Swing (Orta Ağırlık)',
        suggestedWeightKg: { male: 16, female: 12 },
        repRange: '15–21 tekrar',
        recommendedSets: '3–5 tur',
        recommendedRestSec: 60,
        notes: 'Nefesi her kalça patlamasında kısa ve keskin ver.',
      },
      experienced: {
        variationName: 'American KB Swing (Baş Üstü — 24/16 kg Rx)',
        suggestedWeightKg: { male: 24, female: 16 },
        repRange: '21 tekrar (Helen standardı)',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Baş üstünde bel çukurlaşmadan karın kilidiyle bitir.',
      },
      expert: {
        variationName: 'Ağır American / Russian KB Swing (32/24 kg)',
        suggestedWeightKg: { male: 32, female: 24 },
        repRange: '20–30 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek kavrama ve arka zincir dayanıklılığı.',
      },
    },
    substitutions: [
      {
        reason: 'Kettlebell yok',
        alternativeMovementId: 'dumbbell-snatch',
        note: 'Tek dumbbell ile Dumbbell Swing veya Dumbbell Snatch uygula.',
      },
    ],
  },
  {
    id: 'wall-ball',
    name: 'Wall Ball Shot',
    turkishSubtitle: 'Sağlık Topu Squat + Hedef Atışı',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['wall_ball'],
    primaryMuscles: ['Quadriceps', 'Gluteus', 'Omuz'],
    secondaryMuscles: ['Core', 'Triceps', 'Kardiyo'],
    sensitivitySafe: ['back_friendly'],
    summary:
      'Tam derinlikte squat ile sağlık topunu duvardaki 3.05m / 2.75m hedefe fırlatma ve yakalama döngüsü. Nefes kontrolü ve bacak dayanıklılığı sınavıdır.',
    steps: [
      {
        phase: '1. Mesafe & Squat',
        instruction:
          'Duvardan yaklaşık bir kol boyu uzakta dur. Topu göğüs hizasında avuç yanlarıyla tut ve paralel altına tam çömel.',
      },
      {
        phase: '2. Hedefe Fırlatma',
        instruction:
          'Bacak ve kalçayla patlayıcı kalk, son anda kollarla topu hedef çizgisine (Erkek 3.05 m / Kadın 2.75 m) fırlat.',
      },
      {
        phase: '3. Yakala & Ak',
        instruction:
          'Topu gözlerinle takip et, göğüs hizasında yumuşakça yakalarken doğrudan bir sonraki squata in.',
      },
    ],
    cues: ['Duvardan bir kol boyu mesafe', 'Atış sonrası kolları kısa süre gevşet', 'Topu yakalarken direkt squata ak'],
    commonFaults: [
      {
        fault: 'Duvara çok yakın durup gövdeyi geriye atmak',
        fix: 'Yarım adım geri çık, top dikey parabolle yükselsin.',
      },
    ],
    media: {
      animationKey: 'wall_ball',
      animationPhases: ['Top Göğüste Squat', 'Yukarı Atış', 'Yakalama'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Hafif Wall Ball (Düşük Hedef)',
        suggestedWeightKg: { male: 6, female: 4 },
        repRange: '10–15 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Derin squat ve akıcı yakalama ritmini oturt.',
      },
      intermediate: {
        variationName: 'Orta Ağırlık Wall Ball',
        suggestedWeightKg: { male: 7, female: 5 },
        repRange: '15–20 tekrar',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: '10’arlık kontrollü setlerle nefesini düzenle.',
      },
      experienced: {
        variationName: 'Standart Rx Wall Ball (9/6 kg — 20/14 lb)',
        suggestedWeightKg: { male: 9, female: 6 },
        repRange: '20–30 tekrar',
        recommendedSets: 'Metcon / Karen (150)',
        recommendedRestSec: 45,
        notes: 'Standart hedef yüksekliklerinde tam squat menzili.',
      },
      expert: {
        variationName: 'Ağır Wall Ball (12–14 / 9 kg)',
        suggestedWeightKg: { male: 12, female: 9 },
        repRange: '25–40 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek hacimde ritim kaybetmeden bacak ve omuz dayanıklılığı.',
      },
    },
    substitutions: [
      {
        reason: 'Wall Ball veya uygun duvar yok',
        alternativeMovementId: 'thruster',
        note: 'Hafif Dumbbell Thruster ile aynı bacak + omuz + nabız etkisini yakala.',
      },
    ],
  },
  {
    id: 'dumbbell-snatch',
    name: 'Dumbbell Snatch',
    turkishSubtitle: 'Tek Kol Dumbbell Koparma (Değişmeli)',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['dumbbell'],
    primaryMuscles: ['Kalça', 'Hamstring', 'Omuz', 'Üst Sırt'],
    secondaryMuscles: ['Core', 'Quadriceps'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      'Tek kolla yerden baş üstüne patlayıcı çekiş. Evde veya box’ta tek bir dumbbell ile yüksek nabızlı güç ve koordinasyon sağlar.',
    steps: [
      {
        phase: '1. Yerden Kurulum',
        instruction:
          'Dumbbell’ı iki ayağın tam ortasına yerleştir. Sırt düz, göğüs karşıya bakar, serbest el vücuttan uzak dengede.',
      },
      {
        phase: '2. Dikey Çekiş (Zip-Up)',
        instruction:
          'Bacak ve kalçayla patla, dirseği vücuda yakın dikey yukarı çek (ceket fermuarı çeker gibi).',
      },
      {
        phase: '3. Baş Üstü Kilit & El Değişimi',
        instruction:
          'Dumbbell’ı baş üstünde tam kilitle. İnerken omuz hizasında veya yerde el değiştirip diğer kola geç.',
      },
    ],
    cues: ['Fermuar çeker gibi vücuda yakın çek', 'Boş el bacağa yaslanmasın', 'Kalçadan güç al, koldan değil'],
    commonFaults: [
      {
        fault: 'Dumbbell’ı önden geniş bir yay çizerek savurmak',
        fix: 'Dirseğini yukarı ve gövdeye yakın tutarak dikey yolu koru.',
      },
    ],
    media: {
      animationKey: 'db_snatch',
      animationPhases: ['Yerden Tutuş', 'Dikey Çekiş', 'Tek Kol Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Hafif Hang / Floor DB Snatch',
        suggestedWeightKg: { male: 12.5, female: 7.5 },
        repRange: '10–12 (toplam)',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Yerde güvenle el değiştirerek sırt düzlüğünü koru.',
      },
      intermediate: {
        variationName: 'Alternating DB Snatch',
        suggestedWeightKg: { male: 17.5, female: 12.5 },
        repRange: '12–16 (toplam)',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: 'Akıcı tempo ve güçlü kalça açılımı.',
      },
      experienced: {
        variationName: 'Rx Alternating DB Snatch (22.5/15 kg)',
        suggestedWeightKg: { male: 22.5, female: 15 },
        repRange: '16–24 (toplam)',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'İnişte yüz/omuz hizasında akıcı el değişimiyle zaman kazan.',
      },
      expert: {
        variationName: 'Ağır DB Snatch (30/22.5 kg)',
        suggestedWeightKg: { male: 30, female: 22.5 },
        repRange: '20–30 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Tek taraflı kor stabilitesi ve yüksek güç çıkışı.',
      },
    },
    substitutions: [
      {
        reason: 'Omuz hassasiyeti',
        alternativeMovementId: 'kettlebell-swing',
        note: 'Göz hizası Russian Kettlebell/Dumbbell Swing ile baş üstü baskıyı kaldır.',
      },
    ],
  },
  {
    id: 'air-squat',
    name: 'Air Squat',
    turkishSubtitle: 'Vücut Ağırlığı Temel Çömelme',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Quadriceps', 'Gluteus'],
    secondaryMuscles: ['Hamstring', 'Core'],
    sensitivitySafe: ['shoulder_friendly', 'back_friendly'],
    summary:
      'Tüm alt vücut mekaniğinin alfabesi. Ekipmansız her yerde uygulanabilir; yüksek tekrarlarda bacakları ve nefesi ciddi şekilde zorlar.',
    steps: [
      {
        phase: '1. Duruş',
        instruction: 'Ayaklar omuz genişliğinde, parmak uçları hafif dışa dönük, ağırlık tüm tabanda dengeli.',
      },
      {
        phase: '2. Tam Derinlik',
        instruction:
          'Kolları denge için öne uzatırken kalçayı geri ve aşağı indir. Kalça kıvrımı diz hizasının altına insin.',
      },
      {
        phase: '3. Tam Açılım',
        instruction: 'Topuklardan güç alarak yüksel ve tepede kalçayı tamamen kilitle.',
      },
    ],
    cues: ['Kalça diz altına insin', 'Tepede kalça tam açılsın (kısa kesme)', 'Dizler dışa, göğüs yukarı'],
    commonFaults: [
      {
        fault: 'Hızlı yaparken tepede tam doğrulmamak (eksik kilit)',
        fix: 'Her tekrarda kalçayı tam açıp nefes ritmi oluştur.',
      },
    ],
    media: {
      animationKey: 'air_squat',
      animationPhases: ['Dik Duruş', 'Paralel Altı', 'Tam Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Kutu/Sandalye Hedefli Air Squat',
        repRange: '10–15 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Derinlik standardını güvenli bir kutuya hafifçe dokunarak öğren.',
      },
      intermediate: {
        variationName: 'Standart Air Squat',
        repRange: '15–20 tekrar',
        recommendedSets: '4–5 tur',
        recommendedRestSec: 45,
        notes: 'Sabit ritimde tam menzil koru.',
      },
      experienced: {
        variationName: 'Yüksek Ritim Air Squat',
        repRange: '20–30 tekrar',
        recommendedSets: 'Cindy / Murph akışı',
        recommendedRestSec: 30,
        notes: 'Yüksek nabızda form bozulmadan hızlı döngü.',
      },
      expert: {
        variationName: 'Jump Squat veya Pistol Squat (Tek Bacak)',
        repRange: '15–20 Pistol / 30+ Squat',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 20,
        notes: 'Tek bacak denge ve patlayıcılık zorluğu eklenir.',
      },
    },
    substitutions: [
      {
        reason: 'Diz hassasiyeti',
        alternativeMovementId: 'deadlift',
        note: 'Daha az diz bükülmesi içeren kutu üstü yarım squat veya kalça menteşesi tercih et.',
      },
    ],
  },
  {
    id: 'push-up',
    name: 'Push-Up',
    turkishSubtitle: 'Göğüs Yere Temaslı Fonksiyonel Şınav',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Göğüs (Pectoralis)', 'Triceps', 'Ön Omuz'],
    secondaryMuscles: ['Core', 'Serratus Anterior'],
    sensitivitySafe: ['knee_friendly', 'back_friendly'],
    summary:
      'Üst vücut itiş ve kor stabilitesinin temel testi. Gövde tek bir plank hattı halinde göğüs yere dokunup kollar tam kilitlenene kadar itilir.',
    steps: [
      {
        phase: '1. Plank Kurulumu',
        instruction:
          'Eller omuzların hemen altında, parmaklar açık. Kalça ve karın sıkı, baştan topuğa tek düz çizgi.',
      },
      {
        phase: '2. Kontrollü İniş',
        instruction:
          'Dirsekleri gövdeye 45° açıyla geriye yönlendirerek göğsü ve kalçayı aynı anda yere indir (göğüs yere temas eder).',
      },
      {
        phase: '3. Tam İtiş',
        instruction: 'Bel sarkmadan gövdeyi tek parça yukarı itip dirsekleri tam kilitle.',
      },
    ],
    cues: ['Dirsekler 90° dışa açılmasın, 45° geriye', 'Göğüs ve kalça aynı anda kalksın', 'Karın ve kalça taş gibi sıkı'],
    commonFaults: [
      {
        fault: 'İtişte belin çukurlaşması (yılanlama)',
        fix: 'Ellerini yükseltilmiş bir kutuya (Incline Push-Up) koyarak düz gövde hattını koru.',
      },
    ],
    media: {
      animationKey: 'push_up',
      animationPhases: ['Plank Hattı', 'Göğüs Teması', 'Tam Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Eğimli (Incline) veya Diz Üstü Push-Up',
        repRange: '6–10 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Kutu/bank üstünde düz plank hattını koruyarak kuvvet kazan.',
      },
      intermediate: {
        variationName: 'Standart Push-Up',
        repRange: '10–15 tekrar',
        recommendedSets: '4–5 tur',
        recommendedRestSec: 45,
        notes: 'Yorulmadan önce küçük setlere böl (örn. 5+5).',
      },
      experienced: {
        variationName: 'Hand-Release / Standart Yüksek Hacim Push-Up',
        repRange: '15–20 tekrar',
        recommendedSets: 'Cindy / Murph',
        recommendedRestSec: 30,
        notes: 'Her tekrarda net göğüs teması ve tam dirsek kilidi.',
      },
      expert: {
        variationName: 'Deficit Push-Up / Ring Push-Up / Yelekli Push-Up',
        repRange: '20+ tekrar',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 20,
        notes: 'Halkada stabilite veya 9/6 kg ağırlık yeleği ile ileri zorluk.',
      },
    },
    substitutions: [
      {
        reason: 'Bilek veya omuz hassasiyeti',
        note: 'Bilekler düz kalacak şekilde parallette/dumbbell tutacakları kullan veya sırt üstü yerde hafif Dumbbell Floor Press (dirsekler gövdeden ~45° açık, üst kollar yere değince yukarı it) uygula.',
      },
    ],
  },
  {
    id: 'pull-up',
    name: 'Pull-Up',
    turkishSubtitle: 'Barfiks (Strict / Kipping / Butterfly)',
    modality: 'gymnastics',
    difficultyBase: 'intermediate',
    equipment: ['pullup_bar'],
    primaryMuscles: ['Latissimus Dorsi (Sırt)', 'Biceps', 'Üst Sırt'],
    secondaryMuscles: ['Core', 'Ön Kol (Kavrama)'],
    sensitivitySafe: ['knee_friendly', 'back_friendly'],
    summary:
      'Üst vücut çekiş gücünün ve jimnastik kontrolünün simgesi. Çene bar seviyesinin üzerine çıkar, inişte kollar tam açılır.',
    steps: [
      {
        phase: '1. Aktif Asılma',
        instruction:
          'Barı omuz genişliğinin biraz dışından üstten kavra. Omuzları kulaklardan uzaklaştırıp kürek kemiklerini aşağı çek (active hang).',
      },
      {
        phase: '2. Çekiş',
        instruction:
          'Dirsekleri aşağı ve geriye çekerek göğsü bara yaklaştır; çene barın net olarak üzerine geçsin.',
      },
      {
        phase: '3. Kontrollü İniş',
        instruction: 'Omuz gerginliğini kaybetmeden dirsekler tam düzleşene kadar kontrollü in.',
      },
    ],
    cues: [
      'Önce kürek kemiklerini aşağı çek',
      'Dirsekleri ceplerine doğru bastır',
      'Kipping öncesi en az 3–5 Strict Pull-Up temelini kur',
    ],
    commonFaults: [
      {
        fault: 'İnişte kolları tam açmadan yarım tekrar yapmak',
        fix: 'Her tekrarda tam uzanış (full extension) yap; gerekirse direnç bandıyla ölçekle.',
      },
    ],
    media: {
      animationKey: 'pull_up',
      animationPhases: ['Aktif Asılma', 'Çekiş', 'Çene Bar Üstü'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Ring Row (Yatay Çekiş) veya Direnç Bantlı Pull-Up',
        repRange: '6–10 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 75,
        notes: 'Sırt ve kavrama kuvvetini sakatlık riski olmadan inşa et.',
      },
      intermediate: {
        variationName: 'Jumping Pull-Up / Strict Pull-Up',
        repRange: '5–8 tekrar',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: 'Yavaş 3 sn negatif inişlerle strict gücünü hızla artır.',
      },
      experienced: {
        variationName: 'Kipping Pull-Up (Standart Rx)',
        repRange: '10–21 tekrar',
        recommendedSets: 'Fran / Cindy / Helen',
        recommendedRestSec: 45,
        notes: 'Hollow-arch kalça ritmiyle omuzu koruyarak seri çekiş.',
      },
      expert: {
        variationName: 'Chest-to-Bar (C2B) / Butterfly / Bar Muscle-Up',
        repRange: '12–21 C2B veya 5–10 MU',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Göğüs bara temaslı veya bar üstü geçişli elit jimnastik.',
      },
    },
    substitutions: [
      {
        reason: 'Barfiks barı yok',
        alternativeMovementId: 'kettlebell-swing',
        note: 'Dumbbell / Kettlebell Bent-Over Row ile sırt çekişini uygula.',
      },
    ],
  },
  {
    id: 'burpee',
    name: 'Burpee',
    turkishSubtitle: 'Tam Vücut Şınav & Sıçrama',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Tüm Vücut', 'Kardiyovasküler Sistem', 'Göğüs', 'Quadriceps'],
    secondaryMuscles: ['Core', 'Omuz', 'Baldır'],
    sensitivitySafe: [],
    summary:
      'Hiçbir ekipman gerektirmeden tüm vücudu ve kalp-akciğer motorunu sınayan klasik kondisyon hareketi. Göğüs yere dokunur, tepede tam açılıp el çırpılır.',
    steps: [
      {
        phase: '1. Yere İniş',
        instruction:
          'Elleri ayakların yanına koy, ayakları geriye sıçratarak (veya adım atarak) göğsü ve uylukları yere indir.',
      },
      {
        phase: '2. Kalkış',
        instruction:
          'Göğsü yerden itip ayakları ellere doğru genişçe çek (step-up veya jump-up).',
      },
      {
        phase: '3. Sıçrama & Alkış',
        instruction: 'Kalçayı tam açarak küçük bir dikey sıçrama yap ve elleri baş üstünde birleştir.',
      },
    ],
    cues: [
      'Nefesini kilitleme, her tekrarda ritmik nefes al',
      'Ayakları ellere geniş çekersen bel ve bacak daha az yorulur',
      'Sürdürülebilir sabit tempo seç',
    ],
    commonFaults: [
      {
        fault: 'Çok hızlı başlayıp 2. dakikada tükenmek',
        fix: 'Adımlı kalkış (step-up) tekniğiyle nabzı kontrol altında tut.',
      },
    ],
    media: {
      animationKey: 'burpee',
      animationPhases: ['Göğüs Yerde', 'Toplanma', 'Sıçrama & Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Adımlı Burpee (Step-Back & Step-Up) veya Yükseltilmiş Burpee',
        repRange: '6–10 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Sıçramasız, eklem dostu ve kontrollü nefesle ilerle.',
      },
      intermediate: {
        variationName: 'Standart Burpee',
        repRange: '10–15 tekrar',
        recommendedSets: '4–5 tur',
        recommendedRestSec: 45,
        notes: 'Akıcı ritim, her tekrarda net göğüs teması.',
      },
      experienced: {
        variationName: 'Bar-Facing Burpee / Hızlı Standart Burpee',
        repRange: '12–20 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 30,
        notes: 'İki ayak paralel atlayışlarla yüksek tempo.',
      },
      expert: {
        variationName: 'Burpee Box Jump Over / Burpee Pull-Up',
        repRange: '15–20 tekrar',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 20,
        notes: 'Çift patlayıcılık içeren yarışma standardı varyasyonlar.',
      },
    },
    substitutions: [
      {
        reason: 'Diz veya bel hassasiyeti',
        alternativeMovementId: 'rowing',
        note: 'Şınavsız yükseltilmiş kutu burpee (Up-Down) veya düşük etkili kürek/bisiklet yap.',
      },
    ],
  },
  {
    id: 'box-jump',
    name: 'Box Jump',
    turkishSubtitle: 'Plyo Kutu Sıçraması',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['box'],
    primaryMuscles: ['Quadriceps', 'Gluteus', 'Baldır'],
    secondaryMuscles: ['Core', 'Hamstring'],
    sensitivitySafe: ['shoulder_friendly'],
    summary:
      'Alt vücut patlayıcı gücü ve sinir-kas çevikliği geliştiren pliometrik sıçrama. Kutu üzerinde kalçanın tam açılması standarttır.',
    steps: [
      {
        phase: '1. Hazırlık & Kol Savurma',
        instruction: 'Kutunun yarım adım önünde dur. Kalçayı hafif geri alıp kolları geriye savur.',
      },
      {
        phase: '2. Yumuşak İniş',
        instruction:
          'İki ayakla aynı anda sıçra, kolları öne-yukarı savur ve kutunun ortasına tüm ayak tabanıyla sessizce in.',
      },
      {
        phase: '3. Tam Açılım & Adımla İniş',
        instruction:
          'Kutu üzerinde kalça ve dizleri tam düzleştir. Aşil tendonunu korumak için birer adım atarak yere in.',
      },
    ],
    cues: ['Kutu üstüne kedi gibi sessiz in', 'Tepede tam ayağa kalk', 'Güvenlik için adım atarak in (step-down)'],
    commonFaults: [
      {
        fault: 'Kutu üstünde çömelik kalıp tam doğrulmadan aşağı atlamak',
        fix: 'Üstte 0.5 saniye tam dik durup kalçayı kilitle, sonra adımla in.',
      },
    ],
    media: {
      animationKey: 'box_jump',
      animationPhases: ['Yüklenme', 'Sıçrama & İniş', 'Üstte Tam Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Box Step-Up (Kutuya Adım Çıkma — 40–50 cm)',
        repRange: '10–12 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Eklem ve kaval güvenliği için önce kontrollü adım çıkışıyla başla.',
      },
      intermediate: {
        variationName: 'Box Jump (50 cm / 40 cm — Step Down)',
        repRange: '10–15 tekrar',
        recommendedSets: '4 tur',
        recommendedRestSec: 45,
        notes: 'Her inişte adımla inerek tempoyu koru.',
      },
      experienced: {
        variationName: 'Standart Rx Box Jump (60 cm / 50 cm — 24"/20")',
        repRange: '15–20 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 30,
        notes: 'Standart yarışma kutu yükseklikleri.',
      },
      expert: {
        variationName: 'Yüksek Box Jump (75/60 cm) veya Box Jump Over',
        repRange: '15–24 tekrar',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 20,
        notes: 'Kesintisiz geçiş ve yüksek patlayıcı kapasite.',
      },
    },
    substitutions: [
      {
        reason: 'Kutu yok veya diz hassasiyeti',
        alternativeMovementId: 'walking-lunge',
        note: 'Kontrollü Lunge veya Step-Up uygula.',
      },
    ],
  },
  {
    id: 'toes-to-bar',
    name: 'Toes-to-Bar',
    turkishSubtitle: 'Asılı Durumda Ayak Ucu Bara',
    modality: 'gymnastics',
    difficultyBase: 'experienced',
    equipment: ['pullup_bar'],
    primaryMuscles: ['Karın (Rectus Abdominis)', 'Kalça Fleksörleri', 'Latissimus Dorsi'],
    secondaryMuscles: ['Ön Kol (Kavrama)', 'Omuz'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      'Barfiks barına asılıyken ritmik kipping salınımı ve karın sıkışmasıyla her iki ayak ucunun aynı anda bara dokundurulması.',
    steps: [
      {
        phase: '1. Kip Salınımı',
        instruction: 'Barda omuz genişliğinde asıl; göğsü öne itip (arch) geriye toplayarak (hollow) salınım oluştur.',
      },
      {
        phase: '2. Barı Aşağı Bastır & Kaldır',
        instruction:
          'Lat kaslarıyla barı aşağı doğru bastırırken dizleri hızla yukarı çek ve ayak uçlarını bara dokundur.',
      },
      {
        phase: '3. Geri Çekiş',
        instruction: 'Ayakları hızlıca geriye salarak bir sonraki tekrara ritmik bağlan.',
      },
    ],
    cues: ['Sadece karınla değil, lat’larla barı bastır', 'Küçük seri setlerle kavramayı koru', 'Ayaklar her tekrarda dikey hattın arkasına geçsin'],
    commonFaults: [
      {
        fault: 'Kontrolsüz ileri-geri sallanmak',
        fix: 'Önce Hanging Knee Raise (dizleri göğse çekme) ile salınımı durdurmayı öğren.',
      },
    ],
    media: {
      animationKey: 'toes_to_bar',
      animationPhases: ['Asılma & Salınım', 'Ayaklar Bara', 'Ritmik İniş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'AbMat Sit-Up veya Lying Leg Raise',
        repRange: '10–15 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Yerde kor kuvveti ve bel kontrolünü geliştir.',
      },
      intermediate: {
        variationName: 'Hanging Knee Raise (Asılı Diz Çekme)',
        repRange: '8–12 tekrar',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: 'Dizleri kalça hizasının üstüne çekerek kavrama ve kor gücünü artır.',
      },
      experienced: {
        variationName: 'Kipping Toes-to-Bar (Standart Rx)',
        repRange: '10–15 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: '5–8’lik kesintisiz ritmik setlerle ilerle.',
      },
      expert: {
        variationName: 'Strict Toes-to-Bar / Yüksek Hacim Unbroken T2B',
        repRange: '15–20 tekrar',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Salınımsız strict veya 15+ kesintisiz kipping setleri.',
      },
    },
    substitutions: [
      {
        reason: 'Barfiks barı yok veya omuz hassasiyeti',
        alternativeMovementId: 'sit-up',
        note: 'V-Up veya AbMat Sit-Up ile yüksek etkili karın çalışması yap.',
      },
    ],
  },
  {
    id: 'hspu',
    name: 'Handstand Push-Up',
    turkishSubtitle: 'Duvarda Amutta Şınav (HSPU)',
    modality: 'gymnastics',
    difficultyBase: 'expert',
    equipment: ['bodyweight'],
    primaryMuscles: ['Omuz (Deltoid)', 'Triceps', 'Trapez'],
    secondaryMuscles: ['Core', 'Üst Göğüs'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      'Duvarda ters duruşta yapılan ileri seviye dikey itiş. Omuz kuvveti, denge ve vücut kontrolünün en yüksek göstergelerinden biridir.',
    steps: [
      {
        phase: '1. Amut Kurulumu',
        instruction:
          'Eller duvardan 20–30 cm uzakta, omuz genişliğinin hafif dışında. Topuklar duvara yaslı, karın ve kalça sıkı.',
      },
      {
        phase: '2. Üçgen İniş (Tripod)',
        instruction:
          'Başını ellerin önündeki hayali üçgenin tepe noktasına doğru mat üzerine kontrollü indir.',
      },
      {
        phase: '3. Dikey İtiş',
        instruction:
          'Strict olarak kollarla veya kipping’de dizleri göğse çekip kalçayı patlatarak kolları tam kilitle.',
      },
    ],
    cues: ['Eller ve baş üçgen oluşturmalı (aynı çizgide değil)', 'Baş altına mutlaka koruyucu mat koy', 'Kipping öncesi strict omuz kuvveti kur'],
    commonFaults: [
      {
        fault: 'Başın ellerle aynı hizaya inmesi ve dirseklerin yana açılması',
        fix: 'Başını ellerin 10–15 cm önüne indirerek güçlü itiş açısı yakala.',
      },
    ],
    media: {
      animationKey: 'hspu',
      animationPhases: ['Duvarda Amut', 'Kontrollü İniş', 'Dikey Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Pike Push-Up (Yerde V Pozisyonu) veya Dumbbell Strict Press',
        repRange: '6–10 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 75,
        notes: 'Boyun baskısı olmadan dikey itiş gücü inşa et.',
      },
      intermediate: {
        variationName: 'Box Pike Push-Up (Ayaklar Kutuda)',
        repRange: '6–10 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 75,
        notes: 'Gövdeyi dikeye yaklaştırarak amut pozisyonuna hazırlan.',
      },
      experienced: {
        variationName: 'Kipping HSPU (Mat Üzerinde Rx)',
        repRange: '8–12 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 60,
        notes: 'Akıcı bacak itişi ve kontrollü inişle seri tekrarlar.',
      },
      expert: {
        variationName: 'Strict HSPU veya Deficit HSPU (Plaka Üstü)',
        repRange: '8–15 tekrar',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 45,
        notes: 'Ekstra hareket menziliyle maksimum dikey itiş kuvveti.',
      },
    },
    substitutions: [
      {
        reason: 'Boyun/omuz hassasiyeti veya ters duruş konforsuz',
        alternativeMovementId: 'push-press',
        note: 'Ayakta Dumbbell veya Barbell Push Press ile güvenli dikey itiş yap.',
      },
    ],
  },
  {
    id: 'sit-up',
    name: 'AbMat Sit-Up',
    turkishSubtitle: 'Bel Destekli Fonksiyonel Mekik',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Karın (Rectus Abdominis)', 'Oblikler'],
    secondaryMuscles: ['Kalça Fleksörleri'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly', 'back_friendly'],
    summary:
      'Ayak tabanları kelebek pozisyonunda birleşik, sırt doğal kavisini destekleyen yastıkla yapılan tam menzilli karın hareketi.',
    steps: [
      {
        phase: '1. Başlangıç (Yerde)',
        instruction:
          'Ayak tabanlarını birleştir, dizleri yanlara aç. Sırtüstü uzanıp elleri başın arkasında yere dokundur.',
      },
      {
        phase: '2. Kalkış',
        instruction: 'Kolları hafifçe öne savurarak karın kaslarıyla doğrul.',
      },
      {
        phase: '3. Bitiş Teması',
        instruction: 'Omuzlar kalça hizasını geçecek şekilde elleri ayak uçlarının önüne dokundur.',
      },
    ],
    cues: ['Baş arkasında ve ayak önünde net temas', 'Kalkarken nefes ver', 'Boynunu değil göğsünü yukarı taşı'],
    commonFaults: [
      {
        fault: 'Kalkarken omuzları kalça hizasına getirmeden geri yatmak',
        fix: 'Ellerini ayak parmak uçlarının önüne mutlaka dokundur.',
      },
    ],
    media: {
      animationKey: 'sit_up',
      animationPhases: ['Baş Arkası Temas', 'Karın Sıkışması', 'Ayak Ucu Temas'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Standart Kelebek Sit-Up',
        repRange: '15–20 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 45,
        notes: 'Bel altına ince katlanmış havlu veya AbMat koy.',
      },
      intermediate: {
        variationName: 'AbMat Sit-Up',
        repRange: '20–30 tekrar',
        recommendedSets: '4–5 tur',
        recommendedRestSec: 30,
        notes: 'Annie gibi hızlı kondisyon WOD’larında sabit tempo tut.',
      },
      experienced: {
        variationName: 'Yüksek Hacim AbMat Sit-Up (50-40-30-20-10)',
        repRange: '30–50 tekrar',
        recommendedSets: 'Annie Rx',
        recommendedRestSec: 20,
        notes: 'Kesintisiz nefes-hareket senkronizasyonu.',
      },
      expert: {
        variationName: 'GHD Sit-Up veya V-Up',
        repRange: '20–30 tekrar',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 20,
        notes: 'GHD’ye kademeli hacimle geçilmelidir.',
      },
    },
    substitutions: [
      {
        reason: 'Daha yüksek zorluk',
        alternativeMovementId: 'toes-to-bar',
        note: 'Asılı Toes-to-Bar ile çekiş ve kor gücünü birleştir.',
      },
    ],
  },
  {
    id: 'double-under',
    name: 'Double-Under',
    turkishSubtitle: 'Çift Çevirmeli İp Atlama',
    modality: 'monostructural',
    difficultyBase: 'intermediate',
    equipment: ['jump_rope'],
    primaryMuscles: ['Baldır (Gastrocnemius)', 'Kardiyovasküler Sistem'],
    secondaryMuscles: ['Ön Kol', 'Omuz', 'Core'],
    sensitivitySafe: ['back_friendly'],
    summary:
      'Tek sıçramada ipin ayak altından iki kez geçmesi. Koordinasyon, bilek hızı ve aerobik ritmi olağanüstü geliştirir.',
    steps: [
      {
        phase: '1. Duruş & İp Boyu',
        instruction:
          'Dirsekler gövdeye yakın, eller kalçanın hafif önünde. İpin ortasına bastığında saplar koltuk altına ulaşmalı.',
      },
      {
        phase: '2. Dikey Sıçrama',
        instruction: 'Dizleri bükmeden (pogo jump) normalden biraz daha yüksek ve dikey sıçra.',
      },
      {
        phase: '3. Hızlı Bilek Çevirme',
        instruction: 'Omuzları gevşek bırakıp sadece bileklerle keskin "tık-tık" çift çevirme yap.',
      },
    ],
    cues: ['Eller önde ve gövdeye yakın kalsın', 'Dizleri geriye kırma — düz sıçra', 'Bilekler hızlı, omuzlar rahat'],
    commonFaults: [
      {
        fault: 'Yoruldukça kolların yanlara açılması ve ipin kısalması',
        fix: 'Dirseklerini kaburgalarına yakın tutmaya bilinçli dikkat et.',
      },
    ],
    media: {
      animationKey: 'jump_rope',
      animationPhases: ['Bilek Hazırlığı', 'Dikey Sıçrama', 'Çift Geçiş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Single-Under (Tek Çevirme — 2× Tekrar)',
        repRange: '40–60 tekli',
        recommendedSets: '3–5 tur',
        recommendedRestSec: 45,
        notes: 'Ritmik tekli atlayış ve penguin tap (havada kalçaya çift dokunma) drilleri yap.',
      },
      intermediate: {
        variationName: 'Karışık Single + Double-Under (3 Tek + 1 Çift)',
        repRange: '20–30 Double-Under',
        recommendedSets: '4 tur',
        recommendedRestSec: 45,
        notes: 'Çift geçiş ritmini tekli aralarına serpiştirerek oturt.',
      },
      experienced: {
        variationName: 'Standart Rx Double-Under',
        repRange: '30–50 tekrar',
        recommendedSets: 'Annie / Metcon',
        recommendedRestSec: 30,
        notes: 'Yüksek nabızda takılmadan uzun seriler.',
      },
      expert: {
        variationName: 'Unbroken 75–100 Double-Under veya Crossover',
        repRange: '75–100 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 20,
        notes: 'Hızlı tel ip ile yüksek kadans.',
      },
    },
    substitutions: [
      {
        reason: 'Atlama ipi yok / Tavan alçak',
        alternativeMovementId: 'running',
        note: 'Jumping Jack veya hızlı 200m koşu ile benzer kardiyo ritmi yakala.',
      },
    ],
  },
  {
    id: 'rowing',
    name: 'Rowing (Concept2)',
    turkishSubtitle: 'Ergometre Kürek Çekme',
    modality: 'monostructural',
    difficultyBase: 'beginner',
    equipment: ['rower'],
    primaryMuscles: ['Quadriceps', 'Sırt', 'Kardiyovasküler Sistem'],
    secondaryMuscles: ['Gluteus', 'Hamstring', 'Biceps', 'Core'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly'],
    summary:
      'Eklemlere sıfır darbe bindiren, kasların %80’inden fazlasını çalıştıran tüm vücut kondisyon motoru. Gücün %60’ı bacaklardan gelir.',
    steps: [
      {
        phase: '1. Catch (Öne Uzanma)',
        instruction: 'Kaval kemikleri dikey, kollar düz, sırt hafif öne eğik (saat 1 yönü).',
      },
      {
        phase: '2. Drive (Bacak → Kalça → Kol)',
        instruction:
          'Önce sadece bacaklarla pedalı sertçe it, ardından sırtı hafif geriye aç (saat 11) ve son olarak sapı göğüs altına çek.',
      },
      {
        phase: '3. Recovery (Kol → Kalça → Bacak)',
        instruction:
          'Tam tersi sırayla: önce kolları uzat, gövdeyi öne eğ, sonra dizleri bükerek yavaşça başa dön (1:2 çekiş/dönüş ritmi).',
      },
    ],
    cues: ['Sıralama: Bacak–Gövde–Kol / Dönüş: Kol–Gövde–Bacak', 'Damper ayarı 4–6 arası idealdir (10 değil)', 'Zincir düz çizgide gitsin'],
    commonFaults: [
      {
        fault: 'Dizleri çok erken büküp sapı dizlerin üstünden zıplatmak',
        fix: 'Önce eller dizleri geçsin, sonra dizler bükülsün.',
      },
    ],
    media: {
      animationKey: 'rowing',
      animationPhases: ['Catch (Bacak Yüklü)', 'Bacak + Sırt Çekişi', 'Kontrollü Dönüş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Teknik Odaklı Kürek (20–24 SPM)',
        repRange: '250–400 m veya 10–12 cal',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Dakika başı çekiş hızını düşük tutup bacak itişini hisset.',
      },
      intermediate: {
        variationName: 'Orta Tempo Kürek (24–28 SPM)',
        repRange: '400–500 m veya 12–15 cal',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: '500m split süreni sabit tutmaya çalış.',
      },
      experienced: {
        variationName: 'Rx Yarış Temposu Kürek (26–30 SPM)',
        repRange: '500 m veya 15–20 cal',
        recommendedSets: 'Metcon / Interval',
        recommendedRestSec: 45,
        notes: 'Her çekişte yüksek watt, dönüşte kontrollü nefes.',
      },
      expert: {
        variationName: 'Sprint / Yüksek Kalori Kürek (30+ SPM)',
        repRange: '500–1000 m veya 20–30 cal',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Anaerobik eşikte maksimum güç üretimi.',
      },
    },
    substitutions: [
      {
        reason: 'Kürek makinesi yok',
        alternativeMovementId: 'running',
        note: '500m Kürek ≈ 400m Koşu veya 60 sn yüksek tempolu ip atlama / Burpee.',
      },
    ],
  },
  {
    id: 'running',
    name: 'Running',
    turkishSubtitle: 'Fonksiyonel Mesafe & Sprint Koşusu',
    modality: 'monostructural',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Kardiyovasküler Sistem', 'Baldır', 'Hamstring', 'Gluteus'],
    secondaryMuscles: ['Quadriceps', 'Core'],
    sensitivitySafe: ['shoulder_friendly'],
    summary:
      'Aerobik tabanın ve zihinsel dayanıklılığın temeli. WOD içindeki 200m–800m–1600m koşular nabzı yönetme ve aktif toparlanma becerisini sınar.',
    steps: [
      {
        phase: '1. Postür',
        instruction: 'Gövde hafifçe ayak bileğinden öne eğik, bakış 15–20 m ileride, omuzlar düşük ve rahat.',
      },
      {
        phase: '2. Orta Ayak Teması',
        instruction: 'Ayağını vücudun çok önüne değil tam ağırlık merkezinin altına yumuşakça bas.',
      },
      {
        phase: '3. Kadans & Nefes',
        instruction: 'Kısa ve seri adımlarla (170–180 adım/dk hedefi) düzenli burun-ağız nefesi kur.',
      },
    ],
    cues: ['Omuzları kulaklardan indir, eller yumuşak', 'Kısa seri adımlar, ağır topuk vuruşu yok', 'İlk 100m’de aşırı hızlı çıkma'],
    commonFaults: [
      {
        fault: 'Büyük adımlarla topuğa sert vurarak fren etkisi yaratmak',
        fix: 'Adım boyunu kısaltıp adım sıklığını (kadans) hafifçe artır.',
      },
    ],
    media: {
      animationKey: 'running',
      animationPhases: ['Öne Denge', 'İtiş Fazı', 'Ritmik Süzülme'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Tempolu Yürüyüş / Hafif Jogging',
        repRange: '200–300 m',
        recommendedSets: '3 tur',
        recommendedRestSec: 60,
        notes: 'Konuşabilecek nefes kontrolüyle eklemleri alıştır.',
      },
      intermediate: {
        variationName: 'Orta Tempo 400m Koşu',
        repRange: '400 m',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Her turda birbirine yakın split süreleri tuttur.',
      },
      experienced: {
        variationName: 'Rx 400m–1600m WOD Koşusu',
        repRange: '400 m (Helen) / 1600 m (Murph)',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Koşudan içeri girer girmez ilk harekete beklemeden başla.',
      },
      expert: {
        variationName: 'Yüksek Tempo / Yelekli Koşu (9/6 kg)',
        repRange: '400 m sprint / 1600 m yelekli',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek anaerobik tempo ve yorgun bacakla koşu verimliliği.',
      },
    },
    substitutions: [
      {
        reason: 'Kapalı alan / Yağmur / Diz hassasiyeti',
        alternativeMovementId: 'rowing',
        note: '400m Koşu yerine 500m Kürek veya 90 sn ip atlama/hızlı adım yap.',
      },
    ],
  },
  {
    id: 'walking-lunge',
    name: 'Walking Lunge',
    turkishSubtitle: 'Yürüyen Tek Bacak Hamle',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight', 'dumbbell', 'kettlebell'],
    primaryMuscles: ['Quadriceps', 'Gluteus', 'Hamstring'],
    secondaryMuscles: ['Core', 'Kalça Stabilizatörleri'],
    sensitivitySafe: ['shoulder_friendly', 'back_friendly'],
    summary:
      'Sağ ve sol bacak arasındaki kuvvet dengesizliklerini gideren, denge ve kalça stabilitesini artıran tek bacaklı fonksiyonel hareket.',
    steps: [
      {
        phase: '1. Adım Atış',
        instruction: 'Gövde dikken öne kontrollü bir adım at; ayaklar tek çizgide değil ray gibi omuz genişliğinde kalsın.',
      },
      {
        phase: '2. Arka Diz Teması',
        instruction: 'Arka dizi yere yumuşakça dokundur, ön kaval kemiği dikeye yakın kalsın.',
      },
      {
        phase: '3. Ön Topuktan İtiş',
        instruction: 'Ön ayağın tamamıyla yeri iterek dikey yüksel ve diğer bacakla sonraki adıma geç.',
      },
    ],
    cues: ['İp üstünde değil, tren rayında yürü', 'Arka diz yere sert vurmasın', 'Gövde öne yıkılmasın'],
    commonFaults: [
      {
        fault: 'Ayakları aynı düz çizgiye basıp dengeyi kaybetmek',
        fix: 'Adım atarken kalça genişliğini koru.',
      },
    ],
    media: {
      animationKey: 'lunge',
      animationPhases: ['Öne Adım', 'Arka Diz Teması', 'Ön Bacak İtişi'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Vücut Ağırlığı Geriye Adım (Reverse Lunge)',
        repRange: '12–16 adım (toplam)',
        recommendedSets: '3 tur',
        recommendedRestSec: 60,
        notes: 'Geriye adım diz önü basıncını azaltır ve dengeyi kolaylaştırır.',
      },
      intermediate: {
        variationName: 'Vücut Ağırlığı Walking Lunge',
        repRange: '16–24 adım',
        recommendedSets: '4 tur',
        recommendedRestSec: 45,
        notes: 'Kesintisiz, dik gövdeli adımlar.',
      },
      experienced: {
        variationName: 'Dumbbell Walking Lunge (2×22.5 / 2×15 kg)',
        suggestedWeightKg: { male: 22.5, female: 15 },
        repRange: '20–30 adım',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Dumbbell’lar yanda veya omuz (front rack) pozisyonunda.',
      },
      expert: {
        variationName: 'Overhead Barbell / Dumbbell Walking Lunge',
        suggestedWeightKg: { male: 43, female: 30 },
        repRange: '20–30 adım',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Baş üstünde kollar kilitliyken maksimum kor ve omuz stabilitesi.',
      },
    },
    substitutions: [
      {
        reason: 'Dar alan',
        alternativeMovementId: 'air-squat',
        note: 'Yerinde Reverse Lunge veya Air Squat uygula.',
      },
    ],
  },
];

export const MOVEMENTS: Movement[] = [...BASE_MOVEMENTS, ...EXTRA_MOVEMENTS];

export const MOVEMENT_MAP: Record<string, Movement> = Object.fromEntries(
  MOVEMENTS.map((m) => [m.id, m])
);
