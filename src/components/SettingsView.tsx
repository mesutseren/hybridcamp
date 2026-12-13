import React, { useEffect, useRef, useState } from 'react';
import {
  Bluetooth,
  BluetoothOff,
  CheckCircle2,
  DownloadCloud,
  Flame,
  HeartPulse,
  Lock,
  Plus,
  Route,
  Settings,
  Share2,
  Trash2,
  Upload,
  User,
  Wind,
} from 'lucide-react';
import { LEVEL_META } from '../types/training';
import type {
  Level,
  PersonalBiometricEntry,
  UserPreferences,
  WorkoutLogEntry,
} from '../types/training';
import {
  connectBleHeartRateMonitor,
  getHeartRateZone,
  isWebBluetoothSupported,
  parseWearableXmlFile,
} from '../utils/bluetoothHr';
import type { BleHeartRateConnection } from '../utils/bluetoothHr';
import { shareOrDownloadStravaCard } from '../utils/shareCard';

interface SettingsViewProps {
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  biometrics: PersonalBiometricEntry[];
  onSaveBiometric: (entry: PersonalBiometricEntry) => void;
  onDeleteBiometric: (id: string) => void;
  onClearBiometrics: () => void;
  recentLogs: WorkoutLogEntry[];
}

const LEVELS: Level[] = ['beginner', 'intermediate', 'experienced', 'expert'];

export const SettingsView: React.FC<SettingsViewProps> = ({
  preferences,
  onUpdatePreferences,
  biometrics,
  onSaveBiometric,
  onDeleteBiometric,
  onClearBiometrics,
  recentLogs,
}) => {
  // Kişisel profil taslakları + JSON yedek geri yükleme senkronu
  const [nameDraft, setNameDraft] = useState(preferences.athleteName ?? '');
  const [maxHrDraft, setMaxHrDraft] = useState(String(preferences.maxHr ?? 190));
  const [prevAthleteName, setPrevAthleteName] = useState(preferences.athleteName ?? '');
  const [prevMaxHr, setPrevMaxHr] = useState(preferences.maxHr ?? 190);
  const [profileSavedMsg, setProfileSavedMsg] = useState<string | null>(null);

  if ((preferences.athleteName ?? '') !== prevAthleteName) {
    setPrevAthleteName(preferences.athleteName ?? '');
    setNameDraft(preferences.athleteName ?? '');
  }
  if ((preferences.maxHr ?? 190) !== prevMaxHr) {
    setPrevMaxHr(preferences.maxHr ?? 190);
    setMaxHrDraft(String(preferences.maxHr ?? 190));
  }

  // Salonda Çevrimdışı Hazırla durumu
  const [offlinePreparing, setOfflinePreparing] = useState(false);
  const [offlineStatus, setOfflineStatus] = useState<{ ok: boolean; text: string } | null>(null);

  // Canlı BLE Nabız Kemeri durumu
  const bleSupported = isWebBluetoothSupported();
  const bleConnRef = useRef<BleHeartRateConnection | null>(null);
  const bleStartMsRef = useRef<number>(0);
  const [bleDeviceName, setBleDeviceName] = useState<string | null>(null);
  const [bleError, setBleError] = useState<string | null>(null);
  const [liveBpm, setLiveBpm] = useState<number | null>(null);
  const [bleSamples, setBleSamples] = useState<number[]>([]);

  // Kişisel sensör manuel / içe aktarım formu
  const [entryTitle, setEntryTitle] = useState(recentLogs[0]?.workoutTitle ?? 'Günün Antrenmanı');
  const [durationMin, setDurationMin] = useState('');
  const [avgHr, setAvgHr] = useState('');
  const [maxHrInput, setMaxHrInput] = useState('');
  const [breathScore, setBreathScore] = useState('7');
  const [calories, setCalories] = useState('');
  const [distanceKm, setDistanceKm] = useState('');
  const [scoreSummary, setScoreSummary] = useState(recentLogs[0]?.score ?? '');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Strava tarzı paylaşım ayarları
  const [shareAspect, setShareAspect] = useState<'story' | 'square'>('story');
  const [includeHr, setIncludeHr] = useState(true);
  const [includeCalories, setIncludeCalories] = useState(true);
  const [includeDistance, setIncludeDistance] = useState(true);
  const [includeBreath, setIncludeBreath] = useState(true);
  const [includeAthleteName, setIncludeAthleteName] = useState(true);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  // Unmount'ta açık BLE bağlantısını kapat
  useEffect(() => {
    return () => {
      bleConnRef.current?.disconnect();
      bleConnRef.current = null;
    };
  }, []);

  const userMaxHr = preferences.maxHr ?? 190;
  const liveZone = liveBpm ? getHeartRateZone(liveBpm, userMaxHr) : null;
  const bleAvgHr =
    bleSamples.length > 0
      ? Math.round(bleSamples.reduce((acc, v) => acc + v, 0) / bleSamples.length)
      : null;
  const blePeakHr = bleSamples.length > 0 ? Math.max(...bleSamples) : null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedMaxHr = Number(maxHrDraft);
    const safeMaxHr =
      Number.isFinite(parsedMaxHr) && parsedMaxHr >= 120 && parsedMaxHr <= 230
        ? Math.round(parsedMaxHr)
        : 190;
    onUpdatePreferences({
      athleteName: nameDraft.trim() || undefined,
      maxHr: safeMaxHr,
    });
    setMaxHrDraft(String(safeMaxHr));
    setProfileSavedMsg('Profil tercihleri yalnızca bu cihaza kaydedildi.');
    window.setTimeout(() => setProfileSavedMsg(null), 2600);
  };

  const handleConnectBle = async () => {
    setBleError(null);
    try {
      const conn = await connectBleHeartRateMonitor(
        (bpm) => {
          setLiveBpm(bpm);
          setBleSamples((prev) => [...prev.slice(-7199), bpm]);
        },
        () => {
          bleConnRef.current = null;
          setBleDeviceName(null);
        }
      );
      bleConnRef.current = conn;
      bleStartMsRef.current = Date.now();
      setBleSamples([]);
      setBleDeviceName(conn.deviceName);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Bluetooth bağlantısı başlatılamadı.';
      setBleError(msg);
    }
  };

  const handleDisconnectBle = () => {
    bleConnRef.current?.disconnect();
    bleConnRef.current = null;
    setBleDeviceName(null);
  };

  const handleTransferBleToForm = () => {
    if (bleAvgHr) setAvgHr(String(bleAvgHr));
    if (blePeakHr) setMaxHrInput(String(blePeakHr));
    if (bleStartMsRef.current > 0) {
      const mins = Math.max(1, Math.round((Date.now() - bleStartMsRef.current) / 60000));
      setDurationMin(String(mins));
    }
    setImportFeedback('Canlı nabız seansı forma aktarıldı; istersen kalori/mesafe ekleyip kaydet.');
    window.setTimeout(() => setImportFeedback(null), 3500);
  };

  const handleImportWearableFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setImportFeedback('Dosya boyutu 5 MB sınırını aşıyor.');
      return;
    }
    try {
      const text = await file.text();
      const parsed = parseWearableXmlFile(text, file.name);
      const entry: PersonalBiometricEntry = {
        id: `bio-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date: parsed.date,
        title: parsed.title,
        durationMin: parsed.durationMin,
        avgHr: parsed.avgHr,
        maxHr: parsed.maxHr,
        calories: parsed.calories,
        distanceKm: parsed.distanceKm,
        source: 'gpx_tcx_import',
        deviceName: file.name.toLowerCase().endsWith('.tcx') ? 'TCX Saat Verisi' : 'GPX Saat Verisi',
      };
      onSaveBiometric(entry);
      setImportFeedback(
        `"${parsed.title}" başarıyla içe aktarıldı (${parsed.avgHr ? `${parsed.avgHr} bpm` : 'özet veri'} — yalnızca bu cihazda).`
      );
      window.setTimeout(() => setImportFeedback(null), 4000);
    } catch (err) {
      setImportFeedback(err instanceof Error ? err.message : 'GPX/TCX dosyası okunamadı.');
    }
  };

  const handleSaveManualEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const parseOptNum = (raw: string, min: number, max: number): number | undefined => {
      if (!raw.trim()) return undefined;
      const n = Number(raw.replace(',', '.'));
      if (!Number.isFinite(n) || n < min || n > max) return undefined;
      return n;
    };

    const entry: PersonalBiometricEntry = {
      id: `bio-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toISOString(),
      title: entryTitle.trim() || 'Kişisel Antrenman Özeti',
      durationMin: parseOptNum(durationMin, 1, 600),
      avgHr: parseOptNum(avgHr, 40, 230),
      maxHr: parseOptNum(maxHrInput, 40, 240),
      breathScore: parseOptNum(breathScore, 1, 10),
      calories: parseOptNum(calories, 1, 10000),
      distanceKm: parseOptNum(distanceKm, 0.05, 250),
      scoreSummary: scoreSummary.trim() || undefined,
      source: bleDeviceName ? 'bluetooth_hr' : 'manual',
      deviceName: bleDeviceName ?? undefined,
    };

    onSaveBiometric(entry);
    setImportFeedback('Kişisel ölçüm yalnızca senin cihazına kaydedildi.');
    window.setTimeout(() => setImportFeedback(null), 3000);
  };

  const handleClearShareFeedback = () => {
    window.setTimeout(() => setShareFeedback(null), 3200);
  };

  const handlePrepareOffline = async () => {
    setOfflinePreparing(true);
    setOfflineStatus(null);
    try {
      // 1) Aktif Service Worker varsa MessageChannel üzerinden tüm bundle'ı önbellekle
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        const worker = reg?.active || navigator.serviceWorker.controller;
        if (worker) {
          const result = await new Promise<{ ok: boolean; cachedCount: number; total: number } | null>(
            (resolve) => {
              const channel = new MessageChannel();
              const timer = window.setTimeout(() => resolve(null), 12000);
              channel.port1.onmessage = (msgEvent) => {
                window.clearTimeout(timer);
                resolve(msgEvent.data ?? null);
              };
              worker.postMessage({ type: 'PRECACHE_ALL' }, [channel.port2]);
            }
          );
          if (result && result.ok) {
            setOfflineStatus({
              ok: true,
              text: `Salonda Çevrimdışı Kullanıma Hazır (${result.cachedCount}/${result.total} dosya önbellekte).`,
            });
            return;
          }
        }
      }

      // 2) Fallback: Doğrudan tarayıcı Cache API ile precache-manifest.json dosyalarını indir
      if ('caches' in window) {
        const manifestRes = await fetch('./precache-manifest.json', { cache: 'no-store' });
        if (!manifestRes.ok) {
          throw new Error('Çevrimdışı paket listesi alınamadı.');
        }
        const data = (await manifestRes.json()) as { version?: string; files?: string[] };
        const files = Array.isArray(data.files) ? data.files : [];
        const cacheName = `hybrid-camp-${data.version || 'offline'}`;
        const cache = await caches.open(cacheName);
        let okCount = 0;
        for (const f of files) {
          try {
            const res = await fetch(f, { cache: 'no-cache' });
            if (res.ok) {
              await cache.put(f, res);
              okCount += 1;
            }
          } catch {
            // Tek dosya hatası diğerlerini durdurmasın
          }
        }
        if (okCount === 0) throw new Error('Dosyalar önbelleğe yazılamadı.');
        setOfflineStatus({
          ok: true,
          text: `Salonda Çevrimdışı Kullanıma Hazır (${okCount}/${files.length} dosya önbellekte).`,
        });
        return;
      }

      throw new Error('Bu tarayıcı çevrimdışı önbellek (Cache API) desteklemiyor.');
    } catch (err) {
      setOfflineStatus({
        ok: false,
        text: err instanceof Error ? err.message : 'Çevrimdışı hazırlık başarısız oldu.',
      });
    } finally {
      setOfflinePreparing(false);
    }
  };

  const handleShareEntry = async (entry: PersonalBiometricEntry) => {
    const metrics: { label: string; value: string; accent?: string }[] = [];
    if (entry.durationMin) {
      metrics.push({ label: 'Süre', value: `${entry.durationMin} dk` });
    }
    if (includeHr && (entry.avgHr || entry.maxHr)) {
      const hrText =
        entry.avgHr && entry.maxHr
          ? `${entry.avgHr} / ${entry.maxHr} bpm`
          : `${entry.avgHr ?? entry.maxHr} bpm`;
      metrics.push({ label: 'Ort / Maks Nabız', value: hrText, accent: '#EF4444' });
    }
    if (includeCalories && entry.calories) {
      metrics.push({ label: 'Kalori', value: `${Math.round(entry.calories)} kcal`, accent: '#F97316' });
    }
    if (includeDistance && entry.distanceKm) {
      metrics.push({ label: 'Mesafe', value: `${entry.distanceKm} km`, accent: '#38BDF8' });
    }
    if (includeBreath && entry.breathScore) {
      metrics.push({ label: 'Nefes / Efor', value: `${entry.breathScore} / 10`, accent: '#22C55E' });
    }

    const primaryMetricLabel = entry.scoreSummary
      ? 'Antrenman Skoru'
      : entry.durationMin
        ? 'Toplam Süre'
        : entry.avgHr
          ? 'Ortalama Nabız'
          : 'Tamamlandı';
    const primaryMetricValue =
      entry.scoreSummary ||
      (entry.durationMin ? `${entry.durationMin} DK` : entry.avgHr ? `${entry.avgHr} BPM` : 'HYBRID CAMP');

    const hrZoneInfo =
      includeHr && entry.avgHr ? getHeartRateZone(entry.avgHr, userMaxHr) : undefined;

    const result = await shareOrDownloadStravaCard({
      aspect: shareAspect,
      title: entry.title,
      date: entry.date,
      athleteName: includeAthleteName ? preferences.athleteName : undefined,
      primaryMetricLabel,
      primaryMetricValue,
      metrics,
      hrZoneInfo,
    });

    if (result.status === 'shared') {
      setShareFeedback('Paylaşım ekranı açıldı.');
    } else if (result.status === 'downloaded') {
      setShareFeedback(
        `${shareAspect === 'story' ? '9:16 Hikaye' : '1:1 Kare'} paylaşım kartı PNG olarak indirildi.`
      );
    } else if (result.status === 'unsupported') {
      setShareFeedback('Bu tarayıcı görsel kart oluşturmayı desteklemiyor.');
    }
    handleClearShareFeedback();
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Settings size={26} style={{ verticalAlign: 'middle', marginRight: 8 }} />
            Ayarlar &amp; Kişisel Sensörlerim
          </h1>
          <p className="page-subtitle">
            Üyelik veya şifre gerekmeden hızlı profil ayarları, akıllı saat / göğüs kemeri verileri ve Strava tarzı tek ekran paylaşım kartı.
          </p>
        </div>
      </div>

      {/* Kesin Gizlilik Garantisi */}
      <div
        className="surface"
        style={{
          padding: '14px 18px',
          borderColor: 'color-mix(in srgb, var(--work) 40%, transparent)',
          background: 'color-mix(in srgb, var(--work) 8%, var(--bg-surface))',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <Lock size={20} style={{ color: 'var(--work)', flexShrink: 0, marginTop: 2 }} />
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
            %100 Cihaz İçi Gizlilik Garantisi
          </div>
          <p className="text-xs muted" style={{ marginTop: 4, lineHeight: 1.5 }}>
            Nabız, nefes, kalori, mesafe ve sensör kayıtların <strong>yalnızca kendi telefonunda/tarayıcında</strong> tutulur. Hiçbir sunucuya, bize veya antrenöre gönderilmez. Sadece sen istersen tek ekran görsel kart olarak paylaşabilirsin.
          </p>
        </div>
      </div>

      {/* Salonda Çevrimdışı Kullanıma Hazırla */}
      <section className="surface stack" style={{ padding: 20 }}>
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>
              Salonda Çevrimdışı Kullanıma Hazırla
            </h2>
            <p className="text-xs muted" style={{ marginTop: 4 }}>
              Tüm ekranları, 40 hareket çizimini, programları ve sayaç modüllerini (~500 kB, videolar hariç) tek dokunuşla telefona indir; uçak modunda bile sorunsuz aç.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={offlinePreparing}
            onClick={() => void handlePrepareOffline()}
          >
            <DownloadCloud size={15} />
            {offlinePreparing ? 'İndiriliyor...' : 'Tüm Uygulamayı Çevrimdışı Hazırla'}
          </button>
        </div>

        {offlineStatus && (
          <div
            className={`tag ${offlineStatus.ok ? 'tag-work' : 'tag-danger'}`}
            style={{ alignSelf: 'flex-start', padding: '6px 12px' }}
            role="status"
          >
            {offlineStatus.ok && <CheckCircle2 size={14} />}
            <span>{offlineStatus.text}</span>
          </div>
        )}
      </section>

      {/* 1. Kolay Giriş — Kişisel Profil & Tercihler */}
      <section className="surface stack" style={{ padding: 20 }}>
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <User size={18} style={{ color: 'var(--accent)' }} />
            <h2 className="section-title" style={{ margin: 0 }}>Hızlı Profil &amp; Uygulama Tercihleri</h2>
          </div>
          <span className="tag">Şifresiz · Cihaz İçi</span>
        </div>

        <form onSubmit={handleSaveProfile} className="stack">
          <div className="studio-url-grid">
            <div className="field">
              <label className="field-label" htmlFor="settings-athlete-name">
                Sporcu Adı (İsteğe bağlı — Paylaşım kartı için)
              </label>
              <input
                id="settings-athlete-name"
                type="text"
                className="input"
                maxLength={40}
                placeholder="Örn. Mesut Ş."
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="settings-max-hr">
                Maksimum Nabız (HR Bölgeleri · bpm)
              </label>
              <input
                id="settings-max-hr"
                type="number"
                className="input"
                min={120}
                max={230}
                value={maxHrDraft}
                onChange={(e) => setMaxHrDraft(e.target.value)}
              />
            </div>

            <div className="field" style={{ justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                Kaydet
              </button>
            </div>
          </div>
          {profileSavedMsg && <div className="text-xs" style={{ color: 'var(--work)' }}>{profileSavedMsg}</div>}
        </form>

        <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`chip ${preferences.level === lvl ? 'active' : ''}`}
              onClick={() => onUpdatePreferences({ level: lvl })}
            >
              L{LEVEL_META[lvl].order} · {LEVEL_META[lvl].label}
            </button>
          ))}
          <button
            type="button"
            className="chip"
            onClick={() => onUpdatePreferences({ unit: preferences.unit === 'kg' ? 'lb' : 'kg' })}
          >
            Birim: {preferences.unit.toUpperCase()}
          </button>
          <button
            type="button"
            className="chip"
            onClick={() =>
              onUpdatePreferences({ gender: preferences.gender === 'male' ? 'female' : 'male' })
            }
          >
            Profil: {preferences.gender === 'male' ? 'Erkek' : 'Kadın'}
          </button>
          <button
            type="button"
            className="chip"
            onClick={() =>
              onUpdatePreferences({ theme: preferences.theme === 'dark' ? 'light' : 'dark' })
            }
          >
            Tema: {preferences.theme === 'dark' ? 'Koyu Box' : 'Açık Tebeşir'}
          </button>
          <button
            type="button"
            className="chip"
            onClick={() => onUpdatePreferences({ soundEnabled: !preferences.soundEnabled })}
          >
            Ses: {preferences.soundEnabled ? 'Açık' : 'Kapalı'}
          </button>
        </div>
      </section>

      {/* 2. Akıllı Saat / Göğüs Kemeri (BLE) + GPX/TCX + Hızlı Kişisel Veri Girişi */}
      <section className="surface stack" style={{ padding: 20 }}>
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <HeartPulse size={18} style={{ color: '#EF4444' }} />
            <h2 className="section-title" style={{ margin: 0 }}>
              Göğüs Kemeri / Akıllı Saat Verileri
            </h2>
          </div>

          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            {bleSupported ? (
              bleDeviceName ? (
                <button type="button" className="btn btn-danger btn-sm" onClick={handleDisconnectBle}>
                  <BluetoothOff size={15} />
                  Bağlantıyı Kes ({bleDeviceName})
                </button>
              ) : (
                <button type="button" className="btn btn-primary btn-sm" onClick={handleConnectBle}>
                  <Bluetooth size={15} />
                  BLE Nabız Kemeri Bağla
                </button>
              )
            ) : (
              <span className="tag" title="iOS Safari Web Bluetooth kısıtı nedeniyle GPX/TCX yükleme veya hızlı giriş kullanılabilir.">
                BLE: Chrome/Android Destekler · GPX/TCX Aktif
              </span>
            )}

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} />
              GPX / TCX Saat Dosyası Yükle
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".gpx,.tcx,.xml"
              onChange={handleImportWearableFile}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {bleError && (
          <div className="text-xs" style={{ color: 'var(--danger)' }}>
            {bleError}
          </div>
        )}

        {/* Canlı BLE Gösterge Paneli */}
        {(bleDeviceName || liveBpm !== null) && (
          <div
            className="surface"
            style={{
              padding: 16,
              background: 'var(--bg-elevated)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <div className="row" style={{ gap: 14, alignItems: 'baseline' }}>
              <span
                className="font-mono"
                style={{
                  fontSize: '2.4rem',
                  fontWeight: 800,
                  color: liveZone?.color ?? '#EF4444',
                }}
              >
                {liveBpm ?? '--'}
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  BPM · {liveZone?.label ?? 'Sinyal bekleniyor'}
                </div>
                <div className="text-xs muted">
                  {bleAvgHr ? `Seans Ort: ${bleAvgHr} bpm · Maks: ${blePeakHr} bpm` : 'Polar, Garmin HRM, Wahoo vb. canlı veri'}
                </div>
              </div>
            </div>

            {bleAvgHr && (
              <button type="button" className="btn btn-work btn-sm" onClick={handleTransferBleToForm}>
                Seansı Aşağıdaki Forma Aktar
              </button>
            )}
          </div>
        )}

        {/* Hızlı Kişisel Veri Giriş Formu */}
        <form onSubmit={handleSaveManualEntry} className="stack">
          <div className="pace-grid">
            <div className="field">
              <label className="field-label" htmlFor="bio-title">Antrenman / WOD Adı</label>
              <input
                id="bio-title"
                type="text"
                className="input"
                value={entryTitle}
                onChange={(e) => setEntryTitle(e.target.value)}
                placeholder="Örn. Fran · Sabah Koşusu"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-score">Skor / Özet (İsteğe bağlı)</label>
              <input
                id="bio-score"
                type="text"
                className="input"
                value={scoreSummary}
                onChange={(e) => setScoreSummary(e.target.value)}
                placeholder="Örn. 07:45 veya 6 Tur + 12"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-duration">Süre (dk)</label>
              <input
                id="bio-duration"
                type="number"
                className="input"
                min={1}
                max={600}
                value={durationMin}
                onChange={(e) => setDurationMin(e.target.value)}
                placeholder="Örn. 38"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-avg-hr">Ort. Nabız (bpm)</label>
              <input
                id="bio-avg-hr"
                type="number"
                className="input"
                min={40}
                max={230}
                value={avgHr}
                onChange={(e) => setAvgHr(e.target.value)}
                placeholder="Örn. 154"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-max-hr">Maks. Nabız (bpm)</label>
              <input
                id="bio-max-hr"
                type="number"
                className="input"
                min={40}
                max={240}
                value={maxHrInput}
                onChange={(e) => setMaxHrInput(e.target.value)}
                placeholder="Örn. 181"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-calories">Kalori (kcal)</label>
              <input
                id="bio-calories"
                type="number"
                className="input"
                min={1}
                max={10000}
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="Örn. 420"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-distance">Mesafe (km)</label>
              <input
                id="bio-distance"
                type="number"
                step="0.01"
                className="input"
                min={0.05}
                max={250}
                value={distanceKm}
                onChange={(e) => setDistanceKm(e.target.value)}
                placeholder="Örn. 3.2"
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="bio-breath">Nefes / Efor Hissi (1-10)</label>
              <input
                id="bio-breath"
                type="number"
                className="input"
                min={1}
                max={10}
                value={breathScore}
                onChange={(e) => setBreathScore(e.target.value)}
              />
            </div>
          </div>

          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <span className="text-xs muted">
              Garmin, Apple Watch, Polar veya Strava dışa aktarımlarından GPX/TCX yükleyebilir ya da saat ekranındaki özeti 5 saniyede girebilirsin.
            </span>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              Kişisel Bölümüme Kaydet
            </button>
          </div>
          {importFeedback && (
            <div className="text-xs" style={{ color: 'var(--work)' }}>
              {importFeedback}
            </div>
          )}
        </form>
      </section>

      {/* 3. Kişisel Ölçümlerim & Strava Tarzı Tek Ekran Paylaşım Kartı */}
      <section className="surface stack" style={{ padding: 20 }}>
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 className="section-title" style={{ margin: 0 }}>
              Kişisel Ölçümlerim &amp; Tek Ekran Paylaşım Kartı
            </h2>
            <p className="text-xs muted" style={{ marginTop: 4 }}>
              Paylaşım kartında hangi verilerin görüneceğini seç; tek tıkla 9:16 Hikaye veya 1:1 Kare görsel üret.
            </p>
          </div>

          {biometrics.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                if (window.confirm('Bu cihazdaki tüm kişisel sensör ölçümleri silinsin mi?')) {
                  onClearBiometrics();
                }
              }}
            >
              <Trash2 size={14} />
              Tümünü Temizle
            </button>
          )}
        </div>

        {/* Kart Formatı & Alan Seçicileri */}
        <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className={`chip ${shareAspect === 'story' ? 'active' : ''}`}
            onClick={() => setShareAspect('story')}
          >
            9:16 Hikaye (Story)
          </button>
          <button
            type="button"
            className={`chip ${shareAspect === 'square' ? 'active' : ''}`}
            onClick={() => setShareAspect('square')}
          >
            1:1 Kare Post
          </button>
          <button
            type="button"
            className={`chip ${includeHr ? 'active' : ''}`}
            onClick={() => setIncludeHr((v) => !v)}
          >
            Nabız
          </button>
          <button
            type="button"
            className={`chip ${includeCalories ? 'active' : ''}`}
            onClick={() => setIncludeCalories((v) => !v)}
          >
            Kalori
          </button>
          <button
            type="button"
            className={`chip ${includeDistance ? 'active' : ''}`}
            onClick={() => setIncludeDistance((v) => !v)}
          >
            Mesafe
          </button>
          <button
            type="button"
            className={`chip ${includeBreath ? 'active' : ''}`}
            onClick={() => setIncludeBreath((v) => !v)}
          >
            Nefes
          </button>
          <button
            type="button"
            className={`chip ${includeAthleteName ? 'active' : ''}`}
            onClick={() => setIncludeAthleteName((v) => !v)}
          >
            İsim
          </button>
        </div>

        {shareFeedback && (
          <div className="text-xs" style={{ color: 'var(--work)' }}>
            {shareFeedback}
          </div>
        )}

        {biometrics.length === 0 ? (
          <div
            className="surface"
            style={{
              padding: 20,
              textAlign: 'center',
              background: 'var(--bg-elevated)',
            }}
          >
            <div className="muted" style={{ fontSize: '0.9rem' }}>
              Henüz kişisel sensör kaydın yok. Yukarıdan BLE nabız kemeri bağlayabilir, GPX/TCX yükleyebilir veya antrenman özetini ekleyip tek tıkla Strava tarzı paylaşım kartı oluşturabilirsin.
            </div>
          </div>
        ) : (
          <div className="stack" style={{ gap: 10 }}>
            {biometrics.map((item) => {
              const zone = item.avgHr ? getHeartRateZone(item.avgHr, userMaxHr) : null;
              return (
                <article
                  key={item.id}
                  className="surface"
                  style={{
                    padding: 14,
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{item.title}</div>
                      <div className="text-xs muted">
                        {new Date(item.date).toLocaleDateString('tr-TR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                        {item.durationMin ? ` · ${item.durationMin} dk` : ''}
                        {item.scoreSummary ? ` · Skor: ${item.scoreSummary}` : ''}
                        {item.deviceName ? ` · ${item.deviceName}` : ''}
                      </div>
                    </div>

                    <div className="row" style={{ gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleShareEntry(item)}
                      >
                        <Share2 size={14} />
                        Paylaşım Kartı
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label="Ölçümü sil"
                        onClick={() => onDeleteBiometric(item.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
                    {item.avgHr && (
                      <span className="tag" style={{ borderColor: zone?.color }}>
                        <HeartPulse size={13} style={{ color: zone?.color }} />
                        {item.avgHr}
                        {item.maxHr ? `/${item.maxHr}` : ''} bpm ({zone?.label})
                      </span>
                    )}
                    {item.calories && (
                      <span className="tag">
                        <Flame size={13} style={{ color: '#F97316' }} />
                        {Math.round(item.calories)} kcal
                      </span>
                    )}
                    {item.distanceKm && (
                      <span className="tag">
                        <Route size={13} style={{ color: '#38BDF8' }} />
                        {item.distanceKm} km
                      </span>
                    )}
                    {item.breathScore && (
                      <span className="tag">
                        <Wind size={13} style={{ color: '#22C55E' }} />
                        Nefes {item.breathScore}/10
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
