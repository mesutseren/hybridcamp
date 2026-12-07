import type { GlossaryTerm } from '../types/training';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'wod',
    term: 'WOD',
    turkishTitle: 'Günün Antrenmanı (Workout of the Day)',
    category: 'format',
    shortDefinition: 'O gün yapılacak ana fonksiyonel antrenman programı.',
    detailedExplanation:
      'Genellikle ısınma ve teknik/kuvvet bloğundan sonra uygulanan, belirli bir süre veya iş hedefine odaklanan ana metabolik kondisyon bölümüdür.',
    example: 'Bugünün WOD formatı: 12 dk AMRAP.',
  },
  {
    id: 'rx',
    term: 'Rx',
    turkishTitle: 'Reçete Edilen Standart (As Prescribed)',
    category: 'scoring',
    shortDefinition: 'Antrenmanı önerilen standart ağırlık ve hareket formunda tamamlamak.',
    detailedExplanation:
      'Tıptaki reçete kısaltmasından gelir. Hareketleri ölçeklemeden, standart ağırlık ve hareket menziliyle (ROM) bitirmeyi ifade eder. Uygulamamızda Tecrübeli (Seviye 3) düzeyi standart Rx karşılığıdır.',
    example: 'Fran WOD’unu 43/30 kg Thruster ve standart Pull-Up ile bitirmek Rx sayılır.',
  },
  {
    id: 'scaled',
    term: 'Scaled',
    turkishTitle: 'Ölçeklenmiş Antrenman',
    category: 'scoring',
    shortDefinition: 'Ağırlık, tekrar veya hareket zorluğunun sporcunun seviyesine uyarlanması.',
    detailedExplanation:
      'Ölçekleme bir zayıflık değil, doğru antrenman uyaranını (stimulus) koruyarak sakatlıksız gelişim sağlamanın en akıllı yoludur. Başlangıç ve Orta seviyeler bu mantıkla tasarlanmıştır.',
    example: 'Pull-Up yerine direnç bantlı Pull-Up veya Ring Row yapmak.',
  },
  {
    id: 'amrap',
    term: 'AMRAP',
    turkishTitle: 'Mümkün Olduğunca Çok Tur / Tekrar',
    category: 'format',
    shortDefinition: 'Belirlenen sabit sürede en fazla tur ve ekstra tekrarı tamamlama formatı.',
    detailedExplanation:
      '"As Many Rounds/Reps As Possible". Süre sabit olduğu için tempo yönetimi (pacing) çok kritiktir. Skor "5 Tur + 12 Tekrar" şeklinde kaydedilir.',
    example: '20 dk AMRAP (Cindy): 5 Pull-Up, 10 Push-Up, 15 Air Squat.',
  },
  {
    id: 'emom',
    term: 'EMOM / E2MOM',
    turkishTitle: 'Her Dakika Başında (Every Minute on the Minute)',
    category: 'format',
    shortDefinition: 'Her dakika (veya 2 dk) başında hedef tekrarı yapıp kalan sürede dinlenmek.',
    detailedExplanation:
      'İşini ne kadar hızlı ve temiz bitirirsen o kadar çok dinlenme süresi kazanırsın. Teknik oturtmak ve tempo disiplini geliştirmek için mükemmeldir.',
    example: '10 dk EMOM: Her dakika başında 3 Power Clean + 6 Burpee.',
  },
  {
    id: 'for_time',
    term: 'For Time',
    turkishTitle: 'Süreye Karşı',
    category: 'format',
    shortDefinition: 'Verilen tüm iş yükünü doğru formla en kısa sürede bitirme.',
    detailedExplanation:
      'Genellikle güvenlik ve hedeflenen yoğunluk için bir üst süre sınırı (Time Cap) belirlenir. Skor toplam bitiriş süresidir (örn. 06:42).',
    example: '21-15-9 Thruster & Pull-Up — Time Cap: 10 dk.',
  },
  {
    id: 'tabata',
    term: 'Tabata',
    turkishTitle: '20 sn Çalışma / 10 sn Dinlenme × 8 Tur',
    category: 'format',
    shortDefinition: 'Toplam 4 dakika süren yüksek yoğunluklu interval protokolü.',
    detailedExplanation:
      'Prof. Izumi Tabata’nın geliştirdiği protokolde 20 saniye maksimum efor ve 10 saniye dinlenme 8 tur boyunca tekrarlanır. Skor genellikle en düşük tekrar yapılan turdaki sayıdır.',
  },
  {
    id: 'time_cap',
    term: 'Time Cap',
    turkishTitle: 'Üst Süre Sınırı',
    category: 'scoring',
    shortDefinition: 'For Time bir antrenmanda çalışmanın durdurulacağı maksimum dakika.',
    detailedExplanation:
      'Antrenmanın hedeflenen enerji sisteminde kalmasını sağlar. Time Cap dolduğunda bitmemiş tekrar sayısı nota eklenir (örn. "CAP + 14 tekrar").',
  },
  {
    id: 'metcon',
    term: 'Metcon',
    turkishTitle: 'Metabolik Kondisyon',
    category: 'format',
    shortDefinition: 'Kardiyovasküler ve kassal dayanıklılığı birlikte zorlayan antrenman bloğu.',
    detailedExplanation:
      'Kısa dinlenmeli veya kesintisiz akışlarla nabzı yüksek tutan, enerji sistemlerini (fosfajen, glikolitik, oksidatif) geliştiren ana çalışma bölümüdür.',
  },
  {
    id: 'chipper',
    term: 'Chipper',
    turkishTitle: 'Sıralı Uzun Liste Antrenmanı',
    category: 'format',
    shortDefinition: 'Yüksek tekrarlı birden fazla hareketi sırayla tek turda eritmek.',
    detailedExplanation:
      'Bir hareketin tüm tekrarları bitmeden diğerine geçilmez. Tekrarları küçük setlere bölerek (örn. 50 tekrarı 5×10 yapmak) ilerlemek stratejinin anahtarıdır.',
  },
  {
    id: 'one_rm',
    term: '1RM',
    turkishTitle: '1 Tekrar Maksimum (One-Rep Max)',
    category: 'scoring',
    shortDefinition: 'Doğru form bozulmadan tek tekrarda kaldırılabilen en yüksek ağırlık.',
    detailedExplanation:
      'Kuvvet bloklarındaki "%75 1RM" gibi yük reçeteleri bu değer üzerinden hesaplanır. Araçlar sekmesindeki 1RM hesaplayıcı ile maksimum denemeden de tahmin edebilirsin.',
  },
  {
    id: 'pr',
    term: 'PR',
    turkishTitle: 'Kişisel Rekor (Personal Record)',
    category: 'scoring',
    shortDefinition: 'Bir ağırlıkta, harekette veya Benchmark WOD’da elde edilen en iyi derece.',
    detailedExplanation:
      'Örn. Deadlift’te yeni en ağır kilo veya Cindy WOD’unda önceki 14 turu geçip 16 tura ulaşmak birer PR’dır.',
  },
  {
    id: 'unbroken',
    term: 'Unbroken (UB)',
    turkishTitle: 'Kesintisiz Set',
    category: 'technique',
    shortDefinition: 'Bir hareketin o turdaki tüm tekrarlarını barı bırakmadan veya durmadan yapmak.',
    detailedExplanation:
      'Örn. 15 Thruster’ı barı yere koymadan tek nefeste bitirmek. Uzman seviyede hız avantajı sağlar; ancak erken yorulmamak için stratejik bölme (partitioning) gerekebilir.',
  },
  {
    id: 'kipping',
    term: 'Kipping',
    turkishTitle: 'Kalça İvmesiyle Ritmik Çekiş',
    category: 'technique',
    shortDefinition: 'Barfiks veya Toes-to-Bar’da gövdenin hollow-arch salınımıyla güç üretme.',
    detailedExplanation:
      'Kipping tekniğine geçmeden önce omuz sağlığı için en az 3–5 temiz Strict (ivmesiz) Pull-Up yapabilmek önerilir.',
  },
  {
    id: 'hook_grip',
    term: 'Hook Grip',
    turkishTitle: 'Kanca Tutuş (Olimpik Halter Tutuşu)',
    category: 'technique',
    shortDefinition: 'Başparmağı barın altına alıp işaret ve orta parmakla kilitlemek.',
    detailedExplanation:
      'Clean, Snatch ve ağır Deadlift’te barın elden kaymasını engeller ve ön kolların erken şişmesini önler. İlk 1–2 hafta alışma süreci gerektirir.',
  },
  {
    id: 'rom',
    term: 'ROM',
    turkishTitle: 'Hareket Menzili (Range of Motion)',
    category: 'technique',
    shortDefinition: 'Bir hareketin geçerli sayılması için ulaşması gereken tam eklem açıklığı.',
    detailedExplanation:
      'Örn. Squat’ta kalça kıvrımının diz hizasının altına inmesi (paralel altı) ve tepede kalça ile dizlerin tam kilitlenmesi.',
  },
  {
    id: 'no_rep',
    term: 'No-Rep',
    turkishTitle: 'Geçersiz Tekrar',
    category: 'scoring',
    shortDefinition: 'Hareket standardı (ROM) tamamlanmadığı için sayılmayan tekrar.',
    detailedExplanation:
      'Standartları korumak hem güvenlik hem de kendi gelişimini dürüstçe ölçebilmek için temel ilkedir.',
  },
  {
    id: 'rpe',
    term: 'RPE',
    turkishTitle: 'Algılanan Zorluk Derecesi (1–10)',
    category: 'scoring',
    shortDefinition: 'Antrenmanın veya setin ne kadar zorlu hissedildiğini 1–10 arası puanlama.',
    detailedExplanation:
      'RPE 7 = 3 tekrar daha çıkarabilirdim; RPE 9 = 1 tekrar pay kaldı; RPE 10 = mutlak maksimum efor. Günlükte kayıt tutarken toparlanmayı yönetmeye yarar.',
  },
  {
    id: 'box',
    term: 'Box',
    turkishTitle: 'Fonksiyonel Antrenman Salonu',
    category: 'equipment',
    shortDefinition: 'Aynasız, makine yığını yerine serbest ağırlık ve açık alan sunan spor salonu.',
    detailedExplanation:
      'Klasik spor salonlarından farklı olarak topluluk, teknik koçluk, olimpik barlar, çekiş rigleri ve kondisyon ekipmanları merkeze alınır.',
  },
  {
    id: 'barbell_cycling',
    term: 'Barbell Cycling',
    turkishTitle: 'Akıcı Bar Tekrarları (Touch & Go)',
    category: 'technique',
    shortDefinition: 'Metcon içinde barı her tekrarda bırakmak yerine kontrollü ritimle seri tekrar yapmak.',
    detailedExplanation:
      'Orta ağırlıklı WOD’larda (örn. Grace — 30 Clean & Jerk) nefes ve iniş kontrolüyle saniyeler kazandırır.',
  },
];
