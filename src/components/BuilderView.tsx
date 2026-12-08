import React, { useState } from 'react';
import { Plus, Trash2, Play, Save, Copy, Check } from 'lucide-react';
import { MOVEMENTS, MOVEMENT_MAP } from '../data/movements';
import { FORMAT_LABELS, LEVEL_META } from '../types/training';
import type {
  CustomWod,
  CustomWodExercise,
  Level,
  Movement,
  TimerPresetPayload,
  UserPreferences,
  WodFormat,
} from '../types/training';
import { formatRestReadable, formatWeightValue } from '../utils/units';

interface BuilderViewProps {
  allMovements?: Movement[];
  movementMap?: Record<string, Movement>;
  preferences: UserPreferences;
  customWods: CustomWod[];
  onSaveCustomWod: (wod: CustomWod) => void;
  onDeleteCustomWod: (id: string) => void;
  onLaunchTimer: (payload: TimerPresetPayload) => void;
}

const FORMAT_OPTIONS: WodFormat[] = [
  'for_time',
  'amrap',
  'emom',
  'tabata',
  'rounds_with_rest',
  'strength',
];

const LEVEL_OPTIONS: Level[] = ['beginner', 'intermediate', 'experienced', 'expert'];

export const BuilderView: React.FC<BuilderViewProps> = ({
  allMovements = MOVEMENTS,
  movementMap = MOVEMENT_MAP,
  preferences,
  customWods,
  onSaveCustomWod,
  onDeleteCustomWod,
  onLaunchTimer,
}) => {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<Level>(preferences.level);
  const [format, setFormat] = useState<WodFormat>('rounds_with_rest');
  const [durationMin, setDurationMin] = useState(15);
  const [rounds, setRounds] = useState(4);
  const [workSec, setWorkSec] = useState(20);
  const [optionalWorkSec, setOptionalWorkSec] = useState('');
  const [restBetweenRoundsSec, setRestBetweenRoundsSec] = useState(60);
  const [restBetweenMovementsSec, setRestBetweenMovementsSec] = useState(15);
  const [notes, setNotes] = useState('');

  const [exercises, setExercises] = useState<CustomWodExercise[]>([
    { movementId: 'thruster', sets: 1, reps: '12', weightKg: 30, restAfterSec: 15 },
    { movementId: 'burpee', sets: 1, reps: '12', weightKg: undefined, restAfterSec: 60 },
  ]);

  const [savedBanner, setSavedBanner] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const addExerciseRow = () => {
    setExercises((prev) => [
      ...prev,
      { movementId: 'air-squat', sets: 1, reps: '15', weightKg: undefined, restAfterSec: 15 },
    ]);
  };

  const updateExercise = (idx: number, patch: Partial<CustomWodExercise>) => {
    setExercises((prev) => prev.map((row, i) => (i === idx ? { ...row, ...patch } : row)));
  };

  const removeExercise = (idx: number) => {
    setExercises((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || exercises.length === 0) return;

    const parsedOptionalWork = Number(optionalWorkSec);
    const resolvedWorkSec =
      format === 'tabata'
        ? Math.max(10, workSec)
        : format === 'rounds_with_rest' && Number.isFinite(parsedOptionalWork) && parsedOptionalWork >= 10
          ? Math.round(parsedOptionalWork)
          : undefined;

    const newWod: CustomWod = {
      id: `custom-${Date.now()}`,
      title: title.trim().toLocaleUpperCase('tr-TR'),
      level,
      format,
      durationSec: durationMin * 60,
      rounds,
      workSec: resolvedWorkSec,
      restBetweenRoundsSec,
      restBetweenMovementsSec,
      notes: notes.trim(),
      exercises,
      createdAt: new Date().toISOString(),
    };

    onSaveCustomWod(newWod);
    setTitle('');
    setNotes('');
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const launchCustomInTimer = (wod: CustomWod) => {
    onLaunchTimer({
      title: wod.title,
      format: wod.format,
      durationSec: wod.durationSec ?? 900,
      timeCapSec: wod.format === 'for_time' ? wod.durationSec : undefined,
      rounds: wod.rounds ?? 4,
      workSec: wod.workSec ?? (wod.format === 'tabata' ? 20 : undefined),
      restSec: wod.restBetweenRoundsSec,
      restBetweenSetsSec: wod.restBetweenRoundsSec,
      restBetweenMovementsSec: wod.restBetweenMovementsSec,
      intervalSec: 60,
      sourceWorkoutId: wod.id,
      movementSummary: wod.exercises.map((ex) => {
        const mov = movementMap[ex.movementId];
        return {
          name: mov?.name ?? ex.movementId,
          reps: ex.sets > 1 ? `${ex.sets}×${ex.reps}` : ex.reps,
          weightText: ex.weightKg ? formatWeightValue(ex.weightKg, preferences.unit) : undefined,
          restSec: ex.restAfterSec,
          sets: ex.sets,
        };
      }),
    });
  };

  const copyWodText = (wod: CustomWod) => {
    const lines = [
      `${wod.title} (${FORMAT_LABELS[wod.format].short} · ${LEVEL_META[wod.level].label})`,
      wod.rounds ? `Tur: ${wod.rounds}` : '',
      wod.restBetweenRoundsSec ? `Tur Arası Dinlenme: ${formatRestReadable(wod.restBetweenRoundsSec)}` : '',
      ...wod.exercises.map((ex) => {
        const name = movementMap[ex.movementId]?.name ?? ex.movementId;
        const w = ex.weightKg ? ` @ ${formatWeightValue(ex.weightKg, preferences.unit)}` : '';
        const r = ex.restAfterSec ? ` (Dinlenme: ${ex.restAfterSec} sn)` : '';
        return `- ${ex.sets > 1 ? `${ex.sets}×` : ''}${ex.reps} ${name}${w}${r}`;
      }),
      wod.notes ? `Not: ${wod.notes}` : '',
    ].filter(Boolean);

    navigator.clipboard?.writeText(lines.join('\n')).catch(() => {});
    setCopiedId(wod.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Özel WOD Oluşturucu</h1>
          <p className="page-subtitle">
            Kütüphaneden hareketlerini seç; set, tekrar, ağırlık, hareket arası ve tur arası dinlenme
            sürelerini tanımla. Kaydettiğin WOD’lar hem listene eklenir hem doğrudan zamanlayıcıda açılır.
          </p>
        </div>
      </div>

      <div className="detail-layout">
        {/* Form Alanı */}
        <form className="surface" style={{ padding: 22 }} onSubmit={handleSave}>
          <div className="stack">
            <div className="grid-2">
              <div className="field-group">
                <label className="field-label" htmlFor="builder-title">
                  Antrenman Adı *
                </label>
                <input
                  id="builder-title"
                  type="text"
                  className="input"
                  required
                  placeholder="Örn: CUMARTESİ METCON veya OMUZ + MOTOR"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="builder-level">
                  Hedef Seviye
                </label>
                <select
                  id="builder-level"
                  className="select"
                  value={level}
                  onChange={(e) => setLevel(e.target.value as Level)}
                >
                  {LEVEL_OPTIONS.map((l) => (
                    <option key={l} value={l}>
                      {LEVEL_META[l].label} ({LEVEL_META[l].badge})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label" htmlFor="builder-format">
                  Antrenman Formatı
                </label>
                <select
                  id="builder-format"
                  className="select"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as WodFormat)}
                >
                  {FORMAT_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {FORMAT_LABELS[f].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid-2" style={{ gap: 10 }}>
                <div className="field-group">
                  <label className="field-label" htmlFor="builder-dur">
                    Süre / Cap (dk)
                  </label>
                  <input
                    id="builder-dur"
                    type="number"
                    min={1}
                    max={90}
                    className="input font-mono"
                    value={durationMin}
                    onChange={(e) => setDurationMin(Math.max(1, Number(e.target.value) || 1))}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="builder-rounds">
                    Tur / Set
                  </label>
                  <input
                    id="builder-rounds"
                    type="number"
                    min={1}
                    max={30}
                    className="input font-mono"
                    value={rounds}
                    onChange={(e) => setRounds(Math.max(1, Number(e.target.value) || 1))}
                  />
                </div>
              </div>
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label className="field-label" htmlFor="builder-rest-round">
                  Tur / Set Arası Dinlenme (sn)
                </label>
                <input
                  id="builder-rest-round"
                  type="number"
                  min={0}
                  max={300}
                  step={5}
                  className="input font-mono"
                  value={restBetweenRoundsSec}
                  onChange={(e) => setRestBetweenRoundsSec(Math.max(0, Number(e.target.value) || 0))}
                />
              </div>

              {format === 'tabata' ? (
                <div className="field-group">
                  <label className="field-label" htmlFor="builder-work-sec">
                    Interval Çalışma Süresi (sn)
                  </label>
                  <input
                    id="builder-work-sec"
                    type="number"
                    min={10}
                    max={180}
                    step={5}
                    className="input font-mono"
                    value={workSec}
                    onChange={(e) => setWorkSec(Math.max(10, Number(e.target.value) || 20))}
                  />
                </div>
              ) : format === 'rounds_with_rest' ? (
                <div className="field-group">
                  <label className="field-label" htmlFor="builder-opt-work-sec">
                    Tur Çalışma Süresi (sn · Opsiyonel)
                  </label>
                  <input
                    id="builder-opt-work-sec"
                    type="number"
                    min={10}
                    max={600}
                    step={5}
                    className="input font-mono"
                    placeholder="Boş = Serbest Tur + Süreli Dinlenme"
                    value={optionalWorkSec}
                    onChange={(e) => setOptionalWorkSec(e.target.value)}
                  />
                </div>
              ) : (
                <div className="field-group">
                  <label className="field-label" htmlFor="builder-rest-mov">
                    Hareketler Arası Geçiş Dinlenmesi (sn)
                  </label>
                  <input
                    id="builder-rest-mov"
                    type="number"
                    min={0}
                    max={180}
                    step={5}
                    className="input font-mono"
                    value={restBetweenMovementsSec}
                    onChange={(e) =>
                      setRestBetweenMovementsSec(Math.max(0, Number(e.target.value) || 0))
                    }
                  />
                </div>
              )}
            </div>

            <hr className="divider" />

            <div className="row-between">
              <h2 style={{ fontSize: '1.25rem', textTransform: 'uppercase' }}>
                Hareket Listesi ({exercises.length})
              </h2>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={addExerciseRow}
              >
                <Plus size={14} /> Hareket Ekle
              </button>
            </div>

            <div className="stack-sm">
              {exercises.map((ex, idx) => (
                <div
                  key={idx}
                  className="surface-elevated"
                  style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div className="row-between">
                    <select
                      className="select"
                      style={{ flex: 1 }}
                      value={ex.movementId}
                      onChange={(e) => updateExercise(idx, { movementId: e.target.value })}
                    >
                      {allMovements.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} — {m.turkishSubtitle}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => removeExercise(idx)}
                      aria-label="Hareketi sil"
                      disabled={exercises.length <= 1}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                      gap: 8,
                      alignItems: 'end',
                    }}
                  >
                    <div className="field-group">
                      <label className="field-label">Set</label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        className="input font-mono"
                        value={ex.sets}
                        onChange={(e) =>
                          updateExercise(idx, { sets: Math.max(1, Number(e.target.value) || 1) })
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label">Tekrar / Mesafe</label>
                      <input
                        type="text"
                        className="input font-mono"
                        placeholder="12 veya 400m"
                        value={ex.reps}
                        onChange={(e) => updateExercise(idx, { reps: e.target.value })}
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label">Ağırlık (kg)</label>
                      <input
                        type="number"
                        min={0}
                        step={2.5}
                        className="input font-mono"
                        placeholder="Boş = VA"
                        value={ex.weightKg ?? ''}
                        onChange={(e) =>
                          updateExercise(idx, {
                            weightKg: e.target.value ? Number(e.target.value) : undefined,
                          })
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label">Dinlenme (sn)</label>
                      <input
                        type="number"
                        min={0}
                        step={5}
                        className="input font-mono"
                        value={ex.restAfterSec}
                        onChange={(e) =>
                          updateExercise(idx, {
                            restAfterSec: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="builder-notes">
                Koç / Strateji Notları
              </label>
              <textarea
                id="builder-notes"
                className="textarea"
                rows={2}
                placeholder="Örn: İlk 2 tur kontrollü çık, son 2 turda hızlan..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              {savedBanner ? (
                <span className="tag tag-work">Özel WOD kaydedildi!</span>
              ) : (
                <span className="text-xs muted">Yerel olarak tarayıcında saklanır.</span>
              )}

              <button id="btn-save-custom-wod" type="submit" className="btn btn-primary">
                <Save size={16} /> WOD’u Kaydet
              </button>
            </div>
          </div>
        </form>

        {/* Sağ: Kayıtlı Özel WOD'lar */}
        <aside className="stack">
          <div className="surface" style={{ padding: 18 }}>
            <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: 12 }}>
              Kayıtlı WOD’larım ({customWods.length})
            </h2>

            {customWods.length === 0 ? (
              <p className="text-sm muted" style={{ margin: 0 }}>
                Henüz kayıtlı özel antrenmanın yok. Soldaki formdan ilk WOD’unu oluşturup
                kaydedebilirsin.
              </p>
            ) : (
              <div className="stack-sm">
                {customWods.map((cw) => (
                  <div key={cw.id} className="surface-elevated" style={{ padding: 14 }}>
                    <div className="row-between" style={{ marginBottom: 6 }}>
                      <span className="tag tag-accent">{FORMAT_LABELS[cw.format].short}</span>
                      <span className="text-xs muted">{LEVEL_META[cw.level].label}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 6 }}>
                      {cw.title}
                    </div>
                    <ul
                      className="text-xs muted"
                      style={{ margin: '0 0 10px', paddingLeft: 16 }}
                    >
                      {cw.exercises.map((ex, i) => (
                        <li key={i}>
                          {ex.sets > 1 ? `${ex.sets}×` : ''}
                          {ex.reps} {movementMap[ex.movementId]?.name ?? ex.movementId}
                          {ex.weightKg ? ` (${formatWeightValue(ex.weightKg, preferences.unit)})` : ''}
                          {ex.restAfterSec > 0 ? ` · ${ex.restAfterSec}sn dinl.` : ''}
                        </li>
                      ))}
                    </ul>

                    <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => launchCustomInTimer(cw)}
                      >
                        <Play size={13} /> Başlat
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => copyWodText(cw)}
                      >
                        {copiedId === cw.id ? <Check size={13} /> : <Copy size={13} />}
                        {copiedId === cw.id ? 'Kopyalandı' : 'Paylaş'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onDeleteCustomWod(cw.id)}
                        aria-label="Sil"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};
