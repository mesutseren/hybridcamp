# HYBRID CAMP

**Fonksiyonel Antrenman, Kuvvet, Kondisyon, Mobilite & Box Zamanlayıcısı**

HYBRID CAMP; başlangıçtan uzmana 4 kademeli ölçekleme sunan, 40 hareketlik animasyonlu ve hoca videosu destekli kütüphaneye, 10 hazır WOD'a, 4 haftalık yapılandırılmış antrenman programlarına, rehberli **Mobilite & Esneme** akışlarına, Cloudflare R2 / Stream medya katmanlı **Hoca Stüdyosu** (CSV/JSON içe aktarım) araçlarına, profesyonel Box zamanlayıcısına ve 1RM/plaka hesaplayıcısına sahip Türkçe bir fonksiyonel antrenman web uygulamasıdır (PWA).

---

## Özellikler Özeti

- **40 Hareketlik Kütüphane (`W · G · M`):**
  - Ağırlık & Halter (`weightlifting`), Jimnastik & Vücut Ağırlığı (`gymnastics`) ve Kardiyo & Kondisyon (`monostructural`) kategorilerinde 40 temel ve ileri fonksiyonel hareket.
  - Her harekette yerleşik vektör hareket animasyonu (oynat/duraklat ve `0.5x` yavaşlatma), adım adım teknik rehber, koçluk ipuçları, sık yapılan hatalar ve çözümleri, ekipman/hassasiyet (diz, omuz, bel dostu) alternatifleri.
  - **4 Seviye Ölçekleme:** *Başlangıç (LVL 1)*, *Orta (LVL 2)*, *Tecrübeli (LVL 3 · Rx)* ve *Uzman (LVL 4 · Rx+)* için cinsiyete ve `kg`/`lb` birimine göre otomatik uyarlanan ağırlık, tekrar, set ve dinlenme önerileri.
- **Mobilite, Dinamik Isınma & Soğuma Modülü:**
  - Dinamik ısınma, eklem bakımı, antrenman sonrası soğuma ve dinlenme günü aktif toparlanma kategorilerinde 6 rehberli rutin ve 31 hareket (`Squat & Kalça`, `Omuz & Baş Üstü`, `Bel & Arka Zincir`, `El/Ayak Bileği`, `Tam Vücut Soğuma`, `Aktif Toparlanma`).
  - Kategori ve vücut bölgesi filtreleme, ilişkili hareketlere tek tıkla erişim ve tamamlanma sayacı takibi.
  - **Rehberli Mobilite Oynatıcısı:** Büyük puntolu geri sayım saati, hareketler arası otomatik 5 saniye geçiş, çift yönlü (`bilateral`) esnemelerde yarı-süre sesli + görsel taraf değiştirme uyarısı ve tıklanabilir akış listesi.
- **10 Hazır WOD & Özel WOD Oluşturucu:**
  - *The Girls*, *Hero WOD*, *Kuvvet + Metcon*, *EMOM Motoru*, *Tur + Dinlenme* ve *Evde Ekipmansız Tabata* dahil 10 kapsamlı antrenman.
  - Seçili seviyeye ve kayıtlı 1RM verilerine göre ağırlıkların otomatik hesaplanması; ekipman filtreleme ve kendi özel WOD'larını oluşturup kaydetme.
- **4 Haftalık Yapılandırılmış Programlar:**
  - Hafta ve gün bazlı ilerleme takipli 4 haftalık antrenman blokları, seviye uyarlı günlük reçeteler ve tek tıkla Box zamanlayıcısına aktarım.
- **Hoca Stüdyosu & Cloudflare R2 / Stream Medya Katmanı:**
  - **Cloudflare R2 / CDN Otomatik Eşleştirme:** `.env.local` içindeki `VITE_MEDIA_BASE_URL` veya Hoca Stüdyosu taban URL alanı üzerinden tüm hareketleri otomatik olarak `<baseUrl>/<movementId>.mp4` kaynaklarıyla eşleştirme; video henüz yüklenmemişse yerleşik vektör animasyona kesintisiz geri dönüş (`src/config/media.ts`).
  - **Cloudflare Stream, MP4/WebM & YouTube Desteği:** Tekil hareketlere Cloudflare Stream (`iframe.videodelivery.net` / `*.cloudflarestream.com`), doğrudan MP4/WebM/HLS veya YouTube hoca videosu + teknik not ekleme.
  - Excel/Google Sheets uyumlu UTF-8 BOM CSV ve JSON şablonlarıyla toplu yeni hareket ekleme ve mevcut hareketlere toplu video bağlantısı bağlama.
- **Profesyonel Box Zamanlayıcısı:**
  - `For Time`, `AMRAP`, `EMOM`, `Tabata / Interval`, `Tur + Dinlenme` ve `Kuvvet (Set + Dinlenme)` modları.
  - Web Audio API tabanlı 3-2-1 sesli geri sayım, büyük puntolu okunaklı ekran, tur/tekrar sayacı ve antrenman sonunda tek tıkla günlüğe kayıt.
- **1RM & Plaka Hesaplayıcı + Terimler Sözlüğü:**
  - Ağırlık × tekrar üzerinden 1RM tahmini ve %50–%100 antrenman yük tablosu.
  - Olimpik erkek (`20 kg`) / kadın (`15 kg`) barı için görsel plaka yükleme hesabı ve fonksiyonel antrenman terimleri sözlüğü.
- **Antrenman Günlüğü, PR Takibi & PWA:**
  - Tüm WOD skorları, RPE zorluk puanı, Rx/Scaled durumu, 1RM kişisel rekor (PR) geçmişi, program ve mobilite ilerlemesi yerel depolamada (`localStorage`) saklanır.
  - Tek tıkla tam JSON yedekleme / geri yükleme, koyu/açık tema ve çevrimdışı destekli PWA mimarisi.

---

## Yerelde Çalıştırma

### Gereksinimler

- **Node.js** `20+` *(önerilen: Node.js 22 LTS)*
- **npm** `10+`

### Kurulum ve Komutlar

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat (Vite HMR)
npm run dev

# 3. Üretim derlemesini oluştur (TypeScript kontrolü + Vite build -> dist/)
npm run build

# 4. Üretim derlemesini yerelde önizle
npm run preview

# 5. Kod kalite kontrolü (Oxlint)
npm run lint
```

### Proje Yapısı

```text
hybrid-camp/
├── public/                     # PWA manifest, Service Worker ve HYBRID CAMP ikonu
├── templates/
│   ├── hareket_sablonu.csv     # Excel/Google Sheets uyumlu (UTF-8 BOM) toplu hareket şablonu
│   └── hareket_sablonu.json    # Toplu özel hareket + videoOverrides JSON şablonu
└── src/
    ├── config/
    │   ├── brand.ts            # Marka adı (HYBRID CAMP), slogan ve sürüm ayarları
    │   └── media.ts            # Cloudflare R2, Cloudflare Stream, YouTube & MP4 medya çözümleyici
    ├── types/training.ts       # Hareket, Mobilite, WOD, Program, Zamanlayıcı ve Günlük TypeScript tipleri
    ├── data/                   # Hareket kütüphanesi, mobilite rutinleri, hazır WOD'lar, programlar ve sözlük
    ├── components/             # Ekran bileşenleri (WOD, Hareketler, Mobilite, Zamanlayıcı, Hoca Stüdyosu vb.)
    ├── storage/repository.ts   # Repository katmanı (localStorage; buluta geçişe hazır)
    └── utils/                  # Birim dönüşümü, sesli geri sayım ve içe aktarım yardımcıları
```

---

## Yeni Hareket ve Hoca Videosu Ekleme Rehberi

HYBRID CAMP'e hem **uygulama arayüzünden (kod yazmadan)** hem de **doğrudan kaynak koddan** yeni hareket ve hoca videosu ekleyebilirsiniz.

### 1. Uygulama Arayüzünden (Hoca Stüdyosu · Kod Yazmadan)

#### A) Cloudflare R2 / CDN Taban URL ile Otomatik Bağlama
1. Hoca videolarınızı hareket ID'siyle adlandırarak (`back-squat.mp4`, `thruster.mp4` vb.) bir Cloudflare R2 bucket'ına veya CDN dizinine yükleyin.
2. **Hoca Stüdyosu › Toplu Video Eşleştirme** ekranındaki *Cloudflare R2 / CDN Otomatik Video Taban Adresi* alanına (veya `.env.local` içinde `VITE_MEDIA_BASE_URL` değişkenine) taban URL'yi girin.
3. Tüm hareketler otomatik eşleşir; henüz yüklenmemiş dosyalar için uygulama sorunsuz şekilde vektör animasyona geri döner.

#### B) Tekil Hoca Videosu Bağlama
1. **Hareketler** sekmesinden ilgili hareketi açın.
2. Animasyon kutusunun altındaki **Hoca Videosu Slotu › Video Ekle** butonuna tıklayın.
3. Cloudflare Stream bağlantısını, doğrudan `.mp4` / `.webm` / `.m3u8` URL'sini veya YouTube URL'sini (normal, `youtu.be` veya Shorts) ve opsiyonel hoca notunu girip kaydedin.

#### C) Excel / Google Sheets (CSV) ile Toplu Hareket Ekleme
1. [`templates/hareket_sablonu.csv`](templates/hareket_sablonu.csv) dosyasını Excel veya Google Sheets'te açın (UTF-8 BOM kodlamalı olduğu için Türkçe karakterler doğrudan düzgün açılır).
2. Örnek 3 satırı (`devils-press`, `sled-push`, `strict-press`) referans alarak yeni hareket satırlarınızı ekleyin:
   - `modality` sütunu için geçerli değerler: `weightlifting`, `gymnastics`, `monostructural`.
   - `equipment` sütunu için geçerli değerler: `bodyweight`, `barbell`, `dumbbell`, `kettlebell`, `pullup_bar`, `box`, `jump_rope`, `wall_ball`, `rower`, `rings`, `bike`, `rope` (birden fazla ise `|` ile ayırın).
   - Çoklu kas grupları, adımlar (`steps`), ipuçları (`cues`) ve sık hatalar (`faults`) için öğeleri `|` (dikey çizgi) ile ayırın.
3. Dosyayı **CSV (UTF-8)** olarak kaydedin ve HYBRID CAMP içindeki **Hoca Stüdyosu** üzerinden içe aktarın.

#### D) JSON ile Toplu Hareket ve Video Bağlama
1. [`templates/hareket_sablonu.json`](templates/hareket_sablonu.json) şablonunu açın.
2. `movements` dizisine özel hareket tanımlarınızı ekleyin; `videoOverrides` nesnesine mevcut hareket ID'lerini anahtar yaparak toplu `.mp4`, Cloudflare Stream veya YouTube URL'leri tanımlayın:
   ```json
   {
     "videoOverrides": {
       "back-squat": {
         "videoUrl": "https://medya.alanadin.com/videos/back-squat.mp4",
         "coachNote": "45° ön-yan açı · 60 fps sessiz döngü klip",
         "updatedAt": "2026-01-15T09:00:00.000Z"
       }
     }
   }
   ```
3. Düzenlediğiniz JSON dosyasını **Hoca Stüdyosu** ekranından yükleyin.

> **Video Çekim Standardı Özeti:** MP4 (H.264), `720p` veya `1080p`, `30 fps` (halter ve patlayıcı kaldırışlarda `60 fps`), sabit `1:1` veya `16:9` kadraj, `45°` ön-yan çapraz açı ve ana kütüphane gösterimi için `6–10 sn` sessiz döngü klip (`2–3 temiz tekrar`, `1–3 MB`). Dosya adları hareket ID'siyle aynı olmalıdır (`back-squat.mp4`, `clean-and-jerk.mp4` vb.).

### 2. Doğrudan Kod Üzerinden (Kalıcı Kütüphane Güncellemesi)

Tüm kullanıcılara varsayılan olarak gelmesini istediğiniz hareket, mobilite rutini veya videoları doğrudan kod tabanına ekleyebilirsiniz:

- **Yeni kalıcı hareket:** `src/data/movements.ts` (veya `src/data/movementsExpansion.ts`) içindeki diziye `src/types/training.ts` içindeki `Movement` arayüzüne uygun yeni kayıt ekleyin.
- **Yeni mobilite rutini:** `src/data/mobility.ts` içindeki `MOBILITY_ROUTINES` dizisine yeni `MobilityRoutine` kaydı ekleyin.
- **Kalıcı hoca videosu:** İlgili hareketin `media.videoUrl` ve `media.coachNote` alanlarını doldurun veya `.env.local` içinde `VITE_MEDIA_BASE_URL` tanımlayın.
- **Özel vektör animasyon:** `src/components/MovementAnimation.tsx` içindeki animasyon kütüphanesine yeni `animationKey` tanımı ekleyip `media.animationKey` ile eşleştirin.
- **Marka özelleştirme:** Salon adınızı ve sloganınızı `src/config/brand.ts` veya `.env.local` (`VITE_APP_NAME`) üzerinden tek noktadan güncelleyin.

---

## Canlıya Alma Seçenekleri

HYBRID CAMP tamamen statik üretim çıktısı (`dist/`) ürettiği için sunucu bakımı gerektirmeden ücretsiz/düşük maliyetli platformlarda yayınlanabilir.

### 1. Cloudflare Pages *(Önerilen)*
- **Git entegrasyonu:** Cloudflare Dashboard › *Workers & Pages › Create › Pages* üzerinden deponuzu bağlayın:
  - **Build command:** `npm run build`
  - **Build output directory:** `dist`
- **Doğrudan CLI ile yayın:**
  ```bash
  npm run build
  npx wrangler pages deploy dist --project-name hybrid-camp
  ```
- **Video barındırma ipucu:** Hoca `.mp4` dosyalarını **Cloudflare R2** bucket'ına yükleyip özel alan adı (`https://medya.alanadin.com/videos`) bağlayarak çıkış (egress) ücreti olmadan veya **Cloudflare Stream** ile uyarlanabilir akış üzerinden yayın alabilirsiniz.

### 2. Vercel
- GitHub deponuzu Vercel'e aktarın (Vite otomatik algılanır: `npm run build` → `dist`) veya CLI ile yayınlayın:
  ```bash
  npm run build
  npx vercel --prod
  ```

### 3. GitHub Pages
1. `vite.config.ts` içine depo adını `base` olarak ekleyin:
   ```ts
   export default defineConfig({
     base: '/hybrid-camp/',
     plugins: [react()],
   });
   ```
2. `npm run build` çıktısını (`dist/`) GitHub Actions `actions/deploy-pages` iş akışıyla yayınlayın.

---

## Mobil Uygulama Paketleme (Capacitor ile iOS & Android)

HYBRID CAMP mobil-öncelikli arayüzü, PWA desteği ve saf istemci mimarisi sayesinde **Capacitor** ile doğrudan App Store ve Google Play uygulamasına dönüştürülebilir:

```bash
# 1. Capacitor çekirdeğini ve CLI aracını kur
npm install @capacitor/core @capacitor/cli

# 2. Projeyi başlat (üretim çıktı klasörü: dist)
npx cap init "HYBRID CAMP" com.hybridcamp.app --web-dir dist

# 3. Web derlemesini al
npm run build

# 4. iOS ve Android yerel projelerini ekle
npm install @capacitor/ios @capacitor/android
npx cap add ios
npx cap add android

# 5. Web derlemesini yerel projelere eşitle
npx cap sync

# 6. Xcode veya Android Studio'da aç
npx cap open ios
npx cap open android
```

### Mağaza Yayını İçin Önerilen Yerel Eklentiler

- **Ekranı Açık Tutma:** Zamanlayıcı ve mobilite oynatıcısı çalışırken ekranın kapanmaması için `@capacitor-community/keep-awake`.
- **Dokunsal Geri Bildirim:** 3-2-1 geri sayım, yarı-süre taraf değişimi ve tur geçişleri için `@capacitor/haptics`.
- **Durum Çubuğu Uyumu:** Koyu/açık tema ile uyumlu üst çubuk için `@capacitor/status-bar`.
- **Bulut Senkronizasyonu (İleri Aşama):** `src/storage/repository.ts` dosyası Repository kalıbıyla ayrılmıştır; ileride kullanıcı girişi ve cihazlar arası senkronizasyon eklemek için aynı metot imzalarını koruyarak Supabase, PostgreSQL veya Cloudflare D1 istemcisine geçiş yapabilirsiniz.
