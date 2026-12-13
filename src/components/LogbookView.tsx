import React, { useMemo, useRef, useState } from 'react';
import {
  Trophy,
  Download,
  Upload,
  Trash2,
  Plus,
  Calendar,
  Activity,
  Flame,
  Share2,
} from 'lucide-react';
import { MOVEMENTS } from '../data/movements';
import { FORMAT_LABELS, LEVEL_META } from '../types/training';
import type {
  Movement,
  PersonalRecord,
  UserPreferences,
  WorkoutLogEntry,
} from '../types/training';
import { storageRepository } from '../storage/repository';
import { formatWeightValue, kgToLb, lbToKg } from '../utils/units';
import {
  shareOrDownloadPrCard,
  shareOrDownloadStravaCard,
  shareOrDownloadWorkoutCard,
} from '../utils/shareCard';

interface LogbookViewProps {
  allMovements?: Movement[];
  preferences: UserPreferences;
  logs: WorkoutLogEntry[];
  personalRecords: Record<string, PersonalRecord>;
  onSavePersonalRecord: (movementId: string, oneRepMaxKg: number, note?: string) => void;
  onDeleteLog: (id: string) => void;
  onAddManualLog: (entry: Omit<WorkoutLogEntry, 'id'>) => boolean | void;
  onRetryPersistLogs?: () => boolean;
  onImportComplete: () => void;
}

export const LogbookView: React.FC<LogbookViewProps> = ({
  allMovements = MOVEMENTS,
  preferences,
  logs,
  personalRecords,
  onSavePersonalRecord,
  onDeleteLog,
  onAddManualLog,
  onRetryPersistLogs,
  onImportComplete,
}) => {
  const [editingPrId, setEditingPrId] = useState<string | null>(null);
  const [prValueInput, setPrValueInput] = useState('');
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualScore, setManualScore] = useState('');
  const [manualRpe, setManualRpe] = useState(7);
  const [manualNotes, setManualNotes] = useState('');
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [sharingKey, setSharingKey] = useState<string | null>(null);
  const [shareAspect, setShareAspect] = useState<'story' | 'square'>('story');
  const [nowMs] = useState(() => Date.now());

  const fileInputRef = useRef<HTMLInputElement>(null);

  const trackableLifts = useMemo(
    () => allMovements.filter((m) => m.trackOneRepMax),
    [allMovements]
  );

  const stats = useMemo(() => {
    const sevenDaysAgo = nowMs - 7 * 24 * 60 * 60 * 1000;
    const weeklyCount = logs.filter((l) => {
      const t = new Date(l.date).getTime();
      return Number.isFinite(t) && t >= sevenDaysAgo;
    }).length;
    const validRpeLogs = logs.filter((l) => Number.isFinite(l.rpe));
    const avgRpe =
      validRpeLogs.length > 0
        ? (validRpeLogs.reduce((acc, l) => acc + l.rpe, 0) / validRpeLogs.length).toFixed(1)
        : '—';
    const prCount = Object.keys(personalRecords).length;
    return { total: logs.length, weeklyCount, avgRpe, prCount };
  }, [logs, personalRecords, nowMs]);

  const weeklyActivity = useMemo(() => {
    const toMondayDate = (date: Date): Date => {
      const dow = (date.getDay() + 6) % 7; // Pazartesi = 0
      return new Date(date.getFullYear(), date.getMonth(), date.getDate() - dow, 0, 0, 0, 0);
    };
    const toDateKey = (date: Date): string =>
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
        date.getDate()
      ).padStart(2, '0')}`;

    const currentMonday = toMondayDate(new Date(nowMs));
    const baseY = currentMonday.getFullYear();
    const baseM = currentMonday.getMonth();
    const baseD = currentMonday.getDate();

    const weekCountsByKey = new Map<string, number>();
    for (const log of logs) {
      const parsed = new Date(log.date);
      if (Number.isNaN(parsed.getTime())) continue;
      const key = toDateKey(toMondayDate(parsed));
      weekCountsByKey.set(key, (weekCountsByKey.get(key) ?? 0) + 1);
    }

    const weeks: { key: string; label: string; count: number; isCurrent: boolean }[] = [];
    for (let offset = 7; offset >= 0; offset -= 1) {
      const weekStart = new Date(baseY, baseM, baseD - offset * 7, 0, 0, 0, 0);
      const key = toDateKey(weekStart);
      const label =
        offset === 0
          ? 'Bu Hft'
          : weekStart.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
      weeks.push({
        key,
        label,
        count: weekCountsByKey.get(key) ?? 0,
        isCurrent: offset === 0,
      });
    }

    const maxCount = Math.max(1, ...weeks.map((w) => w.count));

    // Kesintisiz haftalık seri (bu hafta varsa bu haftadan, yoksa geçen haftadan geriye)
    let streakWeeks = 0;
    const currentKey = toDateKey(currentMonday);
    const startOffset = (weekCountsByKey.get(currentKey) ?? 0) > 0 ? 0 : 1;
    for (let offset = startOffset; offset < 104; offset += 1) {
      const key = toDateKey(new Date(baseY, baseM, baseD - offset * 7, 0, 0, 0, 0));
      if ((weekCountsByKey.get(key) ?? 0) > 0) {
        streakWeeks += 1;
      } else {
        break;
      }
    }

    return { weeks, maxCount, streakWeeks };
  }, [logs, nowMs]);

  const showNotice = (msg: string, ms = 3200) => {
    setBackupMessage(msg);
    setTimeout(() => setBackupMessage((cur) => (cur === msg ? null : cur)), ms);
  };

  const handleShareWorkout = async (entry: WorkoutLogEntry) => {
    const key = `wod-${entry.id}`;
    setSharingKey(key);
    try {
      const res =
        shareAspect === 'story'
          ? await shareOrDownloadStravaCard({
              aspect: 'story',
              title: entry.workoutTitle || 'HYBRID CAMP WOD',
              date: entry.date,
              athleteName: preferences.athleteName,
              primaryMetricLabel: FORMAT_LABELS[entry.format]?.short ?? 'WOD SKORU',
              primaryMetricValue: entry.score || 'Tamamlandı',
              metrics: [
                {
                  label: 'Seviye',
                  value: LEVEL_META[entry.level]?.label ?? entry.level,
                  accent: '#EAB308',
                },
                {
                  label: 'RPE Efor',
                  value: Number.isFinite(entry.rpe) ? `${entry.rpe} / 10` : '—',
                  accent: '#22C55E',
                },
                ...(entry.durationSec
                  ? [
                      {
                        label: 'Süre',
                        value: `${Math.max(1, Math.round(entry.durationSec / 60))} dk`,
                      },
                    ]
                  : []),
                ...(entry.usedWeightSummary
                  ? [{ label: 'Ağırlık', value: entry.usedWeightSummary }]
                  : []),
              ],
            })
          : await shareOrDownloadWorkoutCard(entry);
      if (res.status === 'shared') {
        showNotice('HYBRID CAMP WOD paylaşım kartı paylaşıldı!');
      } else if (res.status === 'downloaded') {
        showNotice(
          shareAspect === 'story'
            ? 'HYBRID CAMP 9:16 Hikaye kartı (PNG) indirildi!'
            : 'HYBRID CAMP 1:1 Kare kartı (PNG) indirildi!'
        );
      }
    } finally {
      setSharingKey(null);
    }
  };

  const handleSharePr = async (lift: Movement, pr: PersonalRecord) => {
    const key = `pr-${lift.id}`;
    setSharingKey(key);
    try {
      const res = await shareOrDownloadPrCard({
        movementName: lift.name,
        turkishSubtitle: lift.turkishSubtitle,
        oneRepMaxKg: pr.oneRepMaxKg,
        unit: preferences.unit,
        updatedAt: pr.updatedAt,
        note: pr.note,
      });
      if (res.status === 'shared') {
        showNotice(`${lift.name} PR kartı paylaşıldı!`);
      } else if (res.status === 'downloaded') {
        showNotice(`${lift.name} PR paylaşım kartı (PNG) indirildi!`);
      }
    } finally {
      setSharingKey(null);
    }
  };

  const handlePrSubmit = (movementId: string) => {
    const parsed = Number(prValueInput);
    if (!parsed || parsed <= 0) return;
    const kg = preferences.unit === 'lb' ? lbToKg(parsed) : parsed;
    onSavePersonalRecord(movementId, kg);
    setEditingPrId(null);
    setPrValueInput('');
  };

  const handleExport = () => {
    const json = storageRepository.exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hybrid-camp-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('JSON yedeği indirildi.');
    setTimeout(() => setBackupMessage(null), 3000);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = storageRepository.importAllData(String(reader.result ?? ''));
      if (res.ok) {
        onImportComplete();
        setBackupMessage('Yedek başarıyla geri yüklendi!');
      } else {
        setBackupMessage(res.error ?? 'İçe aktarım başarısız.');
      }
      setTimeout(() => setBackupMessage(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim() || !manualScore.trim()) return;
    const saved = onAddManualLog({
      workoutId: `manual-${Date.now()}`,
      workoutTitle: manualTitle.trim(),
      date: new Date().toISOString(),
      level: preferences.level,
      format: 'for_time',
      score: manualScore.trim(),
      rxStatus:
        preferences.level === 'expert'
          ? 'rx_plus'
          : preferences.level === 'experienced'
            ? 'rx'
            : 'scaled',
      rpe: manualRpe,
      notes: manualNotes.trim() || undefined,
    });
    if (saved === false) {
      showNotice(
        'Cihaz depolamasına kaydedilemedi (alan dolu olabilir). Girdiğin bilgiler korundu — yer açıp tekrar deneyebilirsin.',
        5000
      );
      return;
    }
    setManualTitle('');
    setManualScore('');
    setManualNotes('');
    setShowManualForm(false);
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Antrenman Günlüğü & PR</h1>
          <p className="page-subtitle">
            Kişisel rekorlarını (1RM) burada kaydettiğinde tüm antrenmanlardaki %1RM ağırlıkları
            otomatik güncellenir. Verilerin tarayıcında saklanır ve tek tuşla yedeklenebilir.
          </p>
        </div>

        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleExport}>
            <Download size={14} /> Yedek İndir (JSON)
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={14} /> Yedek Yükle
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
        </div>
      </div>

      {backupMessage && (
        <div className="surface-elevated" style={{ padding: '10px 14px', marginBottom: 16 }}>
          <span className="text-sm" style={{ color: 'var(--work)', fontWeight: 600 }}>
            {backupMessage}
          </span>
        </div>
      )}

      {/* Özet İstatistikler */}
      <div className="stats-strip">
        <div className="surface stat-tile">
          <div className="stat-label">Toplam WOD</div>
          <div className="stat-value font-mono">{stats.total}</div>
        </div>
        <div className="surface stat-tile">
          <div className="stat-label">Son 7 Gün</div>
          <div className="stat-value font-mono" style={{ color: 'var(--accent)' }}>
            {stats.weeklyCount}
          </div>
        </div>
        <div className="surface stat-tile">
          <div className="stat-label">Kayıtlı 1RM PR</div>
          <div className="stat-value font-mono" style={{ color: 'var(--gold)' }}>
            {stats.prCount} / {trackableLifts.length}
          </div>
        </div>
        <div className="surface stat-tile">
          <div className="stat-label">Ortalama RPE</div>
          <div className="stat-value font-mono">{stats.avgRpe}</div>
        </div>
      </div>

      {/* Son 8 Haftalık Antrenman Grafiği & Haftalık Seri */}
      <div className="surface" style={{ padding: 18, marginBottom: 22 }}>
        <div className="row-between" style={{ marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ fontSize: '1.15rem', textTransform: 'uppercase' }}>
              Son 8 Haftalık Antrenman Sıklığı
            </h2>
            <div className="text-xs muted">
              Haftalık antrenman düzenini takip et, seriyi bozma.
            </div>
          </div>

          <span className="streak-pill">
            <Flame size={14} />
            {weeklyActivity.streakWeeks > 0
              ? `${weeklyActivity.streakWeeks} Haftalık Seri`
              : 'Serini Bu Hafta Başlat'}
          </span>
        </div>

        <div className="weekly-chart" role="img" aria-label="Son 8 haftalık antrenman grafiği">
          {weeklyActivity.weeks.map((week) => {
            const heightPct =
              week.count > 0 ? Math.max(14, Math.round((week.count / weeklyActivity.maxCount) * 100)) : 6;
            return (
              <div key={week.key} className="weekly-bar-col">
                <span className="font-mono text-xs" style={{ fontWeight: 700, opacity: week.count > 0 ? 1 : 0.45 }}>
                  {week.count}
                </span>
                <div className="weekly-bar-track">
                  <div
                    className={`weekly-bar-fill ${week.isCurrent ? 'current' : ''}`}
                    style={{
                      height: `${heightPct}%`,
                      opacity: week.count > 0 ? 1 : 0.22,
                    }}
                    title={`${week.label}: ${week.count} antrenman`}
                  />
                </div>
                <span
                  className="text-xs muted"
                  style={{ fontSize: '0.68rem', fontWeight: week.isCurrent ? 700 : 500 }}
                >
                  {week.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="detail-layout">
        {/* Sol: Antrenman Geçmişi */}
        <div className="surface" style={{ padding: 20 }}>
          <div className="row-between" style={{ marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <h2 style={{ fontSize: '1.3rem', textTransform: 'uppercase' }}>
              Tamamlanan Antrenmanlar
            </h2>
            <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`chip ${shareAspect === 'story' ? 'active' : ''}`}
                onClick={() => setShareAspect('story')}
                title="Sosyal medya hikayesi için 9:16 dikey kart"
              >
                9:16 Hikaye
              </button>
              <button
                type="button"
                className={`chip ${shareAspect === 'square' ? 'active' : ''}`}
                onClick={() => setShareAspect('square')}
                title="Klasik 1:1 kare paylaşım kartı"
              >
                1:1 Kare
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setShowManualForm((v) => !v)}
              >
                <Plus size={14} /> Manuel Kayıt Ekle
              </button>
            </div>
          </div>

          {showManualForm && (
            <form
              className="surface-elevated stack-sm"
              style={{ padding: 14, marginBottom: 16 }}
              onSubmit={handleManualSubmit}
            >
              <div className="grid-2">
                <input
                  type="text"
                  className="input"
                  required
                  placeholder="Antrenman adı (örn. Fran veya Sabah Koşusu)"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                />
                <input
                  type="text"
                  className="input"
                  required
                  placeholder="Skor (örn. 07:12 veya 13 Tur)"
                  value={manualScore}
                  onChange={(e) => setManualScore(e.target.value)}
                />
              </div>
              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <label className="text-xs muted">
                  RPE Zorluk: <strong>{manualRpe}/10</strong>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={manualRpe}
                    onChange={(e) => setManualRpe(Number(e.target.value))}
                    style={{ marginLeft: 8, verticalAlign: 'middle' }}
                  />
                </label>
                <input
                  type="text"
                  className="input"
                  style={{ maxWidth: 260 }}
                  placeholder="Kısa not (opsiyonel)"
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                />
              </div>
              <div className="row" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowManualForm(false)}
                >
                  İptal
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Kaydet
                </button>
              </div>
            </form>
          )}

          {logs.length === 0 ? (
            <div className="empty-state">
              <Activity size={28} style={{ opacity: 0.4, marginBottom: 8 }} />
              <p style={{ margin: 0 }}>
                Henüz kayıtlı antrenman yok. Bir WOD tamamladığında veya zamanlayıcı bittiğinde
                skorunu buradan takip edebilirsin.
              </p>
            </div>
          ) : (
            <div className="stack-sm">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="surface-elevated"
                  style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}
                >
                  <div className="row-between" style={{ flexWrap: 'wrap' }}>
                    <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '1rem' }}>{entry.workoutTitle}</strong>
                      <span
                        className={`tag ${
                          entry.rxStatus === 'rx_plus'
                            ? 'tag-accent'
                            : entry.rxStatus === 'rx'
                              ? 'tag-gold'
                              : ''
                        }`}
                      >
                        {entry.rxStatus === 'rx_plus'
                          ? 'Rx+'
                          : entry.rxStatus === 'rx'
                            ? 'Rx'
                            : 'Scaled'}
                      </span>
                      <span className="tag">
                        {FORMAT_LABELS[entry.format]?.short ?? entry.format}
                      </span>
                      {entry.persistFailed && (
                        <span className="tag tag-danger" title="Tarayıcı depolamasına yazılamadı">
                          Cihaza Kaydedilemedi
                        </span>
                      )}
                    </div>

                    <div className="row" style={{ gap: 8 }}>
                      {entry.persistFailed && onRetryPersistLogs && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            const ok = onRetryPersistLogs();
                            showNotice(
                              ok
                                ? 'Bekleyen günlük kayıtları cihaza başarıyla kaydedildi!'
                                : 'Depolama hâlâ dolu — lütfen yedek alıp eski kayıtları temizleyin.'
                            );
                          }}
                        >
                          Tekrar Kaydet
                        </button>
                      )}
                      <span className="text-xs muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Calendar size={12} />{' '}
                        {new Date(entry.date).toLocaleDateString('tr-TR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        disabled={sharingKey === `wod-${entry.id}`}
                        onClick={() => void handleShareWorkout(entry)}
                        title="HYBRID CAMP PNG paylaşım kartı oluştur"
                      >
                        <Share2 size={13} />{' '}
                        {sharingKey === `wod-${entry.id}` ? 'Hazırlanıyor...' : 'Paylaşım Kartı (PNG)'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onDeleteLog(entry.id)}
                        aria-label="Kaydı sil"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="exercise-specs">
                    <span className="spec-pill" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      Skor: {entry.score}
                    </span>
                    <span className="spec-pill">
                      {LEVEL_META[entry.level]?.label ?? entry.level}
                    </span>
                    <span className="spec-pill">
                      RPE {Number.isFinite(entry.rpe) ? `${entry.rpe}/10` : '—'}
                    </span>
                    {entry.usedWeightSummary && (
                      <span className="spec-pill weight">{entry.usedWeightSummary}</span>
                    )}
                  </div>

                  {entry.notes && (
                    <div className="text-xs muted" style={{ marginTop: 2 }}>
                      Not: {entry.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sağ: Kişisel Rekorlar (1RM PR Tablosu) */}
        <aside className="surface" style={{ padding: 20 }}>
          <div className="row" style={{ gap: 8, marginBottom: 14 }}>
            <Trophy size={18} style={{ color: 'var(--gold)' }} />
            <h2 style={{ fontSize: '1.25rem', textTransform: 'uppercase' }}>
              Kişisel Rekorlar (1RM)
            </h2>
          </div>

          <div className="stack-sm">
            {trackableLifts.map((lift) => {
              const pr = personalRecords[lift.id];
              const isEditing = editingPrId === lift.id;
              return (
                <div key={lift.id} className="surface-elevated" style={{ padding: 12 }}>
                  <div className="row-between">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{lift.name}</div>
                      <div className="text-xs muted">{lift.turkishSubtitle}</div>
                    </div>

                    {!isEditing ? (
                      <div className="row" style={{ gap: 6, flexShrink: 0 }}>
                        {pr && (
                          <button
                            type="button"
                            className="icon-btn"
                            disabled={sharingKey === `pr-${lift.id}`}
                            onClick={() => void handleSharePr(lift, pr)}
                            aria-label={`${lift.name} PR paylaşım kartı (PNG)`}
                            title="PR Paylaşım Kartı (PNG)"
                          >
                            <Share2 size={14} />
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm font-mono"
                          style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                          onClick={() => {
                            setEditingPrId(lift.id);
                            setPrValueInput(
                              pr
                                ? preferences.unit === 'lb'
                                  ? String(kgToLb(pr.oneRepMaxKg))
                                  : String(pr.oneRepMaxKg)
                                : ''
                            );
                          }}
                        >
                          {pr ? formatWeightValue(pr.oneRepMaxKg, preferences.unit) : '+ Ekle'}
                        </button>
                      </div>
                    ) : (
                      <div className="row" style={{ gap: 4, flexShrink: 0 }}>
                        <input
                          type="number"
                          step={2.5}
                          min={5}
                          className="input font-mono"
                          style={{ width: 82, padding: '5px 8px' }}
                          placeholder={preferences.unit}
                          value={prValueInput}
                          onChange={(e) => setPrValueInput(e.target.value)}
                        />
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => handlePrSubmit(lift.id)}
                        >
                          Kaydet
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};
