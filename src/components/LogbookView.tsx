import React, { useMemo, useRef, useState } from 'react';
import {
  Trophy,
  Download,
  Upload,
  Trash2,
  Plus,
  Calendar,
  Activity,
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

interface LogbookViewProps {
  allMovements?: Movement[];
  preferences: UserPreferences;
  logs: WorkoutLogEntry[];
  personalRecords: Record<string, PersonalRecord>;
  onSavePersonalRecord: (movementId: string, oneRepMaxKg: number, note?: string) => void;
  onDeleteLog: (id: string) => void;
  onAddManualLog: (entry: Omit<WorkoutLogEntry, 'id'>) => void;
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
    onAddManualLog({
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

      <div className="detail-layout">
        {/* Sol: Antrenman Geçmişi */}
        <div className="surface" style={{ padding: 20 }}>
          <div className="row-between" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: '1.3rem', textTransform: 'uppercase' }}>
              Tamamlanan Antrenmanlar
            </h2>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setShowManualForm((v) => !v)}
            >
              <Plus size={14} /> Manuel Kayıt Ekle
            </button>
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
                    </div>

                    <div className="row" style={{ gap: 8 }}>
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
