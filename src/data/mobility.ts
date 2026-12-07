import type { MobilityRoutine } from '../types/training';

export const MOBILITY_ROUTINES: MobilityRoutine[] = [
  {
    id: 'mob-squat-hip',
    title: 'Squat & Kalça Açılış Akışı',
    category: 'warmup',
    targetZones: ['hip', 'ankle'],
    estimatedMinutes: 6,
    summary:
      'Çömelme derinliğini artırmak, kalça eklemi iç/dış rotasyonunu açmak ve diz-ayak bileği hizasını ağır setlere hazırlamak için akıcı dinamik ısınma.',
    bestBefore: 'Back Squat, Front Squat, Thruster, Wall Ball ve alt vücut ağırlıklı WOD öncesi',
    relatedMovementIds: ['back-squat', 'front-squat', 'air-squat', 'goblet-squat'],
    drills: [
      {
        id: 'sq-wgs',
        name: "World's Greatest Stretch",
        turkishSubtitle: 'Hamle + Dirsek İndirme & Gövde Rotasyonu',
        durationSec: 60,
        bilateral: true,
        targetZones: ['hip', 'back', 'shoulder'],
        instruction:
          'Geniş hamle pozisyonunda arka bacağını gergin tut. Öndeki ayağın iç tarafına aynı taraftaki dirseğini indir, ardından göğsünü tavana doğru açarak kolunu yukarı uzat. Her iki taraf için akıcı 3–4 tekrar yap.',
        breathingCue: 'Dirseği indirirken nefes al, gövdeyi tavana döndürürken uzun nefes ver.',
      },
      {
        id: 'sq-9090',
        name: '90/90 Kalça Rotasyonu',
        turkishSubtitle: 'Oturarak Kalça İç ve Dış Rotasyon Geçişi',
        durationSec: 60,
        bilateral: true,
        targetZones: ['hip'],
        instruction:
          'Yerde otururken ön ve arka dizini 90° açıda yerleştir. Göğsünü dik tutarak ön kaval kemiğine doğru hafifçe eğil, ardından ellerinden minimum destek alarak dizleri kontrollü biçimde diğer tarafa çevir.',
        breathingCue: 'Öne eğilirken 4 saniyede yavaşça nefes ver, geçişte gövdeyi sıkı tut.',
      },
      {
        id: 'sq-deep-hold',
        name: 'Derin Squat Hold & Dirsek İtişi',
        turkishSubtitle: 'Dip Çömelmede Kasık ve Kalça Açma',
        durationSec: 45,
        targetZones: ['hip', 'ankle'],
        instruction:
          'Topuklar yerde kalacak şekilde tam derin squat pozisyonuna in. Ellerini göğüs önünde birleştirip dirseklerinle dizlerini nazikçe dışa doğru it; ağırlığını hafifçe sağa-sola kaydırarak ayak bileklerini esnet.',
        breathingCue: 'Göğsü dik tutarak karından derin nefes al, her nefeste kalçayı 1 cm daha rahatlat.',
      },
      {
        id: 'sq-knee-wall',
        name: 'Diz-Duvar Ayak Bileği Mobilitesi',
        turkishSubtitle: 'Topuk Yerde Dorsifleksiyon Açılımı',
        durationSec: 60,
        bilateral: true,
        targetZones: ['ankle'],
        instruction:
          'Yarım diz üstü pozisyonda öndeki ayağını duvardan yaklaşık 8–10 cm geriye koy. Topuğunu yerden hiç kaldırmadan dizini ikinci ayak parmağı hizasında duvara değdirip geri çek.',
        breathingCue: 'Dizi öne iterken sakince nefes ver, geri çekilirken nefes al.',
      },
      {
        id: 'sq-glute-bridge',
        name: 'Glute Bridge Aktivasyonu',
        turkishSubtitle: 'Kalça Sıkıştırma & Arka Zincir Uyandırma',
        durationSec: 45,
        targetZones: ['hip', 'back'],
        instruction:
          'Sırt üstü yat, dizler bükülü ve ayaklar kalça genişliğinde olsun. Topuklardan yeri iterek kalçanı omuz-diz çizgisine kaldır, üst noktada 2 saniye kalça kaslarını sıkıp kontrollü in.',
        breathingCue: 'Kalçayı yükseltirken nefes verip kaburgaları kapalı tut; inerken nefes al.',
      },
    ],
  },
  {
    id: 'mob-overhead-shoulder',
    title: 'Omuz, Torasik & Baş Üstü Hazırlık',
    category: 'warmup',
    targetZones: ['shoulder', 'wrist'],
    estimatedMinutes: 7,
    summary:
      'Üst sırt (torasik) uzamasını, kürek kemiği stabilitesini ve baş üstü kilitleme açısını güvenli biçimde açan kapsamlı omuz hazırlık akışı.',
    bestBefore: 'Overhead Squat, Power Snatch, Thruster, Push Press, HSPU ve barfiks çalışmaları öncesi',
    relatedMovementIds: ['overhead-squat', 'thruster', 'power-snatch', 'push-press', 'hspu'],
    drills: [
      {
        id: 'oh-passthrough',
        name: 'PVC / Sopa Pass-Through',
        turkishSubtitle: 'Geniş Tutuşla Omuz Çemberi Açışı',
        durationSec: 45,
        targetZones: ['shoulder'],
        instruction:
          'Hafif bir PVC boru, süpürge sopası veya direnç bandını geniş tutuşla kavra. Dirsekleri bükmeden ve beli çukurlaştırmadan sopayı baş üstünden sırt arkasına geçirip tekrar öne getir.',
        breathingCue: 'Kollar yukarı kalkarken kaburgaları içeride tut, omuz açıldıkça düzenli nefes ver.',
      },
      {
        id: 'oh-open-book',
        name: 'Torasik Açılış (Open Book)',
        turkishSubtitle: 'Yan Yatışta Üst Sırt Rotasyonu',
        durationSec: 60,
        bilateral: true,
        targetZones: ['shoulder', 'back'],
        instruction:
          'Yan yat, üstteki dizini 90° büküp yerde sabitle (gerekirse altına rulo havlu koy). Üstteki kolunu geniş bir yarım daire çizerek diğer tarafa aç ve bakışlarınla elini takip et.',
        breathingCue: 'Göğsü açarken uzun ve derin nefes ver, son noktada 2 saniye bekle.',
      },
      {
        id: 'oh-wall-slide',
        name: 'Duvarda Melek (Wall Slide)',
        turkishSubtitle: 'Kürek Kemiği Yukarı Rotasyon Kontrolü',
        durationSec: 45,
        targetZones: ['shoulder', 'back'],
        instruction:
          'Sırtını, kalçanı ve başının arkasını duvara yasla; bel boşluğunu karnını sıkarak kapat. Dirseklerin ve el bileklerinin arkasını duvara temas ettirerek kollarını W pozisyonundan Y pozisyonuna yavaşça kaydır.',
        breathingCue: 'Kolları yukarı kaydırırken nefes ver ve kaburgaların duvardan ayrılmasına izin verme.',
      },
      {
        id: 'oh-lat-box',
        name: 'Lat & Triseps Kutu Esnemesi',
        turkishSubtitle: 'Kutu / Bench Üzerinde Kanat ve Göğüs Kafesi Açma',
        durationSec: 60,
        targetZones: ['shoulder', 'back'],
        instruction:
          'Bir plyo kutu veya bankın önünde diz çöküp dirseklerini kutunun kenarına yerleştir. Kalçanı topuklarına doğru geri iterken başını kollarının arasından aşağı bırak; avuçlarını omuzlarına yaklaştırarak triseps esnemesini derinleştir.',
        breathingCue: 'Her nefes verişte göğüs kafesini yere doğru biraz daha serbest bırak.',
      },
      {
        id: 'oh-scap-hang',
        name: 'Scapula Push-Up & Aktif Asılma',
        turkishSubtitle: 'Kürek Kemiği Protraksiyon / Depresyon Aktivasyonu',
        durationSec: 45,
        targetZones: ['shoulder', 'wrist'],
        instruction:
          'İlk yarıda yüksek plank pozisyonunda dirsekleri bükmeden kürek kemiklerini birbirine yaklaştırıp güçlüce it (8–10 tekrar). Barfiks barı varsa kalan sürede aktif omuz çekişiyle kontrollü asıl veya plank itişine devam et.',
        breathingCue: 'Kürek kemiklerini iterken güçlü nefes ver, omuzları kulaklardan uzak tut.',
      },
    ],
  },
  {
    id: 'mob-posterior-back',
    title: 'Bel, Hamstring & Arka Zincir Aktivasyonu',
    category: 'warmup',
    targetZones: ['back', 'hip'],
    estimatedMinutes: 6,
    summary:
      'Omurgayı segmenter olarak hareketlendiren, hamstring esnekliğini dinamik biçimde artıran ve kalça menteşesi (hip hinge) mekaniğini uyandıran ısınma.',
    bestBefore: 'Deadlift, RDL, Kettlebell Swing, Clean & Jerk ve ağır çekiş antrenmanları öncesi',
    relatedMovementIds: ['deadlift', 'romanian-deadlift', 'kettlebell-swing', 'clean-and-jerk'],
    drills: [
      {
        id: 'pb-cat-cow',
        name: 'Kedi-İnek (Cat-Cow) Omurga Akışı',
        turkishSubtitle: 'Dört Ayakta Kontrollü Omurga Fleksiyon & Ekstansiyon',
        durationSec: 45,
        targetZones: ['back'],
        instruction:
          'Eller omuzların, dizler kalçanın tam altında olacak şekilde dört ayak pozisyonuna geç. Omurgayı önce kuyruk sokumundan boyna doğru yuvarla, ardından kontrollü şekilde göğsü açarak çukurlaştır.',
        breathingCue: 'Göğsü açarken nefes al, sırtı tavana doğru kamburlaştırırken tamamen nefes ver.',
      },
      {
        id: 'pb-inchworm',
        name: 'Inchworm (Tırtıl Yürüyüşü)',
        turkishSubtitle: 'Dinamik Hamstring Esneme + Plank Geçişi',
        durationSec: 60,
        targetZones: ['back', 'hip', 'shoulder'],
        instruction:
          'Ayakta dik duruşta kalçadan bükülüp ellerini yere değdir. Dizleri mümkün olduğunca düz tutarak ellerinle öne doğru yürüyüp yüksek plank pozisyonuna gel, 1 saniye bekle ve küçük adımlarla geriye dön.',
        breathingCue: 'Ellerle öne yürürken karnı sıkı tut; geri yürüyüp doğrulurken düzenli nefes al.',
      },
      {
        id: 'pb-sl-rdl',
        name: 'Tek Bacak RDL Denge Isınması',
        turkishSubtitle: 'Ekipmansız Tek Ayak Kalça Menteşesi',
        durationSec: 60,
        bilateral: true,
        targetZones: ['hip', 'back'],
        instruction:
          'Tek ayak üzerinde hafif diz bükümüyle dur. Kalçanı geriye iterek gövdeni yere paralel konuma indirirken serbest bacağını geriye doğru uzat; kalça kemiklerini yere paralel tutarak doğrul.',
        breathingCue: 'Öne eğilirken nefes al ve dengeyi kur, topuktan itip kalkarken nefes ver.',
      },
      {
        id: 'pb-good-morning',
        name: 'Band / Kalça Menteşesi Good Morning',
        turkishSubtitle: 'Arka Zincir Yükleme & Nötr Sırt Alıştırması',
        durationSec: 45,
        targetZones: ['back', 'hip'],
        instruction:
          'Ellerini baş arkasına yerleştir veya hafif bir direnç bandını ayaklarının altından boynuna geçir. Sırtını tamamen düz tutarak kalçanı geriye it, hamstringlerde gerginlik hissedince kalçayı sıkıp dikleş.',
        breathingCue: 'Menteşelenirken karnı 360° şişirerek nefes al, doğrulurken kalçayı sıkıp nefes ver.',
      },
      {
        id: 'pb-cobra-child',
        name: 'Kobra → Çocuk Pozu Akışı',
        turkishSubtitle: 'Bel Ekstansiyonundan Derin Sırt Rahatlatmaya Geçiş',
        durationSec: 45,
        targetZones: ['back', 'hip'],
        instruction:
          'Yüzüstü yatıp ellerinden destek alarak göğsünü nazikçe yukarı kaldır (omuzlar geride ve aşağıda), 2 saniye tut. Ardından kalçanı topuklarına indirip kollarını öne uzatarak çocuk pozunda belini uzat.',
        breathingCue: 'Kobrada göğsü açarken nefes al, çocuk pozuna geçerken uzun bir nefesle rahatla.',
      },
    ],
  },
  {
    id: 'mob-wrist-ankle',
    title: 'El Bileği & Ayak Bileği Özel Mobilitesi',
    category: 'joint_care',
    targetZones: ['wrist', 'ankle'],
    estimatedMinutes: 5,
    summary:
      'Front rack tutuşunda bilek rahatlığı, şınav/amut yükünde eklem dayanıklılığı ve squat/ip atlamada esnek ayak bileği için hedefli eklem bakım rutini.',
    bestBefore: 'Front Squat, Clean & Jerk, Push-Up, HSPU ve Double-Under seansları öncesi',
    relatedMovementIds: ['front-squat', 'clean-and-jerk', 'push-up', 'double-under'],
    drills: [
      {
        id: 'wa-quad-wrist',
        name: 'Dört Ayak Bilek Esnetme (Ön/Yan/Ters)',
        turkishSubtitle: 'Çok Yönlü El Bileği Yükleme ve Esnetme',
        durationSec: 60,
        targetZones: ['wrist'],
        instruction:
          'Dört ayak pozisyonunda önce parmaklar öne bakarken gövdeyi nazikçe öne-arkaya yaylandır (20 sn), sonra parmakları yanlara çevirip sağa-sola esne (20 sn), son 20 saniyede parmakları dizlerine çevirip kalçanı hafifçe geriye al.',
        breathingCue: 'Keskin ağrıya çıkmadan yumuşak baskı uygula; her harekette sakin nefes ver.',
      },
      {
        id: 'wa-front-rack',
        name: 'Front Rack Dirsek Yükseltme Esnemesi',
        turkishSubtitle: 'Triseps, Lat ve El Bileği Ön Raf Açışı',
        durationSec: 60,
        bilateral: true,
        targetZones: ['wrist', 'shoulder'],
        instruction:
          'Bir PVC sopa veya boş barı front rack tutuşunda omuz hizasında kavra (ekipman yoksa parmaklarını diğer elinle nazikçe geriye esnet). Dirseğini tavana doğru yükselterek el bileği ve kol altı hattını aç.',
        breathingCue: 'Dirsek yükselirken göğsü dik tut, 3 saniye nefes alıp 4 saniyede ver.',
      },
      {
        id: 'wa-loaded-ankle',
        name: 'Yüklemeli Ayak Bileği Dorsifleksiyonu',
        turkishSubtitle: 'Diz Üzerinden Kontrollü Ayak Bileği Esnetme',
        durationSec: 60,
        bilateral: true,
        targetZones: ['ankle'],
        instruction:
          'Tek dizin yerde olacak şekilde yarım hamle pozisyonu al. Gövde ağırlığını (veya hafif bir kettlebell/plakayı) öndeki dizin üzerine verip topuğu yerden kaldırmadan dizini ayak parmaklarının ilerisine doğru kontrollü it.',
        breathingCue: 'Esnetme noktasında 3 saniye nefes vererek Aşil hattını gevşet, sonra geri gel.',
      },
      {
        id: 'wa-calf-pump',
        name: 'Baldır & Aşil Yavaş Pompa',
        turkishSubtitle: 'Aşağı Bakan Köpek / Duvar Destekli Topuk Pompası',
        durationSec: 45,
        targetZones: ['ankle'],
        instruction:
          'Ellerinle duvardan veya yerden (ters V pozisyonu) destek al. Bir topuğunu yere iyice bastırırken diğer dizini hafifçe bük; yavaş ve kontrollü ritimle sağ-sol topuk değiştirerek baldır ve Aşil tendonunu ısıt.',
        breathingCue: 'Her 2–3 saniyelik topuk baskısında yavaşça nefes ver.',
      },
    ],
  },
  {
    id: 'mob-cooldown-full',
    title: 'Antrenman Sonrası Tam Vücut Soğuma & Nefes',
    category: 'cooldown',
    targetZones: ['full_body', 'hip', 'shoulder', 'back'],
    estimatedMinutes: 8,
    summary:
      'Yüksek nabızlı Metcon veya ağır kuvvet seansı sonrası sinir sistemini parasempatik moda geçiren, nabzı düşüren ve ana kas gruplarını uzatan soğuma akışı.',
    bestBefore: 'Her WOD, koşu/kürek motor seansı veya ağır kuvvet antrenmanı hemen sonrası',
    relatedMovementIds: ['running', 'rowing', 'burpee', 'thruster'],
    drills: [
      {
        id: 'cd-box-breath',
        name: 'Kutu Nefesi (4-4-4-4 Nabız Düşürme)',
        turkishSubtitle: 'Sinir Sistemini Sakinleştiren Ritmik Nefes',
        durationSec: 60,
        targetZones: ['full_body'],
        instruction:
          'Sırt üstü yat veya rahat bir bağdaş pozisyonunda gözlerini kapat. Burundan 4 saniyede derin nefes al, 4 saniye tut, 4 saniyede tamamen ver ve 4 saniye boşlukta bekle. Tüm dakika boyunca ritmi koru.',
        breathingCue: '4 sn al · 4 sn tut · 4 sn ver · 4 sn bekle — omuzları gevşek bırak.',
      },
      {
        id: 'cd-pigeon',
        name: 'Güvercin Pozu (Pigeon Stretch)',
        turkishSubtitle: 'Derin Kalça Dış Rotatör ve Glute Esnemesi',
        durationSec: 90,
        bilateral: true,
        targetZones: ['hip'],
        instruction:
          'Öndeki bacağını kaval kemiği çapraz olacak şekilde önüne al, arkadaki bacağını düz geriye uzat. Kalçanı yere paralel tutarak üst gövdeni ön kollarının üzerine bırak ve kalça dış kasının gevşemesine izin ver.',
        breathingCue: 'Her uzun nefes verişte kalçandaki gerginliği bırak, dizde baskı hissedersen ayağı kendine çek.',
      },
      {
        id: 'cd-chest-open',
        name: 'Kapı / Zemin Göğüs & Omuz Açma',
        turkishSubtitle: 'Pektoral ve Ön Omuz Gevşetme',
        durationSec: 60,
        bilateral: true,
        targetZones: ['shoulder'],
        instruction:
          'Yüzüstü yatarken bir kolunu omuz hizasında yana 90° aç ve diğer elinden destek alarak gövdeni yavaşça açık kol tarafına doğru yuvarla (veya kapı çerçevesinde ön kolunu yaslayıp göğsünü öne geçir).',
        breathingCue: 'Göğüs kafesine doğru sakin nefes al, her nefes verişte ön omzu gevşet.',
      },
      {
        id: 'cd-supine-ham',
        name: 'Yatarak Hamstring Esnetme',
        turkishSubtitle: 'Sırt Üstü Arka Bacak Uzatma',
        durationSec: 60,
        bilateral: true,
        targetZones: ['hip', 'back'],
        instruction:
          'Sırt üstü yat, diğer bacağını yerde düz tut. Çalıştığın bacağını tavana kaldırıp uyluk arkasından veya havlu/bant yardımıyla tut; belini yerden kaldırmadan bacağını nazikçe kendine çek.',
        breathingCue: 'Bacağı çekerken nefes ver, dizin arkasında aşırı gerilme olursa mikro büküm bırak.',
      },
      {
        id: 'cd-supine-twist',
        name: 'Yatarak Bel Rotasyonu (Supine Twist)',
        turkishSubtitle: 'Bel ve Omurga Dekompresyon Dönüşü',
        durationSec: 60,
        bilateral: true,
        targetZones: ['back', 'hip'],
        instruction:
          'Sırt üstü yatarken bir dizini göğsüne çekip diğer elinle karşı tarafa doğru yere yaklaştır. İki omzun da yere yakın kalsın, başını ters yöne çevirerek omurgayı rahatça uzat.',
        breathingCue: 'Karnın yanlarına derin nefes al, her nefeste dizin yerçekimiyle ağırlaşsın.',
      },
      {
        id: 'cd-child-side',
        name: 'Çocuk Pozu & Yan Uzanma',
        turkishSubtitle: 'Lat, Sırt ve Bel Kapanış Esnemesi',
        durationSec: 60,
        targetZones: ['full_body', 'back', 'shoulder'],
        instruction:
          'Dizlerini hafifçe açarak kalçanı topuklarına indir ve kollarını öne uzat (20 sn). Ardından ellerini sağa yürütüp sol yan gövdeyi aç (20 sn), son 20 saniyede sola yürüyerek sağ yan gövdeyi uzat.',
        breathingCue: 'Kaburgaların yanına doğru geniş nefes al, alnını mata bırakarak tamamen gevşe.',
      },
    ],
  },
  {
    id: 'mob-recovery-day',
    title: 'Dinlenme Günü Aktif Toparlanma Akışı',
    category: 'active_recovery',
    targetZones: ['full_body', 'back', 'hip', 'shoulder'],
    estimatedMinutes: 10,
    summary:
      'Haftalık ağır antrenman yükünü boşaltmak, kan dolaşımını hızlandırmak, derin kalça/omurga sertliğini çözmek ve bir sonraki güne taze başlamak için 10 dakikalık toparlanma akışı.',
    bestBefore: 'Dinlenme günleri, sabah açılış rutini veya yoğun bacak/koşu haftalarının akşamı',
    relatedMovementIds: ['back-squat', 'deadlift', 'running', 'assault-bike'],
    drills: [
      {
        id: 'rec-diaphragm',
        name: 'Diyafram Nefesi & Gövde Gevşetme',
        turkishSubtitle: '360° Karın-Kaburga Nefesiyle Açılış',
        durationSec: 60,
        targetZones: ['full_body'],
        instruction:
          'Sırt üstü yat, dizlerini büküp ayak tabanlarını yere yerleştir. Bir elini göğsüne, diğer elini karnına koy; göğüs elin sabit kalırken burundan derin nefesle alt kaburgaları ve karnı genişlet.',
        breathingCue: '4 saniye burundan al, 6–8 saniyede ağızdan ince ve uzun ver.',
      },
      {
        id: 'rec-cat-thread',
        name: 'Kedi-İnek + Torasik İğne İplik (Thread the Needle)',
        turkishSubtitle: 'Üst Sırt ve Omuz Arkası Akıcı Çözülme',
        durationSec: 90,
        bilateral: true,
        targetZones: ['back', 'shoulder'],
        instruction:
          'Dört ayak pozisyonunda 2 yavaş kedi-inek tekrarıyla başla. Ardından bir kolunu diğer kolunun altından geçirip omzunu ve şakağını yere indirerek üst sırtı nazikçe döndür; yarı sürede taraf değiştir.',
        breathingCue: 'Omzunu yere indirirken uzun nefes ver, üst sırtındaki açılmayı hisset.',
      },
      {
        id: 'rec-couch-lunge',
        name: 'Kalça Fleksörü (Couch / Lunge Stretch)',
        turkishSubtitle: 'Ön Kalça ve Quadriceps Derin Uzatma',
        durationSec: 90,
        bilateral: true,
        targetZones: ['hip'],
        instruction:
          'Arka dizinin altına mat/yastık koyarak yarım hamle pozisyonuna geç (isteğe bağlı arka ayağı duvara veya koltuğa yasla). Arka kalçayı sıkıp leğen kemiğini hafifçe öne yuvarlayarak ön kalçayı esnet.',
        breathingCue: 'Beli çukurlaştırmadan göğsü dik tut; 4 sn al, 5 sn ver.',
      },
      {
        id: 'rec-frog',
        name: 'Kurbağa Pozu (Frog Stretch)',
        turkishSubtitle: 'İç Bacak (Adduktor) & Kalça Kapsülü Açma',
        durationSec: 60,
        targetZones: ['hip'],
        instruction:
          'Yumuşak zemin üzerinde dizlerini rahatça yana aç, ayak bileklerin dizlerinle aynı hizada ve ayak içlerin yerde olsun. Ön kollarına yaslanıp kalçanı çok yavaşça geriye doğru kaydırıp küçük nefeslerle bekle.',
        breathingCue: 'Kalçayı geri iterken nefes ver, iç bacaklardaki direnci zorlamadan yumuşat.',
      },
      {
        id: 'rec-bridge-slide',
        name: 'Köprü & Yavaş Hamstring Kaydırma',
        turkishSubtitle: 'Nazik Arka Zincir Dolaşım ve Esneme',
        durationSec: 60,
        targetZones: ['hip', 'back'],
        instruction:
          'Sırt üstü yatıp kalçanı köprü pozisyonuna kaldır. Topukların üzerinde 2–3 küçük adımla öne doğru yürüyerek hamstringleri nazikçe aktive et, ardından kalçayı indirip dizleri göğsüne çekerek dinlendir ve tekrarla.',
        breathingCue: 'Köprüde yürürken kontrollü nefes ver, dizleri çekerken derin nefes al.',
      },
      {
        id: 'rec-legs-wall',
        name: 'Duvar Bacak Kaldırma (Legs Up the Wall)',
        turkishSubtitle: 'Bacak Yorgunluğu Boşaltma & Venöz Toparlanma',
        durationSec: 90,
        targetZones: ['full_body', 'hip', 'back'],
        instruction:
          'Kalçanı duvara yaklaştırıp sırt üstü yat ve bacaklarını duvara yaslayarak yukarı uzat. Kollarını avuçlar tavana bakacak şekilde yanlara aç, çeneni ve omuzlarını serbest bırakıp tamamen dinlen.',
        breathingCue: 'Gözlerini kapat; 5 sn burundan al, 5 sn uzun ve sessizce ver.',
      },
    ],
  },
];
