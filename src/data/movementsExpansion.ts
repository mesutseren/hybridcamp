import type { Movement } from '../types/training';

export const EXTRA_MOVEMENTS: Movement[] = [
  {
    id: 'overhead-squat',
    name: 'Overhead Squat',
    turkishSubtitle: 'Baş Üstü Squat',
    modality: 'weightlifting',
    difficultyBase: 'experienced',
    equipment: ['barbell'],
    primaryMuscles: ['Quadriceps', 'Gluteus (Kalça)', 'Core', 'Omuz Stabilizatörleri'],
    secondaryMuscles: ['Üst Sırt', 'Triceps', 'Hamstring'],
    sensitivitySafe: [],
    summary:
      'Barı geniş koparma (snatch) tutuşuyla baş üstünde kilitli tutarken tam derinliğe inilen, mobilite, kor stabilitesi ve dengeyi acımasızca test eden olimpik temel hareket.',
    steps: [
      {
        phase: '1. Geniş Tutuş & Aktif Omuz',
        instruction:
          'Barı geniş snatch tutuşuyla baş üstüne al. Dirsekleri tam kilitle, koltuk altlarını öne çevirerek (barı kırmaya çalışır gibi) omuzları aktif şekilde yukarı it.',
      },
      {
        phase: '2. Dikey Hat Boyunca İniş',
        instruction:
          'Bar tam orta ayak hizasında sabit kalırken kalçayı geri ve aşağı indir. Göğüs kafesini dik, kaburgaları kapalı tutarak kalça kıvrımını diz altına indir.',
      },
      {
        phase: '3. Kilitli Yükseliş',
        instruction:
          'Dip noktadan tüm ayak tabanıyla dikey yüksel; bar yükseliş boyunca öne veya geriye salınmadan kulak hizasında kalsın.',
      },
    ],
    cues: [
      'Barı tavana doğru aktif it, kollar taş gibi kilitli',
      'Koltuk altlarını ileri göster (dış rotasyon torku)',
      'Bar tüm hareket boyunca orta ayak çizgisinin üstünde kalmalı',
    ],
    commonFaults: [
      {
        fault: 'İnişte barın öne düşmesi ve gövdenin kapanması',
        fix: 'Torasik sırt, omuz ve ayak bileği mobilitesi çalış; ağırlığı azaltıp PVC/boş bar ile dip noktada 3 sn bekle.',
      },
      {
        fault: 'Dirseklerin bükülmesi veya omuzların pasif çökmesi',
        fix: 'Her tekrar öncesi barı yukarı bastırarak kürek kemiklerini yukarı rotasyonda kilitle.',
      },
    ],
    media: {
      animationKey: 'overhead_squat',
      animationPhases: ['Aktif Baş Üstü', 'Paralel Altı İniş', 'Dikey Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'PVC Boru veya Boş Bar Overhead Squat',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '6–8 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 90,
        notes: 'Ağırlık eklemeden önce omuz açıklığı ve dik gövde derinliğini kusursuzlaştır.',
      },
      intermediate: {
        variationName: 'Hafif-Orta Barbell Overhead Squat',
        suggestedWeightKg: { male: 40, female: 25 },
        repRange: '5 tekrar',
        recommendedSets: '4–5 set',
        recommendedRestSec: 120,
        notes: '3 saniyelik kontrollü inişle baş üstü denge hattını pekiştir.',
      },
      experienced: {
        variationName: 'Standart Rx Overhead Squat (43/30 kg WOD · %75–82 1RM)',
        suggestedWeightKg: { male: 60, female: 40 },
        repRange: '3–5 (Kuvvet) / 10–15 (Metcon)',
        recommendedSets: '5 set',
        recommendedRestSec: 150,
        notes: 'Squat Snatch yakalama pozisyonunun doğrudan temelidir.',
      },
      expert: {
        variationName: 'Ağır Overhead Squat / Pause OHS (%85–90 1RM)',
        suggestedWeightKg: { male: 85, female: 55 },
        repRange: '1–3 tekrar',
        recommendedSets: '5–6 set',
        recommendedRestSec: 180,
        notes: 'Dip noktada 2 sn beklemeli ağır setlerle elit baş üstü stabilitesi.',
      },
    },
    substitutions: [
      {
        reason: 'Omuz veya torasik mobilite kısıtlı',
        alternativeMovementId: 'front-squat',
        note: 'Front Squat ile benzer dik gövde ve bacak kuvveti kazan, ardından mobiliteye devam et.',
      },
      {
        reason: 'Barbell yok',
        alternativeMovementId: 'goblet-squat',
        note: 'Tek kol Dumbbell Overhead Squat veya ağır Goblet Squat uygula.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'hang-power-clean',
    name: 'Hang Power Clean',
    turkishSubtitle: 'Diz Üstü Omuzlama',
    modality: 'weightlifting',
    difficultyBase: 'intermediate',
    equipment: ['barbell'],
    primaryMuscles: ['Gluteus (Kalça)', 'Hamstring', 'Quadriceps', 'Trapez'],
    secondaryMuscles: ['Üst Sırt', 'Ön Kol (Kavrama)', 'Core'],
    sensitivitySafe: [],
    summary:
      'Barı diz üstü asılı (hang) pozisyondan patlayıcı kalça açılımıyla omuzlara alıp yarı squatta yakalama hareketi. Bar hızını, üçlü uzamayı ve dirsek dönüşünü öğretir.',
    steps: [
      {
        phase: '1. Hang Pozisyonu',
        instruction:
          'Barı omuz genişliğinin hafif dışından Hook Grip ile kavra. Dizleri hafif bük, kalçayı geriye iterek barı uyluk boyunca dizlerin hemen üzerine indir; omuzlar barın biraz önünde olsun.',
      },
      {
        phase: '2. Patlayıcı Kalça Sürüşü',
        instruction:
          'Kolları düz tutarak bacaklarla yeri it, bar üst uyluğa temas ettiğinde kalçayı sertçe aç ve omuzları kulaklara doğru silk (triple extension).',
      },
      {
        phase: '3. Hızlı Dirsek Dönüşü & Yakalama',
        instruction:
          'Ayakları hafifçe squat genişliğine kaydırırken dirsekleri şimşek gibi öne çevirip barı ön omuz rafında (front rack) çeyrek squatta yakala ve tam ayağa kalk.',
      },
    ],
    cues: [
      'Kollar halat gibidir — kalça tam açılmadan dirsek bükme',
      'Bar üst uyluğu süpürerek dikey fırlasın',
      'Yakalamada dirsekleri hızlıca öne ve yukarı çevir',
    ],
    commonFaults: [
      {
        fault: 'Barı erken kollarla çekmek (arm pull)',
        fix: 'Patlama anına kadar kolları tamamen gergin ve düz tut; gücü kalçadan üret.',
      },
      {
        fault: 'Barı omuz yerine avuç içlerinde ve düşük dirseklerle yakalamak',
        fix: 'Ön rack esnekliği çalış ve hafif kiloyla hızlı dirsek çevirme (turnover) drilleri yap.',
      },
    ],
    media: {
      animationKey: 'hang_clean',
      animationPhases: ['Diz Üstü Hang', 'Kalça Patlaması', 'Omuz Yakalama'],
      videoUrl: './videos/hang_squat_clean.mp4',
    },
    levelGuide: {
      beginner: {
        variationName: 'Boş Bar veya Hafif Hang Power Clean',
        suggestedWeightKg: { male: 30, female: 20 },
        repRange: '5–6 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Yerden çekiş karmaşası olmadan kalça patlaması ve hızlı yakalamayı öğren.',
      },
      intermediate: {
        variationName: 'Barbell Hang Power Clean',
        suggestedWeightKg: { male: 50, female: 35 },
        repRange: '4–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 120,
        notes: 'Dokun-kalk setlerde barı kalçadan kontrollü indirerek belini koru.',
      },
      experienced: {
        variationName: 'Rx Hang Power Clean (61–70 / 43–47.5 kg)',
        suggestedWeightKg: { male: 70, female: 47.5 },
        repRange: '3–5 (Kuvvet) / 9–12 (Metcon)',
        recommendedSets: '5–6 set',
        recommendedRestSec: 120,
        notes: 'DT ve benzeri barbell cycling WOD’larında verimli tekrar döngüsü.',
      },
      expert: {
        variationName: 'Ağır Hang Power Clean / Complex (%82–90 1RM)',
        suggestedWeightKg: { male: 95, female: 65 },
        repRange: '1–3 tekrar',
        recommendedSets: '6 set',
        recommendedRestSec: 150,
        notes: 'Yüksek güç çıkışı ve keskin ayak yerleşimiyle ağır ikili/üçlü setler.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell yok',
        alternativeMovementId: 'dumbbell-snatch',
        note: 'Çift Dumbbell Hang Power Clean veya tek kol Dumbbell Snatch uygula.',
      },
      {
        reason: 'Bilek / Front rack hassasiyeti',
        alternativeMovementId: 'kettlebell-swing',
        note: 'Ağır Russian Kettlebell Swing ile benzer kalça patlayıcılığı uyaranı al.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'push-jerk',
    name: 'Push Jerk',
    turkishSubtitle: 'Altına Girişli İtiş',
    modality: 'weightlifting',
    difficultyBase: 'intermediate',
    equipment: ['barbell'],
    primaryMuscles: ['Omuz (Deltoid)', 'Triceps', 'Quadriceps'],
    secondaryMuscles: ['Gluteus', 'Core', 'Üst Sırt'],
    sensitivitySafe: ['back_friendly'],
    summary:
      'Barı patlayıcı bacak itişiyle yukarı fırlatıp kollar kilitlenirken ikinci kez diz bükerek barın altına girilen, Push Press’ten daha ağır yükleri baş üstüne taşıyan olimpik itiş tekniği.',
    steps: [
      {
        phase: '1. Dikey Dip (Yüklenme)',
        instruction:
          'Bar ön omuzlarda, dirsekler hafif önde. Gövdeyi duvara yaslıymış gibi dik tutarak dizleri 10–15 cm kontrollü bük, ağırlık topuk-orta ayakta kalsın.',
      },
      {
        phase: '2. Patlayıcı İtiş & Altına Giriş (Re-Dip)',
        instruction:
          'Kalça ve bacaklarla barı dikey fırlat. Bar yükselişte ağırlıksızlaştığı anda ayaklarını hafif dışa açıp çeyrek squata inerek kollarını barın altında tam kilitle.',
      },
      {
        phase: '3. Sabitleme & Ayağa Kalkış',
        instruction:
          'Baş üstü kilidi çeyrek squatta bir an sabitledikten sonra bacaklarını düzleştirip tam dik duruşa gel; ardından barı omuzlara yumuşakça indir.',
      },
    ],
    cues: [
      'Önce zıpla, sonra kendini barın altına it',
      'İnişte (catch) dirsekler esnemeden kilitli yakala',
      'Yakaladıktan sonra hemen bırakma — önce tam ayağa kalk',
    ],
    commonFaults: [
      {
        fault: 'İkinci diz bükmesi (re-dip) sırasında kolları yarım bükülü yakalayıp sonradan itmek (press-out)',
        fix: 'Hafif ağırlıkla "zıpla ve kilitli in" zamanlamasını çalış; barı itmekten çok gövdeni aşağı çek.',
      },
      {
        fault: 'Dip fazında göğsün öne yatması ve barın öne fırlaması',
        fix: 'Dip mesafesini kısa ve yavaş tut, karın duvarını sıkıp topuk basıncını koru.',
      },
    ],
    media: {
      animationKey: 'push_jerk',
      animationPhases: ['Dikey Dip', 'Altına Giriş (Catch)', 'Tam Ayağa Kalkış'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Boş Bar veya Hafif Push Jerk Tekniği',
        suggestedWeightKg: { male: 25, female: 15 },
        repRange: '5–6 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Dip-drive-catch ritmini ve kilitli dirsek yakalamasını risksiz yükle oturt.',
      },
      intermediate: {
        variationName: 'Barbell Push Jerk',
        suggestedWeightKg: { male: 50, female: 32.5 },
        repRange: '4–5 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 120,
        notes: 'Yakalama pozisyonunda 1 sn sabit bekleyip dengeyi doğrula.',
      },
      experienced: {
        variationName: 'Rx Barbell Push Jerk (%75–85 1RM)',
        suggestedWeightKg: { male: 70, female: 47.5 },
        repRange: '3–5 (Kuvvet) / 6–12 (WOD)',
        recommendedSets: '5 set',
        recommendedRestSec: 120,
        notes: 'WOD içi hızlı barbell cycling için omuz yorgunluğunu bacaklara aktarır.',
      },
      expert: {
        variationName: 'Ağır Push Jerk (%85–92 1RM)',
        suggestedWeightKg: { male: 95, female: 65 },
        repRange: '1–3 tekrar',
        recommendedSets: '6 set',
        recommendedRestSec: 150,
        notes: 'Sıfır press-out ile yüksek yükte hızlı ve derin altına giriş.',
      },
    },
    substitutions: [
      {
        reason: 'Teknik karmaşayı azaltmak isteniyor',
        alternativeMovementId: 'push-press',
        note: 'İkinci diz bükmesi olmadan standart Push Press ile dikey itiş kuvveti çalış.',
      },
      {
        reason: 'Barbell yok',
        alternativeMovementId: 'dumbbell-thruster',
        note: 'Çift Dumbbell Push Jerk veya Dumbbell Thruster uygula.',
      },
    ],
    trackOneRepMax: true,
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift (RDL)',
    turkishSubtitle: 'Romen Deadlift · Arka Zincir Uzaması',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['barbell', 'dumbbell'],
    primaryMuscles: ['Hamstring (Arka Bacak)', 'Gluteus (Kalça)'],
    secondaryMuscles: ['Erector Spinae (Bel)', 'Latissimus Dorsi', 'Ön Kol'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly'],
    summary:
      'Dizleri neredeyse sabit ve hafif kırık tutarak kalçayı geriye menteşeleme hareketi. Hamstring esnekliği, arka zincir kuvveti ve deadlift kilit gücü için vazgeçilmezdir.',
    steps: [
      {
        phase: '1. Üstten Başlangıç',
        instruction:
          'Barı veya dumbbell’ları dik duruşta uyluk önünde tut. Kürek kemiklerini geriye ve aşağı sabitle, dizlere çok hafif (10–15°) yumuşaklık ver.',
      },
      {
        phase: '2. Kontrollü Kalça Menteşesi',
        instruction:
          'Ağırlığı bacaklara yapışık tutarak kalçayı arkadaki bir duvara değdirmeye çalışır gibi geriye it. Sırt düzlüğünü bozmadan ağırlığı diz altı–orta kaval seviyesine indir.',
      },
      {
        phase: '3. Kalça Sürüşüyle Yükseliş',
        instruction:
          'Hamstringlerde güçlü gerimi hissettiğin noktada kalçayı öne sıkarak dik duruşa dön; tepede beli geriye bükmeden dur.',
      },
    ],
    cues: [
      'Ağırlığı aşağı eğilerek değil, kalçayı geriye iterek indir',
      'Bar ya da dumbbell’lar uyluk ve kavalı sıyırarak hareket etsin',
      'Hamstring gerimi bittiği yerde dur, belini yuvarlayarak daha aşağı zorlama',
    ],
    commonFaults: [
      {
        fault: 'Dizleri aşırı büküp hareketi squata çevirmek',
        fix: 'Kaval kemiklerini tüm tekrar boyunca yere dik tutmaya odaklan.',
      },
      {
        fault: 'Barın bacaklardan uzaklaşması ve bele aşırı yük binmesi',
        fix: 'Koltuk altlarını sıkıp lat kaslarıyla ağırlığı sürekli vücuda yakın çek.',
      },
    ],
    media: {
      animationKey: 'rdl',
      animationPhases: ['Üst Kurulum', 'Kalça Menteşesi', 'Kalça Kilidi'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Çift Dumbbell RDL',
        suggestedWeightKg: { male: 30, female: 20 },
        repRange: '10–12 tekrar',
        recommendedSets: '3 set',
        recommendedRestSec: 75,
        notes: '3 saniye yavaş iniş ile hip hinge mekaniğini ve arka bacak aktivasyonunu hisset.',
      },
      intermediate: {
        variationName: 'Barbell veya Ağır Dumbbell RDL',
        suggestedWeightKg: { male: 60, female: 40 },
        repRange: '8–10 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Her tekrarda sabit sırt açısı ve kontrollü eksantrik tempo.',
      },
      experienced: {
        variationName: 'Standart Barbell RDL (%65–75 Deadlift 1RM)',
        suggestedWeightKg: { male: 85, female: 55 },
        repRange: '6–8 tekrar',
        recommendedSets: '4–5 set',
        recommendedRestSec: 120,
        notes: 'Deadlift ve olimpik çekişlerin çekiş gücünü destekler.',
      },
      expert: {
        variationName: 'Ağır Tempo RDL / Deficit RDL',
        suggestedWeightKg: { male: 110, female: 75 },
        repRange: '5–6 tekrar',
        recommendedSets: '5 set',
        recommendedRestSec: 150,
        notes: '3-1-1-0 temposuyla maksimum arka zincir hipertrofisi ve dayanıklılığı.',
      },
    },
    substitutions: [
      {
        reason: 'Daha yüksek yük ve tam yerden reset',
        alternativeMovementId: 'deadlift',
        note: 'Klasik Deadlift ile yerden kontrollü tam tekrar uygula.',
      },
      {
        reason: 'Sadece tek kettlebell var',
        alternativeMovementId: 'kettlebell-swing',
        note: 'Kettlebell Swing veya tek bacak Kettlebell RDL ile arka zinciri çalıştır.',
      },
    ],
  },
  {
    id: 'sdhp',
    name: 'Sumo Deadlift High Pull (SDHP)',
    turkishSubtitle: 'Geniş Duruş Yüksek Çekiş',
    modality: 'weightlifting',
    difficultyBase: 'intermediate',
    equipment: ['barbell', 'kettlebell'],
    primaryMuscles: ['Gluteus (Kalça)', 'Hamstring', 'Trapez', 'Omuz'],
    secondaryMuscles: ['Quadriceps', 'Biceps', 'Core'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      'Geniş sumo duruşundan yerden kalkıp kalça patlamasının ivmesiyle ağırlığı köprücük kemiği hizasına kadar dikey çekme. Merkezden uçlara güç aktarımının klasik kondisyon testidir.',
    steps: [
      {
        phase: '1. Sumo Kurulum',
        instruction:
          'Ayakları omuz genişliğinin oldukça dışında, parmak uçları 30° dışa dönük konumlandır. Elleri dizlerin içinden dar (omuz genişliğinden dar) tutuşla bara veya kettlebell’e yerleştir.',
      },
      {
        phase: '2. Hızlı Kalça Açılımı',
        instruction:
          'Sırt düzken bacaklarla yeri itip kalçayı hızla tam aç; kollar bu aşamada tamamen düz kalır.',
      },
      {
        phase: '3. Yüksek Çekiş (High Pull)',
        instruction:
          'Kalça kilitlendiği anda dirsekleri dışarı ve yukarı doğru (her zaman bileklerin üzerinde) çekerek ağırlığı köprücük kemiği hizasına getir, ardından ters sırayla indir.',
      },
    ],
    cues: [
      'Önce bacak ve kalça tam açılsın, sonra kollar çeksin',
      'Dirsekler daima ellerin üzerinde ve dışa açık',
      'İnişte önce kollar düzleşsin, sonra kalça geriye gitsin',
    ],
    commonFaults: [
      {
        fault: 'İnişte kalçayı erken kırıp barı dizlere çarpmak',
        fix: 'Önce kolları tamamen uzatıp barı kalça önüne indir, ardından dizleri bükerek yere götür.',
      },
      {
        fault: 'Ağırlığı omuz/kollarla yerden çekmeye çalışmak',
        fix: 'Hafif yük seç ve kalça patlamasının ağırlığı neredeyse kendiliğinden yukarı taşıdığını hisset.',
      },
    ],
    media: {
      animationKey: 'sdhp',
      animationPhases: ['Sumo Kurulum', 'Kalça Patlaması', 'Yüksek Çekiş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Kettlebell Sumo Deadlift High Pull',
        suggestedWeightKg: { male: 16, female: 12 },
        repRange: '10–12 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Kettlebell ile omuz konforunu koruyarak bacak→kalça→kol sırasını oturt.',
      },
      intermediate: {
        variationName: 'Barbell SDHP (Fight Gone Bad Standardı)',
        suggestedWeightKg: { male: 35, female: 25 },
        repRange: '12–15 tekrar',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: 'Yüksek tekrarlı metconlarda nefes ve kalça ritmini koru.',
      },
      experienced: {
        variationName: 'Standart Rx Barbell SDHP (43/30 kg)',
        suggestedWeightKg: { male: 43, female: 30 },
        repRange: '15–21 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Keskin kalça açılımıyla üst vücut yorgunluğunu minimumda tut.',
      },
      expert: {
        variationName: 'Ağır Barbell SDHP (52/35 kg)',
        suggestedWeightKg: { male: 52, female: 35 },
        repRange: '15–21 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Hızlı bar döngüsü ve anaerobik güç dayanıklılığı.',
      },
    },
    substitutions: [
      {
        reason: 'Omuz sıkışması veya hassasiyeti',
        alternativeMovementId: 'kettlebell-swing',
        note: 'Göz hizası Russian Kettlebell Swing ile omuz sıkışması olmadan benzer etki al.',
      },
      {
        reason: 'Ekipman yok / Kondisyon odaklı alternatif',
        alternativeMovementId: 'rowing',
        note: 'Ergometre Kürek aynı bacak–kalça–kol sıralamasını sıfır darbeyle sunar.',
      },
    ],
  },
  {
    id: 'goblet-squat',
    name: 'Goblet Squat',
    turkishSubtitle: 'Önde Ağırlıklı Squat',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['kettlebell', 'dumbbell'],
    primaryMuscles: ['Quadriceps', 'Gluteus (Kalça)', 'Core'],
    secondaryMuscles: ['Üst Sırt', 'Biceps', 'Adduktorlar'],
    sensitivitySafe: ['back_friendly', 'shoulder_friendly'],
    summary:
      'Göğüs önünde tutulan tek bir kettlebell veya dumbbell ile yapılan, gövdeyi doğal olarak dik tutan ve derin squat mekaniğini en hızlı öğreten temel ağırlıklı squat.',
    steps: [
      {
        phase: '1. Göğüs Önü Tutuş',
        instruction:
          'Kettlebell’i kulaklarından (boynuzlarından) veya dumbbell’ı üst başından dikey olarak göğsüne yakın tut. Dirsekleri aşağı bakacak şekilde vücuda yaklaştır.',
      },
      {
        phase: '2. Dik & Derin Çömelme',
        instruction:
          'Ayaklar omuz genişliğinin hafif dışında. Göğsü dik tutarak kalçayı topukların arasına doğru indir; dip noktada dirsekler dizlerin iç kısmına temas edebilir.',
      },
      {
        phase: '3. Güçlü Kalkış',
        instruction:
          'Tüm ayak tabanıyla yeri iterek dikey yüksel, tepede kalçayı ve karın kaslarını sıkıp tam kilitle.',
      },
    ],
    cues: [
      'Ağırlığı göğsüne yapışık tut, öne sarkıtma',
      'Dirsekler aşağı baksın, dip noktada dizleri hafifçe dışa aç',
      'Belini nötr tut, topuklar yerden kalkmasın',
    ],
    commonFaults: [
      {
        fault: 'Ağırlığı göğüsten uzakta tutup omuzları öne yuvarlamak',
        fix: 'Dirsekleri kaburgalara yaklaştırıp sırtını sıkarak ağırlığı göğüs kafesine yasla.',
      },
    ],
    media: {
      animationKey: 'goblet_squat',
      animationPhases: ['Göğüste Tutuş', 'Derin Dik Squat', 'Tam Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Hafif Goblet Squat (KB veya DB)',
        suggestedWeightKg: { male: 12, female: 8 },
        repRange: '10–12 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 75,
        notes: 'Derin squat postürünü doğal karşı dengeyle güvenle öğren.',
      },
      intermediate: {
        variationName: 'Orta Ağırlık Goblet Squat',
        suggestedWeightKg: { male: 16, female: 12 },
        repRange: '12–15 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 60,
        notes: '2 sn kontrollü iniş, dip noktada anlık duruş ve patlayıcı kalkış.',
      },
      experienced: {
        variationName: 'Standart Rx Kettlebell Goblet Squat (24/16 kg)',
        suggestedWeightKg: { male: 24, female: 16 },
        repRange: '15–20 tekrar',
        recommendedSets: '4–5 tur / Metcon',
        recommendedRestSec: 45,
        notes: 'Evde veya box metconlarında bacak ve kor dayanıklılığı.',
      },
      expert: {
        variationName: 'Ağır Tempo Goblet Squat (32/24 kg)',
        suggestedWeightKg: { male: 32, female: 24 },
        repRange: '15–20 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek ön yüklemede üst sırt ve karın duvarı kilidi.',
      },
    },
    substitutions: [
      {
        reason: 'Ekipman yok',
        alternativeMovementId: 'air-squat',
        note: 'Tempolu (3 sn iniş) Air Squat ile tam derinlik ve bacak yanması yakala.',
      },
      {
        reason: 'Daha ağır alt vücut kuvveti',
        alternativeMovementId: 'front-squat',
        note: 'Barbell mevcutsa Front Squat ile yükü üst seviyeye taşı.',
      },
    ],
  },
  {
    id: 'dumbbell-thruster',
    name: 'Dumbbell Thruster',
    turkishSubtitle: 'Çift DB Thruster',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['dumbbell'],
    primaryMuscles: ['Quadriceps', 'Omuz (Deltoid)', 'Gluteus'],
    secondaryMuscles: ['Triceps', 'Core', 'Kardiyovasküler Sistem'],
    sensitivitySafe: [],
    summary:
      'İki elde tutulan dumbbell’larla yapılan tam squat + patlayıcı baş üstü itiş kombinasyonu. Barbell’e göre daha doğal bilek ve omuz açısı sunar, tek taraflı dengeyi geliştirir.',
    steps: [
      {
        phase: '1. Omuzda Kurulum & Squat',
        instruction:
          'İki dumbbell’ın arka başını omuzlarına yasla, dirsekler hafif önde ve avuçlar birbirine bakar (nötr tutuş). Kalça diz altına inene kadar dik çömel.',
      },
      {
        phase: '2. Kalça & Bacak Patlaması',
        instruction:
          'Dip noktadan agresifçe yüksel; kalça tam açılırken üretilen dikey ivmeyi doğrudan dumbbell’lara aktar.',
      },
      {
        phase: '3. Baş Üstü Kilit & Akış',
        instruction:
          'İki kolu kulak hizasında tam paralel kilitle. İnerken dumbbell’ları omuzlara yumuşakça alıp kesintisiz yeni squata bağlan.',
      },
    ],
    cues: [
      'Dumbbell’ın bir ucunu omuzuna yaslayarak ön kollarını dinlendir',
      'Bacaklar itmeden kollarla erken basmaya başlama',
      'Tepede dirsekler kilitli, pazılar kulaklara yakın',
    ],
    commonFaults: [
      {
        fault: 'İnişte dumbbell’ları omuzlardan öne sarkıtıp beli öne bükmek',
        fix: 'Dirsekleri her squat boyunca yüksek ve önde tutarak yükü gövde merkezinde taşı.',
      },
      {
        fault: 'Kolları yana doğru V şeklinde açarak dengesiz kilitlemek',
        fix: 'İki dumbbell’ı birbirine paralel ve doğrudan omuz ekseni üstünde kilitle.',
      },
    ],
    media: {
      animationKey: 'db_thruster',
      animationPhases: ['DB Ön Squat', 'Kalça Patlaması', 'Baş Üstü Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Hafif Çift Dumbbell Thruster (2×10 / 2×6 kg)',
        suggestedWeightKg: { male: 10, female: 6 },
        repRange: '8–12 tekrar',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 75,
        notes: 'Gösterilen ağırlık tek dumbbell içindir. Akıcı nefes-hareket ritmi kur.',
      },
      intermediate: {
        variationName: 'Orta Çift Dumbbell Thruster (2×15 / 2×10 kg)',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '10–15 tekrar',
        recommendedSets: '4 tur',
        recommendedRestSec: 60,
        notes: 'Tepede kısa nefes al, inerken ivmeyle squata geç.',
      },
      experienced: {
        variationName: 'Standart Rx Çift DB Thruster (2×22.5 / 2×15 kg)',
        suggestedWeightKg: { male: 22.5, female: 15 },
        repRange: '12–18 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Yarışma standardı çift dumbbell ağırlıklarıyla yüksek metabolik yoğunluk.',
      },
      expert: {
        variationName: 'Ağır Çift DB Thruster (2×27.5 / 2×17.5 kg)',
        suggestedWeightKg: { male: 27.5, female: 17.5 },
        repRange: '12–21 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek nabızda kesintisiz setler ve güçlü omuz kilidi.',
      },
    },
    substitutions: [
      {
        reason: 'Barbell ile çalışmak isteniyor',
        alternativeMovementId: 'thruster',
        note: 'Klasik Barbell Thruster ile standart benchmark uyaranını uygula.',
      },
      {
        reason: 'Omuz hassasiyeti',
        alternativeMovementId: 'goblet-squat',
        note: 'Baş üstü itişi çıkarıp tek ağırlıkla Goblet Squat uygula.',
      },
    ],
  },
  {
    id: 'farmers-carry',
    name: "Farmer's Carry",
    turkishSubtitle: 'Ağır Yürüyüş',
    modality: 'weightlifting',
    difficultyBase: 'beginner',
    equipment: ['kettlebell', 'dumbbell'],
    primaryMuscles: ['Ön Kol (Kavrama)', 'Trapez', 'Core (Oblikler)'],
    secondaryMuscles: ['Gluteus', 'Baldır', 'Üst Sırt'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly', 'back_friendly'],
    summary:
      'İki elde ağır kettlebell veya dumbbell taşırken dik postürle seri yürüme. Gerçek hayat taşıma gücünü, kavrama dayanıklılığını ve yanal kor stabilitesini benzersiz biçimde inşa eder.',
    steps: [
      {
        phase: '1. Deadlift ile Kaldırış',
        instruction:
          'İki ağırlığı ayaklarının yanına yerleştir. Düz sırtla çömelip ağırlıkları ortasından sıkıca kavra ve bacaklarla yere basarak dikey kaldır.',
      },
      {
        phase: '2. Paketlenmiş Omuz & Dik Yürüyüş',
        instruction:
          'Göğsü açık, omuzları kulaklardan uzak ve geride tut. Kısa, hızlı ve akıcı adımlarla ağırlıkların yanlara savrulmasına izin vermeden yürü.',
      },
      {
        phase: '3. Kontrollü Bırakış',
        instruction:
          'Hedef mesafeye ulaştığında gövdeyi yana eğmeden, tıpkı başlangıçtaki gibi dizleri büküp nötr sırtla ağırlıkları yere bırak.',
      },
    ],
    cues: [
      'Omuzları öne düşürme — gururlu ve dik postür',
      'Kısa seri adımlar at, yana sallanma (penguen yürüyüşü yok)',
      'Sığ değil, sıkı karın duvarı içinde ritmik nefes al',
    ],
    commonFaults: [
      {
        fault: 'Yoruldukça başın öne uzaması ve omuzların çökmesi',
        fix: 'Bakışı 5–10 m ileride sabitle ve kürek kemiklerini hafifçe geride tut; form bozulmadan önce kontrollü set molası ver.',
      },
    ],
    media: {
      animationKey: 'farmers_carry',
      animationPhases: ['Sağ Adım & Postür', 'Sabit Merkez', 'Sol Adım & Tempo'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Orta Ağırlık Çift DB/KB Carry (2×16 / 2×10 kg)',
        suggestedWeightKg: { male: 16, female: 10 },
        repRange: '30–40 m (veya 30 sn)',
        recommendedSets: '3–4 set',
        recommendedRestSec: 60,
        notes: 'Gösterilen ağırlık el başınadır. Sıfır yanal salınımla dik yürüyüşe odaklan.',
      },
      intermediate: {
        variationName: 'Standart Farmer’s Carry (2×24 / 2×16 kg)',
        suggestedWeightKg: { male: 24, female: 16 },
        repRange: '40–60 m (veya 45 sn)',
        recommendedSets: '4 set',
        recommendedRestSec: 60,
        notes: 'Kavrama yorulmaya başladığında bile sırt dikliğini bozma.',
      },
      experienced: {
        variationName: 'Ağır Rx Kettlebell Carry (2×32 / 2×24 kg)',
        suggestedWeightKg: { male: 32, female: 24 },
        repRange: '50–80 m',
        recommendedSets: '4–5 set / Metcon',
        recommendedRestSec: 60,
        notes: 'Hızlı dönüşlerle yüksek nabızlı taşıma kondisyonu.',
      },
      expert: {
        variationName: 'Çok Ağır Carry veya Tek Kol Suitcase Carry (2×40 / 2×28 kg)',
        suggestedWeightKg: { male: 40, female: 28 },
        repRange: '60–100 m',
        recommendedSets: '5 set',
        recommendedRestSec: 75,
        notes: 'Tek kol Suitcase varyasyonu obliklere aşırı anti-lateral fleksiyon yükler.',
      },
    },
    substitutions: [
      {
        reason: 'Yürüyüş alanı dar',
        alternativeMovementId: 'plank-hold',
        note: 'Yerinde ağır Farmer’s Hold (30–45 sn sabit duruş) veya Forearm Plank uygula.',
      },
      {
        reason: 'Sadece barbell var',
        alternativeMovementId: 'deadlift',
        note: 'Üstte 15–20 sn kavrama beklemeli Deadlift Hold yap.',
      },
    ],
  },
  {
    id: 'turkish-get-up',
    name: 'Turkish Get-Up',
    turkishSubtitle: 'Türk Kalkışı',
    modality: 'weightlifting',
    difficultyBase: 'intermediate',
    equipment: ['kettlebell', 'dumbbell'],
    primaryMuscles: ['Omuz Stabilizatörleri', 'Core', 'Gluteus', 'Quadriceps'],
    secondaryMuscles: ['Üst Sırt', 'Triceps', 'Kalça Mobilizatörleri'],
    sensitivitySafe: ['back_friendly'],
    summary:
      'Sırtüstü yatıştan tek kol baş üstü kilitliyken adım adım ayağa kalkıp aynı kontrollü sırayla yere dönüş. Omuz sağlığı, tam vücut koordinasyonu ve kor bütünlüğü için eşsiz bir ustalık hareketidir.',
    steps: [
      {
        phase: '1. Yerde Kurulum & Dirsek/El Desteği',
        instruction:
          'Sırtüstü yat, ağırlığı tutan kolunla aynı taraftaki dizini bük, diğer bacak ve kol 45° açık. Ağırlığı dikey kilitle, gözünü ağırlıktan ayırmadan serbest dirseğine ve ardından eline yüksel.',
      },
      {
        phase: '2. Kalça Köprüsü & Diz Geçişi',
        instruction:
          'Bükülü ayaktan iterek kalçayı yerden kaldır (köprü), düz bacağını geriye süpürerek dizini elinin altına yerleştir ve dikleşip yarım diz üstü (half-kneeling) pozisyonuna gel.',
      },
      {
        phase: '3. Ayağa Kalkış & Ters İniş',
        instruction:
          'Arka ayak parmaklarını yere takıp ön bacaktan güç alarak tam ayağa kalk; kol hâlâ kulak yanında kilitli. Ardından her adımı ters sırayla uygulayarak sırtüstü dön.',
      },
    ],
    cues: [
      'Ayağa kalkana kadar gözün daima ağırlıkta olsun',
      'Yüklü kol tüm hareket boyunca tavana dik ve kilitli',
      'Acele etme — her durak noktasında 1 sn kontrol sağla',
    ],
    commonFaults: [
      {
        fault: 'Kalkarken karınla mekik gibi doğrulmaya çalışıp serbest tarafa yuvarlanmamak',
        fix: 'Bükülü ayaktan yere sert bas ve serbest dirseğine doğru çapraz yuvarlanarak yüksel.',
      },
      {
        fault: 'Destek omzunun kulağa doğru çökmesi',
        fix: 'Yerdeki el ve dirsekle zemini aktif iterek destek omzunu sürekli pakette tut.',
      },
    ],
    media: {
      animationKey: 'tgu',
      animationPhases: ['Yerde Kilit', 'Yarım Diz Üstü', 'Tam Dik Kalkış'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Ağırlıksız (Ayakkabı Dengeli) veya Hafif DB/KB Get-Up',
        suggestedWeightKg: { male: 8, female: 6 },
        repRange: '2–3 tekrar / kol',
        recommendedSets: '3 set',
        recommendedRestSec: 75,
        notes: 'Önce 7 adımın sırasını ezberle; her geçişte akıcı denge kur.',
      },
      intermediate: {
        variationName: 'Standart Kettlebell Turkish Get-Up',
        suggestedWeightKg: { male: 16, female: 10 },
        repRange: '3–4 tekrar / kol (değişmeli)',
        recommendedSets: '3–4 set veya 10 dk EMOM',
        recommendedRestSec: 60,
        notes: 'Her dakika 1 sağ / 1 sol olacak şekilde kaliteli teknik akışı.',
      },
      experienced: {
        variationName: 'Rx Kettlebell Turkish Get-Up (24/16 kg)',
        suggestedWeightKg: { male: 24, female: 16 },
        repRange: '3–5 tekrar / kol',
        recommendedSets: '4 set',
        recommendedRestSec: 90,
        notes: 'Tam kontrol, sıfır dirsek bükülmesi ve kararlı omuz kilidi.',
      },
      expert: {
        variationName: 'Ağır Turkish Get-Up (32/20 kg)',
        suggestedWeightKg: { male: 32, female: 20 },
        repRange: '1–3 tekrar / kol',
        recommendedSets: '5 set',
        recommendedRestSec: 120,
        notes: 'Üst düzey omuz paketleme ve tam vücut stabilite testi.',
      },
    },
    substitutions: [
      {
        reason: 'Omuz veya bilek hassasiyeti',
        alternativeMovementId: 'plank-hold',
        note: 'Forearm Plank ve kontrollü Walking Lunge kombinasyonuyla kor + bacak stabilitesi çalış.',
      },
      {
        reason: 'Diz zeminde rahatsız oluyor',
        alternativeMovementId: 'walking-lunge',
        note: 'Diz altına yumuşak mat koy veya tek kol Overhead Lunge uygula.',
      },
    ],
  },
  {
    id: 'ring-row',
    name: 'Ring Row',
    turkishSubtitle: 'Halkada Yatay Çekiş',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['rings'],
    primaryMuscles: ['Latissimus Dorsi (Sırt)', 'Rhomboid & Orta Trapez', 'Biceps'],
    secondaryMuscles: ['Core', 'Arka Omuz', 'Ön Kol'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly', 'back_friendly'],
    summary:
      'Jimnastik halkalarının altında düz bir plank hattında yapılan yatay vücut ağırlığı çekişi. Ayak açısını değiştirerek her seviyeye anında ölçeklenir ve barfiks kuvvetinin en güçlü temelidir.',
    steps: [
      {
        phase: '1. Plank Asılışı',
        instruction:
          'Halkaları göğüs/bel hizasına ayarla. Halkaları kavrayıp ayaklarını öne yürüt; kollar tam düz, omuzdan topuğa tek düz çizgi (kalça sarkmasın).',
      },
      {
        phase: '2. Göğse Çekiş',
        instruction:
          'Kürek kemiklerini sırtında birleştirerek dirsekleri vücuda yakın geriye çek; halkalar göğsünün yanlarına dokunsun.',
      },
      {
        phase: '3. Kontrollü Uzatma',
        instruction:
          'Gövde hattını bozmadan 2 saniyede kollar tam düzleşene kadar geri in.',
      },
    ],
    cues: [
      'Kalçanı sık — vücut tahta gibi tek parça hareket etsin',
      'Halkaları göğsüne değdir, omuzlar kulaklardan uzak',
      'Zorlaştırmak için ayakları öne, kolaylaştırmak için geriye al',
    ],
    commonFaults: [
      {
        fault: 'Çekişte kalçayı yukarı fırlatıp ivme almak veya belin sarkması',
        fix: 'Karın ve kalça kaslarını kilitle; gerekirse ayaklarını yarım adım geriye alıp açıyı dikleştir.',
      },
    ],
    media: {
      animationKey: 'ring_row',
      animationPhases: ['Düz Plank Asılış', 'Göğüs Halkaya', 'Kontrollü İniş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Dik Açılı Ring Row (45°)',
        repRange: '8–12 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 60,
        notes: 'Kürek kemiği kontrolünü ve tam göğüs temasını oturt.',
      },
      intermediate: {
        variationName: 'Alçak Açılı Ring Row (30°)',
        repRange: '10–15 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 60,
        notes: 'Her tekrarın tepesinde 1 sn sıkıştırma beklemesi ekle.',
      },
      experienced: {
        variationName: 'Yatay Ring Row (Ayaklar Halka Altında)',
        repRange: '12–15 tekrar',
        recommendedSets: '4–5 tur / Metcon',
        recommendedRestSec: 45,
        notes: 'Yere neredeyse paralel açıda yüksek üst sırt dayanıklılığı.',
      },
      expert: {
        variationName: 'Ayaklar Kutuda (Feet-Elevated) veya Ağırlık Yelekli Ring Row',
        repRange: '12–18 tekrar',
        recommendedSets: '4–5 set',
        recommendedRestSec: 45,
        notes: 'False grip ile yapılarak Ring Muscle-Up geçiş kuvvetini doğrudan geliştirir.',
      },
    },
    substitutions: [
      {
        reason: 'Jimnastik halkası yok',
        alternativeMovementId: 'pull-up',
        note: 'Alçak sabit barda Inverted Row veya bantlı Pull-Up uygula.',
      },
      {
        reason: 'Sadece kondisyon makinesi mevcut',
        alternativeMovementId: 'rowing',
        note: 'Dumbbell Bent-Over Row veya yüksek dirençli Kürek çekişi yap.',
      },
    ],
  },
  {
    id: 'ring-dip',
    name: 'Ring Dip',
    turkishSubtitle: 'Halkada Dips',
    modality: 'gymnastics',
    difficultyBase: 'experienced',
    equipment: ['rings'],
    primaryMuscles: ['Göğüs (Pectoralis)', 'Triceps', 'Ön Omuz'],
    secondaryMuscles: ['Core', 'Serratus Anterior', 'Stabilizatör Kaslar'],
    sensitivitySafe: ['knee_friendly', 'back_friendly'],
    summary:
      'Hareketli jimnastik halkaları üzerinde yapılan ileri seviye dikey itiş. Sabit paralellere göre çok daha yüksek omuz stabilitesi, triseps kuvveti ve tam üst kilit (turn-out) gerektirir.',
    steps: [
      {
        phase: '1. Üst Destek (Support Hold)',
        instruction:
          'Halkaların üstünde kollar tam kilitli, halkalar vücuda yakın ve hafif dışa dönük (RTO) dengede dur. Omuzları kulaklardan aşağı bastır.',
      },
      {
        phase: '2. Kontrollü Derin İniş',
        instruction:
          'Dirsekleri geriye ve vücuda yakın yönlendirerek omuzlar dirsek hizasının hafif altına (halkalar koltuk altına) inene kadar alçal.',
      },
      {
        phase: '3. Tam Kilitli İtiş',
        instruction:
          'Halkaları gövdeden uzaklaştırmadan güçlüce yukarı it, tepede dirsekleri tam kilitleyip avuçları hafif öne çevir.',
      },
    ],
    cues: [
      'Halkaları daima vücuduna yakın tut — yana açılmasına izin verme',
      'Omuz başı dirsek çizgisinin altına insin (tam menzil)',
      'Tepede dirsekleri tam kilitle ve omuzları bastır',
    ],
    commonFaults: [
      {
        fault: 'İnişte halkaların yanlara açılıp omuz önüne aşırı baskı binmesi',
        fix: 'Önce 30 sn sabit Ring Support Hold ve direnç bantlı Ring Dip ile stabilizatörleri güçlendir.',
      },
      {
        fault: 'Üst noktada dirsekleri tam kilitlemeden yeni tekrara inmek',
        fix: 'Her tekrarın tepesinde 0.5 sn tam kilitli destek duruşu yap.',
      },
    ],
    media: {
      animationKey: 'ring_dip',
      animationPhases: ['Üst Destek', 'Derin Dips İnişi', 'Tam Kilit'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Kutu Dips veya Ayak Destekli / Bantlı Ring Dip',
        repRange: '6–10 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 75,
        notes: 'Halka üstünde 20 sn statik destek tutuşu + bantlı tam menzil iniş çalış.',
      },
      intermediate: {
        variationName: 'Bantlı Ring Dip veya Sabit Paralel Bar Dip',
        repRange: '6–10 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 75,
        notes: 'Yavaş 3 sn negatif inişlerle strict ring dip kuvvetine köprü kur.',
      },
      experienced: {
        variationName: 'Standart Rx Strict / Kipping Ring Dip',
        repRange: '8–15 tekrar',
        recommendedSets: '4–5 tur / Metcon',
        recommendedRestSec: 60,
        notes: 'Her tekrarda tam derinlik ve net üst kilit (Elizabeth standardı).',
      },
      expert: {
        variationName: 'Strict Ring Dip (RTO) veya Ağırlıklı Ring Dip',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '10–15 strict / 5–8 ağırlıklı',
        recommendedSets: '5 set',
        recommendedRestSec: 90,
        notes: 'Tepede tam dışa çeviriş (Rings Turned Out) ile elit jimnastik itişi.',
      },
    },
    substitutions: [
      {
        reason: 'Halka yok veya omuz önü hassasiyeti',
        alternativeMovementId: 'push-up',
        note: 'Dar tutuş (Triceps) Push-Up veya paralel bar/kutu dips uygula.',
      },
      {
        reason: 'Dikey itiş gücü alternatifi',
        alternativeMovementId: 'push-press',
        note: 'Dumbbell veya Barbell Push Press ile omuz ve triseps kuvvetini sürdür.',
      },
    ],
  },
  {
    id: 'chest-to-bar',
    name: 'Chest-to-Bar Pull-Up',
    turkishSubtitle: 'Göğüs Bara Barfiks',
    modality: 'gymnastics',
    difficultyBase: 'experienced',
    equipment: ['pullup_bar'],
    primaryMuscles: ['Latissimus Dorsi (Sırt)', 'Üst Sırt', 'Biceps'],
    secondaryMuscles: ['Core', 'Ön Kol (Kavrama)', 'Arka Omuz'],
    sensitivitySafe: ['knee_friendly', 'back_friendly'],
    summary:
      'Standart barfiksten bir kademe öte: köprücük kemiğinin altındaki göğüs bölgesinin her tekrarda bara fiziksel olarak temas ettiği yüksek patlayıcılıklı çekiş standardı.',
    steps: [
      {
        phase: '1. Geniş Aktif Asılma & Kip',
        instruction:
          'Barı standart barfiksten 2–3 parmak daha geniş kavra. Kontrollü arch–hollow kip salınımıyla omuzlardan ritmik ivme üret.',
      },
      {
        phase: '2. Patlayıcı Kalça & Lat Çekişi',
        instruction:
          'Ayakları öne savururken barı düz kollarla aşağı bastır, ardından kalça açılımıyla gövdeyi yukarı fırlatıp dirsekleri sertçe geriye çek.',
      },
      {
        phase: '3. Göğüs Teması & Geri İtiş',
        instruction:
          'Göğüs kafesini (köprücük kemiği altı) bara netçe dokundur; hemen bardan geriye itilerek bir sonraki kip salınımına ak.',
      },
    ],
    cues: [
      'Çeneyi değil göğsünü bara hedefle — gövdeyi hafif geriye yatır',
      'Dirsekleri aşağı değil geriye ve cebe doğru sert çek',
      'Tepede bardan hafif geriye itil ki alt ritim bozulmasın',
    ],
    commonFaults: [
      {
        fault: 'Çeneyi yukarı kaldırıp göğsün bara 5 cm kala takılması',
        fix: 'Tutuşu 2–3 cm genişlet ve üst fazda omuzları hafif geriye yaslayarak dirsekleri arkaya vur.',
      },
      {
        fault: 'Yorgunlukta kip salınımını kaybedip dikey aşağı düşmek',
        fix: 'Seri 3–5’lik temiz setlere böl ve her tekrarda bardan aktif geri itişi koru.',
      },
    ],
    media: {
      animationKey: 'chest_to_bar',
      animationPhases: ['Aktif Asılma', 'Göğüs Bara Temas', 'Hollow Dönüş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Yüksek Göğüs Temaslı Ring Row veya Bantlı Pull-Up',
        repRange: '8–10 tekrar',
        recommendedSets: '3–4 set',
        recommendedRestSec: 75,
        notes: 'Üst sırt sıkışmasını ve göğüs temas hissini yatay düzlemde geliştir.',
      },
      intermediate: {
        variationName: 'Standart Kipping / Strict Pull-Up',
        repRange: '6–10 tekrar',
        recommendedSets: '4 set',
        recommendedRestSec: 60,
        notes: 'Strict çekiş yüksekliğini çene üstünden köprücük kemiğine doğru artır.',
      },
      experienced: {
        variationName: 'Kipping Chest-to-Bar Pull-Up (Standart Rx)',
        repRange: '9–15 tekrar',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 45,
        notes: 'Yarışma ve ileri benchmark standartlarında temiz göğüs teması.',
      },
      expert: {
        variationName: 'Butterfly Chest-to-Bar / Strict C2B',
        repRange: '15–21 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Yüksek nabızda kesintisiz butterfly ritmi veya ağırlıklı strict C2B.',
      },
    },
    substitutions: [
      {
        reason: 'Henüz göğüs teması çıkmıyor',
        alternativeMovementId: 'pull-up',
        note: 'Standart çene bar üstü Pull-Up ile ritmi ve hacmi koru.',
      },
      {
        reason: 'Barfiks barı yok veya omuz hassasiyeti',
        alternativeMovementId: 'ring-row',
        note: 'Alçak açılı Ring Row ile tam göğüs temaslı çekiş uygula.',
      },
    ],
  },
  {
    id: 'bar-muscle-up',
    name: 'Bar Muscle-Up',
    turkishSubtitle: 'Bar Üstü Geçiş',
    modality: 'gymnastics',
    difficultyBase: 'expert',
    equipment: ['pullup_bar'],
    primaryMuscles: ['Latissimus Dorsi', 'Triceps', 'Göğüs', 'Core'],
    secondaryMuscles: ['Omuz', 'Ön Kol (Kavrama)', 'Kalça Fleksörleri'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      'Asılı durumdan güçlü kip salınımı, yüksek kalça çekişi ve hızlı bilek-gövde devirmesiyle (turnover) barın üzerine çıkıp kolları tam kilitleme. Bar jimnastiğinin zirve becerisidir.',
    steps: [
      {
        phase: '1. Uzun Kip Salınımı (Glide Kip)',
        instruction:
          'Bara omuz genişliğinde sıkı kavrayışla asıl. Göğsü öne açıp (arch) gerginlik topla; ayaklar bitişik ve gergin şekilde güçlü bir hollow salınımı başlat.',
      },
      {
        phase: '2. Barın Etrafından Yüksek Çekiş',
        instruction:
          'Kollar düzken lat kaslarıyla barı kalçana doğru sertçe bastır (barın hemen altında değil, hafif gerisinde yüksel). Kalça bara yaklaştığı anda agresifçe dön.',
      },
      {
        phase: '3. Hızlı Devirme (Turnover) & İtiş',
        instruction:
          'Başını ve omuzlarını hızla barın üzerine atarak dirsekleri yukarı-geriye çevir, alçak destek pozisyonunda yakala ve bar üzerinde kolları tam kilitle.',
      },
    ],
    cues: [
      'Kendini bara değil, barı kalçana çek',
      'Hollow salınımında ayakları kırmadan uzun ve gergin tut',
      'Tepe noktada "çit üzerinden bakar gibi" baş ve omuzları hızla öne at',
    ],
    commonFaults: [
      {
        fault: 'Erken kol büküp standart barfiks gibi barın hemen altında sıkışmak',
        fix: 'Düz kol lat bastırmasını (hollow push-down) bantla çalışarak bara doğru değil barın gerisinden yukarı yüksel.',
      },
      {
        fault: 'Tek kolla önce çıkıp diğer omzu zorlamak (chicken wing)',
        fix: 'İki kol senkron çıkana kadar alçak barda sıçramalı geçiş (Jumping BMU) ve bantlı driller yap.',
      },
    ],
    media: {
      animationKey: 'muscle_up',
      animationPhases: ['Kip Salınımı', 'Yüksek Çekiş', 'Bar Üstü Geçiş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Alçak Bar Jumping Muscle-Up veya Ring Row + Push-Up Kombinasyonu',
        repRange: '4–6 geçiş',
        recommendedSets: '3–4 set',
        recommendedRestSec: 90,
        notes: 'Bacak desteğiyle hızlı bilek dönüşü ve bar üstü destek pozisyonunu güvenle hisset.',
      },
      intermediate: {
        variationName: 'Bantlı Bar Muscle-Up / Yüksek Chest-to-Bar + Dips',
        repRange: '3–5 tekrar',
        recommendedSets: '4–5 set',
        recommendedRestSec: 90,
        notes: 'Göbeğe kadar çekiş (hips-to-bar) drilleri ve patlayıcı C2B ile taban kur.',
      },
      experienced: {
        variationName: 'Kipping Bar Muscle-Up (Tekli / Seri 2–5)',
        repRange: '3–6 tekrar',
        recommendedSets: '5 set / EMOM',
        recommendedRestSec: 75,
        notes: 'İki kol eşzamanlı geçiş ve bar üstünde tam dirsek kilidi.',
      },
      expert: {
        variationName: 'Unbroken Seri Bar Muscle-Up (7–12) veya Strict BMU',
        repRange: '6–12 kesintisiz',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 45,
        notes: 'Yüksek nabızda kesintisiz bar üstü döngüsü ve elit geçiş verimliliği.',
      },
    },
    substitutions: [
      {
        reason: 'BMU geçişi henüz hazır değil',
        alternativeMovementId: 'chest-to-bar',
        note: '1 Bar Muscle-Up yerine 2 Chest-to-Bar Pull-Up (veya 1 C2B + 1 Ring Dip) uygula.',
      },
      {
        reason: 'Üst itiş desteğini ayrı çalışmak için',
        alternativeMovementId: 'ring-dip',
        note: 'Ring Dip ile üst destek itiş gücünü hızla tamamla.',
      },
    ],
  },
  {
    id: 'pistol-squat',
    name: 'Pistol Squat',
    turkishSubtitle: 'Tek Bacak Squat',
    modality: 'gymnastics',
    difficultyBase: 'experienced',
    equipment: ['bodyweight'],
    primaryMuscles: ['Quadriceps', 'Gluteus (Kalça)', 'Kalça Stabilizatörleri'],
    secondaryMuscles: ['Core', 'Kalça Fleksörleri', 'Ayak Bileği Stabilizatörleri'],
    sensitivitySafe: ['shoulder_friendly', 'back_friendly'],
    summary:
      'Tek bacak üzerinde paralel altına kadar tam çömelip diğer bacağı önde havada düz tutarak kalkma. Ekipmansız olarak muazzam bacak kuvveti, ayak bileği mobilitesi ve denge geliştirir.',
    steps: [
      {
        phase: '1. Tek Bacak Denge',
        instruction:
          'Destek ayağını yere sağlam kökle, diğer bacağını diz düz şekilde öne kaldır. Kolları karşı denge için omuz hizasında ileri uzat.',
      },
      {
        phase: '2. Kontrollü Tam İniş',
        instruction:
          'Destek topuğunu yerden kaldırmadan kalçayı geri ve aşağı indir; destek dizin ayak parmak uçlarıyla aynı çizgide kalsın ve kalça diz altına insin.',
      },
      {
        phase: '3. Tek Bacakla Dikey Kalkış',
        instruction:
          'Öndeki bacağı yere değdirmeden tüm ayak tabanıyla yeri iterek dikey yüksel ve tepede kalçayı tam aç.',
      },
    ],
    cues: [
      'Destek topuğu yere çivili kalsın',
      'Kolları ve serbest ayağı ileri uzatarak ağırlık merkezini dengele',
      'Destek diz içe çökmesin — parmak ucu hattını takip et',
    ],
    commonFaults: [
      {
        fault: 'Ayak bileği sertliği nedeniyle topuğun kalkması ve geriye devrilmek',
        fix: 'Topuk altına 1–2 cm küçük plaka koy veya kutu/TRX desteğiyle tam derinliği kontrollü çalış.',
      },
      {
        fault: 'Kalkışta destek dizinin sertçe içe bükülmesi',
        fix: 'Önce kutuya oturmalı (Box Pistol) ve yan bacak sarkıtmalı (Box Edge Pistol) progresyonlarla glute medius’u güçlendir.',
      },
    ],
    media: {
      animationKey: 'pistol_squat',
      animationPhases: ['Tek Bacak Denge', 'Derin Pistol İnişi', 'Tek Bacak Kalkış'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Kutu Hedefli Tek Bacak Squat veya Destekli (Halka/Kapı) Pistol',
        repRange: '6–8 / bacak',
        recommendedSets: '3 set',
        recommendedRestSec: 60,
        notes: 'Diz kontrolünü koruyarak güvenli derinlikte tek bacak gücü kazan.',
      },
      intermediate: {
        variationName: 'Kutu Kenarı (Elevated) veya Topuk Destekli Pistol Squat',
        repRange: '6–10 / bacak',
        recommendedSets: '4 set',
        recommendedRestSec: 60,
        notes: 'Serbest bacağı kutu yanından sarkıtarak kalça fleksörü krampı olmadan tam derinliğe in.',
      },
      experienced: {
        variationName: 'Standart Rx Alternating Pistol Squat',
        repRange: '10–20 toplam (değişmeli)',
        recommendedSets: '4 tur / Metcon',
        recommendedRestSec: 45,
        notes: 'Her iki bacakta eşit akıcılık ve kesintisiz ritim.',
      },
      expert: {
        variationName: 'Ağırlıklı Pistol Squat (KB/DB Göğüste — 16/12 kg)',
        suggestedWeightKg: { male: 16, female: 12 },
        repRange: '12–20 toplam',
        recommendedSets: '4–5 set',
        recommendedRestSec: 45,
        notes: 'Önde tutulan ağırlık dengeye yardımcı olurken bacak kuvvetini zirveye taşır.',
      },
    },
    substitutions: [
      {
        reason: 'Diz hassasiyeti veya denge kısıtlı',
        alternativeMovementId: 'walking-lunge',
        note: 'Kontrollü Reverse/Walking Lunge veya Bulgarian Split Squat uygula.',
      },
      {
        reason: 'İki bacakla derin squat çalışması',
        alternativeMovementId: 'goblet-squat',
        note: 'Dar duruş Goblet Squat ile benzer quadriceps baskısı yakala.',
      },
    ],
  },
  {
    id: 'hollow-hold',
    name: 'Hollow Body Hold',
    turkishSubtitle: 'Çukur Karın Tutuşu',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Karın (Rectus Abdominis)', 'Transverse Abdominis', 'Kalça Fleksörleri'],
    secondaryMuscles: ['Quadriceps', 'Omuz Stabilizatörleri'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly', 'back_friendly'],
    summary:
      'Tüm jimnastik hareketlerinin (Pull-Up, Toes-to-Bar, Handstand, Muscle-Up) omurgası olan izometrik karın kilidi. Bel yere tamamen yapışıkken vücut hafif bir yay (muz) formu oluşturur.',
    steps: [
      {
        phase: '1. Beli Yere Kilitle',
        instruction:
          'Sırtüstü yat, dizleri göğse çekerek alt belini yere tamamen bastır (belin altında el geçecek boşluk kalmasın).',
      },
      {
        phase: '2. Omuzları & Bacakları Aç',
        instruction:
          'Kürek kemiklerini yerden kaldır, kolları kulakların yanından geriye uzat. Bacakları bitişik ve gergin şekilde bel yerden kalkmayacak en alçak açıya kadar uzat.',
      },
      {
        phase: '3. Sabit Nefes & Tutuş',
        instruction:
          'Çeneyi hafifçe göğse yakın tut, karın basıncını kaybetmeden kısa kontrollü nefeslerle hedef süre boyunca pozisyonu koru.',
      },
    ],
    cues: [
      'Bel yerden kalktığı an dizleri biraz çek — asla beli boşaltma',
      'Ayak bileklerini ve dizleri birbirine sıkıca yapıştır',
      'Göğüs kafesini kalçaya doğru kapalı tut (rib cage down)',
    ],
    commonFaults: [
      {
        fault: 'Bacakları fazla alçaltıp alt belin yerden kavislenerek kalkması',
        fix: 'Bir dizi bükülü (Single-Leg Hollow) veya iki diz bükülü (Tuck Hollow) varyasyona geç; bel daima yerde kalmalı.',
      },
    ],
    media: {
      animationKey: 'hollow_hold',
      animationPhases: ['Bel Kilidi', 'Aktif Hollow Gerimi', 'Sabit Tutuş'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Tuck Hollow Hold (Dizler Bükülü, Kollar Önde)',
        repRange: '20–30 sn tutuş',
        recommendedSets: '3–4 set',
        recommendedRestSec: 45,
        notes: 'Belin zemine tam temasını hissetmek ilk ve en önemli hedeftir.',
      },
      intermediate: {
        variationName: 'Tek Bacak Açık / Kollar Yanda Hollow Hold',
        repRange: '30–40 sn tutuş',
        recommendedSets: '4 set',
        recommendedRestSec: 45,
        notes: 'Karın duvarını titretmeden sabit nefes akışı kur.',
      },
      experienced: {
        variationName: 'Tam Uzatılmış Standart Hollow Hold (Kollar Baş Üstü)',
        repRange: '40–60 sn tutuş',
        recommendedSets: '4 set',
        recommendedRestSec: 45,
        notes: 'Kipping jimnastik hareketlerinde gövde bütünlüğünü doğrudan iyileştirir.',
      },
      expert: {
        variationName: 'Hollow Body Rock (Sallantılı) veya Ağırlıklı Hollow Hold',
        repRange: '45–60 sn veya 25–30 Hollow Rock',
        recommendedSets: '4–5 set',
        recommendedRestSec: 30,
        notes: 'Gövde açısını hiç bozmadan pürüzsüz beşik salınımı.',
      },
    },
    substitutions: [
      {
        reason: 'Boyun gerginliği oluşuyor',
        alternativeMovementId: 'plank-hold',
        note: 'Forearm Plank ile boyun yükü olmadan benzer anti-ekstansiyon kor kuvveti kazan.',
      },
      {
        reason: 'Dinamik karın çalışması tercih ediliyor',
        alternativeMovementId: 'sit-up',
        note: 'AbMat Sit-Up ile ritmik karın hacmi uygula.',
      },
    ],
  },
  {
    id: 'plank-hold',
    name: 'Forearm Plank',
    turkishSubtitle: 'Ön Kol Plank',
    modality: 'gymnastics',
    difficultyBase: 'beginner',
    equipment: ['bodyweight'],
    primaryMuscles: ['Transverse Abdominis', 'Rectus Abdominis', 'Oblikler'],
    secondaryMuscles: ['Omuz Stabilizatörleri', 'Gluteus', 'Quadriceps'],
    sensitivitySafe: ['knee_friendly', 'shoulder_friendly', 'back_friendly'],
    summary:
      'Ön kollar üzerinde omurgayı tam nötr ve hareketsiz tutarak derin kor kaslarını, omuz kuşağını ve kalçayı eşzamanlı aktive eden temel dayanıklılık duruşu.',
    steps: [
      {
        phase: '1. Ön Kol Yerleşimi',
        instruction:
          'Dirsekleri tam omuzların altına yerleştir, ön kollar yere paralel ve yumruklar gevşek. Ayak parmaklarını yere takıp dizleri kaldır.',
      },
      {
        phase: '2. Tam Vücut Gerilimi',
        instruction:
          'Kalçayı ve uylukları sık, kuyruk sokumunu hafifçe içeri topla (posterior pelvic tilt) ve dirseklerle yeri aşağı-geriye çekiyormuş gibi karın kaslarını kilitle.',
      },
      {
        phase: '3. Nötr Hat & Nefes',
        instruction:
          'Baştan topuklara tek düz çizgiyi bozmadan, gözler ellerin arasındayken düzenli nefesle hedef süreyi tamamla.',
      },
    ],
    cues: [
      'Belin çukurlaşmasına izin verme — kalçayı ve karnı aynı anda sık',
      'Dirsekleri ayak parmaklarına doğru izometrik çek',
      'Omuzların arasına çökme, yeri ön kollarınla hafifçe it',
    ],
    commonFaults: [
      {
        fault: 'Kalçanın yere sarkıp belde baskı oluşturması',
        fix: 'Kalça kaslarını sertçe sıkıp pelvisi hafifçe öne çevir; gerekirse süreyi kısaltıp kaliteli setler yap.',
      },
    ],
    media: {
      animationKey: 'plank_hold',
      animationPhases: ['Ön Kol Kurulum', 'Aktif Kor Kilidi', 'Sabit Hat'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Diz Üstü veya Kısa Süreli Forearm Plank',
        repRange: '25–35 sn tutuş',
        recommendedSets: '3 set',
        recommendedRestSec: 45,
        notes: 'Uzun ama bozuk form yerine kısa ve taş gibi sıkı tutuşları seç.',
      },
      intermediate: {
        variationName: 'Standart Forearm Plank',
        repRange: '45–60 sn tutuş',
        recommendedSets: '3–4 set',
        recommendedRestSec: 45,
        notes: 'Aktif gerilim (RKC stili) ile her saniyeyi verimli kıl.',
      },
      experienced: {
        variationName: 'Aktif Gerilimli Plank / Plank Shoulder Tap',
        repRange: '60–75 sn tutuş',
        recommendedSets: '4 set',
        recommendedRestSec: 45,
        notes: 'Metcon sonrası yorgun kor ile yüksek stabilite.',
      },
      expert: {
        variationName: 'Ağırlıklı Plank veya Ring Body Saw Plank',
        suggestedWeightKg: { male: 15, female: 10 },
        repRange: '60–90 sn tutuş',
        recommendedSets: '4 set',
        recommendedRestSec: 45,
        notes: 'Sırt üstü plaka veya halkada ileri-geri kaydırmalı ileri kor testi.',
      },
    },
    substitutions: [
      {
        reason: 'Sırtüstü kor alternatifi',
        alternativeMovementId: 'hollow-hold',
        note: 'Hollow Body Hold ile jimnastik aktarımını artır.',
      },
      {
        reason: 'Dinamik karın çalışması',
        alternativeMovementId: 'sit-up',
        note: 'AbMat Sit-Up ile yüksek tekrarlı karın kondisyonu yap.',
      },
    ],
  },
  {
    id: 'rope-climb',
    name: 'Rope Climb',
    turkishSubtitle: 'Halat Tırmanışı',
    modality: 'gymnastics',
    difficultyBase: 'experienced',
    equipment: ['rope'],
    primaryMuscles: ['Ön Kol (Kavrama)', 'Latissimus Dorsi', 'Biceps', 'Core'],
    secondaryMuscles: ['Quadriceps', 'Adduktorlar', 'Üst Sırt'],
    sensitivitySafe: ['knee_friendly'],
    summary:
      '4.5 metre tırmanma halatına bacak kilidi (J-Hook veya S-Wrap) ve üst vücut çekişiyle tırmanıp kontrollü iniş. Doğru ayak kilidiyle kolların değil bacakların yükü taşıdığı gerçek fonksiyonel beceridir.',
    steps: [
      {
        phase: '1. Yüksek Tutuş & Diz Çekişi',
        instruction:
          'Halata uzanabildiğin en yüksek noktadan sıçrayarak kavra. Kollar neredeyse düzken dizlerini mümkün olduğunca göğsüne doğru yüksek çek.',
      },
      {
        phase: '2. Ayak Kilidi (J-Hook) & Ayağa Kalkış',
        instruction:
          'Halatı bir ayağının dışından ve tabanından geçirip diğer ayağınla üstten sıkıca kilitle. Bacaklarını düzleştirip ayağa kalkarken ellerini adım adım daha yukarı uzat.',
      },
      {
        phase: '3. Kontrollü İniş',
        instruction:
          'Hedefe dokunduktan sonra ayak kilidini hafifçe gevşeterek fren görevi gör, elleri sırayla aşağı indirerek (asla kayarak değil) güvenle yere in.',
      },
    ],
    cues: [
      'Önce dizleri yükseğe çek, sonra kilitleyip bacaklarla ayağa kalk',
      'Kavalı korumak için uzun çorap veya kaval koruyucu kullan',
      'İnerken el-el kontrollü in — halattan kayma (yanık riski)',
    ],
    commonFaults: [
      {
        fault: 'Ayak kilidini sağlam kuramayıp tamamen kollarla çekmeye çalışmak',
        fix: 'Önce bir kutuya oturup J-Hook ayak kilidini ve sadece ayaklarla halatta asılı kalmayı çalış.',
      },
      {
        fault: 'Dizleri yeterince yükseğe çekmeden kısa hamlelerle çabuk yorulmak',
        fix: 'Her çekişte dizleri göğse kadar toplayarak 2–3 büyük hamlede zirveye ulaş.',
      },
    ],
    media: {
      animationKey: 'rope_climb',
      animationPhases: ['Diz Çek & Kilitle', 'Bacakla İtiş', 'Yüksek Kavrama'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Yerden Halat Çekişi (Lay-to-Stand Rope Pull) + Oturarak Ayak Kilidi',
        repRange: '3–5 çekiş',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 75,
        notes: 'Yükseklik korkusu olmadan kavrama gücünü ve J-Hook ayak kilidini öğren.',
      },
      intermediate: {
        variationName: 'Kısmi Halat Tırmanışı (2.5–3 m) veya Kontrollü Tek Tırmanış',
        repRange: '1–2 tırmanış',
        recommendedSets: '4 tur',
        recommendedRestSec: 75,
        notes: 'Her tırmanışta bacak kilidinin sağlamlığını test ederek güven kazan.',
      },
      experienced: {
        variationName: 'Standart Rx Halat Tırmanışı (4.5 m / 15 ft)',
        repRange: '2–3 tırmanış / tur',
        recommendedSets: 'Metcon akışı',
        recommendedRestSec: 60,
        notes: 'Verimli J-Hook ile 2–3 hamlede tepe teması ve güvenli iniş.',
      },
      expert: {
        variationName: 'Legless Rope Climb (Ayaksız Halat Tırmanışı)',
        repRange: '1–2 ayaksız tırmanış',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 60,
        notes: 'Elit kavrama, lat ve kor kuvveti gerektirir; inişte mutlaka ayaklarla fren yap.',
      },
    },
    substitutions: [
      {
        reason: 'Tırmanma halatı yok',
        alternativeMovementId: 'pull-up',
        note: '1 Halat Tırmanışı yerine 4–5 Havlu Tutuşlu (Towel) Pull-Up veya 6–8 Strict Pull-Up uygula.',
      },
      {
        reason: 'Başlangıç kavrama/çekiş alternatifi',
        alternativeMovementId: 'ring-row',
        note: '1 Halat Tırmanışı yerine 10–12 dik-yatay Ring Row yap.',
      },
    ],
  },
  {
    id: 'assault-bike',
    name: 'Air Bike',
    turkishSubtitle: 'Hava Bisikleti',
    modality: 'monostructural',
    difficultyBase: 'beginner',
    equipment: ['bike'],
    primaryMuscles: ['Quadriceps', 'Kardiyovasküler Sistem', 'Omuz', 'Triceps'],
    secondaryMuscles: ['Gluteus', 'Hamstring', 'Sırt', 'Core'],
    sensitivitySafe: ['knee_friendly', 'back_friendly'],
    summary:
      'Hava dirençli fan sistemi sayesinde ne kadar sert basarsan direncin o kadar katlandığı tüm vücut kondisyon motoru. Sıfır eklem darbesiyle anaerobik gücü ve aerobik kapasiteyi sınırlarına taşır.',
    steps: [
      {
        phase: '1. Sele Ayarı & Kurulum',
        instruction:
          'Sele yüksekliğini pedal en alttayken dizin çok hafif (10–15°) bükülü kalacak şekilde ayarla. Gövde dik ve hafif öne eğik, omuzlar rahat.',
      },
      {
        phase: '2. Bacak & Kol Senkronizasyonu',
        instruction:
          'Pedalları tam daire boyunca aktif basarken kollarla ritmik olarak bir taraftan itip diğer taraftan çek; gövdeyi aşırı sağa-sola sallama.',
      },
      {
        phase: '3. Watt & RPM Yönetimi',
        instruction:
          'Kısa sprintlerde (10–20 sn) maksimum RPM üret; uzun metconlarda ise sürdürülebilir sabit bir RPM/Watt hedefi belirleyip nefesini ritme oturt.',
      },
    ],
    cues: [
      'Sele çok alçaksa bacaklar erken yanar — yüksekliği mutlaka ayarla',
      'İtiş kadar çekişte de kolları aktif kullan, yükü paylaştır',
      'İlk 15 saniyede patlama yapıp tüm WOD’u yakma — hedef RPM’e sadık kal',
    ],
    commonFaults: [
      {
        fault: 'Gövdeyi aşırı sağa-sola sallayarak enerji israf etmek',
        fix: 'Karnı hafifçe sıkı tut, tüm gücü doğrudan pedallara ve kollara aktar.',
      },
      {
        fault: 'Uzun setlerde ilk 20 saniyede sprint atıp hızla duvara çarpmak',
        fix: 'Önce sürdürülebilir 55–65 RPM temposu kur, son %20’lik bölümde hızlan.',
      },
    ],
    media: {
      animationKey: 'air_bike',
      animationPhases: ['Bacak İtişi', 'Kol Senkronu', 'Sabit Kadans'],
    },
    levelGuide: {
      beginner: {
        variationName: 'Aerobik Tempo Air Bike (45–55 RPM)',
        repRange: '8–10 cal (veya 45–60 sn)',
        recommendedSets: '3–4 tur',
        recommendedRestSec: 60,
        notes: 'Konuşabilecek nefes kontrolüyle eklem dostu motor tabanı oluştur.',
      },
      intermediate: {
        variationName: 'Orta-Yüksek Tempo Air Bike (55–65 RPM)',
        repRange: '12–15 cal',
        recommendedSets: '4–5 tur',
        recommendedRestSec: 60,
        notes: 'Turlar arasında kalori/dakika hızını istikrarlı koru.',
      },
      experienced: {
        variationName: 'Rx Yarış Temposu Air Bike (65–72 RPM)',
        repRange: '15–21 cal (Erkek) / 12–16 cal (Kadın)',
        recommendedSets: 'Metcon / Interval',
        recommendedRestSec: 45,
        notes: 'Yüksek watt çıktısı sonrası doğrudan halter veya jimnastiğe geçiş.',
      },
      expert: {
        variationName: 'Anaerobik Sprint / Yüksek Kalori Air Bike (75+ RPM)',
        repRange: '20–30 cal veya 20 sn maks sprint',
        recommendedSets: 'Yüksek yoğunluk',
        recommendedRestSec: 30,
        notes: 'Laktat eşiği üstünde maksimum güç üretimi ve hızlı toparlanma.',
      },
    },
    substitutions: [
      {
        reason: 'Air Bike yok',
        alternativeMovementId: 'rowing',
        note: 'Aynı kalori hedefiyle Concept2 Kürek (Rowing) uygula.',
      },
      {
        reason: 'Hiç kardiyo makinesi yok',
        alternativeMovementId: 'running',
        note: '15 cal Air Bike ≈ 200–300m yüksek tempolu koşu veya 45 sn Double-Under/Burpee.',
      },
    ],
  },
];
