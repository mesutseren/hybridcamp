import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Play,
  BookmarkCheck,
  Dumbbell,
  AlertCircle,
  Trophy,
  Info,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import { WORKOUTS } from '../data/workouts';
import { MOVEMENT_MAP } from '../data/movements';
import {
  EQUIPMENT_LABELS,
  FORMAT_LABELS,
  LEVEL_META,
} from '../types/training';
import type {
  CustomWod,
  EquipmentId,
  Movement,
  PersonalRecord,
  TimerPresetPayload,
  UserPreferences,
  Workout,
  WorkoutBlock,
  WorkoutLogEntry,
} from '../types/training';
import { formatPrescriptionWeight, formatRestReadable } from '../utils/units';
import { recommendMobilityForMovements } from '../utils/mobilityMatch';
import { MovementAnimation } from './MovementAnimation';

interface WorkoutsViewProps {
  movementMap?: Record<string, Movement>;
  preferences: UserPreferences;
  customWods: CustomWod[];
  personalRecords: Record<string, PersonalRecord>;
  onLaunchTimer: (payload: TimerPresetPayload) => void;
  onInspectMovement: (movement: Movement) => void;
  onSaveLog: (entry: Omit<WorkoutLogEntry, 'id'>) => boolean | void;
  onGoToBuilder: () => void;
  onLaunchMobility?: (routineId: string) => void;
}

const CATEGORY_TABS: { id: string; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'benchmark', label: 'Benchmark (The Girls / Hero)' },
  { id: 'strength_metcon', label: 'Kuvvet + Metcon' },
  { id: 'daily_wod', label: 'EMOM & Günlük WOD' },
  { id: 'engine', label: 'Interval & Dinlenmeli' },
  { id: 'home_minimal', label: 'Evde Ekipmansız' },
  { id: 'custom', label: 'Benim WOD’larım' },
];

function formatRepsPill(reps: string): string {
  const trimmed = reps.trim();
  return /^\d+([–-]\d+)*$/.test(trimmed) ? `${trimmed} Tekrar` : trimmed;
}

function convertCustomWodToWorkout(cw: CustomWod, movementMap: Record<string, Movement>): Workout {
  const equipmentSet = new Set<EquipmentId>();
  cw.exercises.forEach((ex) => {
    const mov = movementMap[ex.movementId];
    mov?.equipment.forEach((eq) => equipmentSet.add(eq));
  });
  if (equipmentSet.size === 0) equipmentSet.add('bodyweight');

  const block: WorkoutBlock = {
    id: `${cw.id}-block`,
    type: cw.format === 'strength' ? 'strength' : 'metcon',
    format: cw.format,
    title: `Özel Blok · ${FORMAT_LABELS[cw.format].short}`,
    durationSec: cw.durationSec,
    timeCapSec: cw.format === 'for_time' ? cw.durationSec : undefined,
    rounds: cw.rounds,
    workSec: cw.workSec,
    restBetweenRoundsSec: cw.restBetweenRoundsSec,
    restBetweenMovementsSec: cw.restBetweenMovementsSec,
    restBetweenSetsSec: cw.restBetweenRoundsSec,
    instructions: cw.notes || 'Kendi oluşturduğun özel fonksiyonel antrenman.',
    exercises: cw.exercises.map((ex) => {
      const rx = {
        sets: ex.sets > 1 ? ex.sets : undefined,
        reps: ex.reps,
        weightKg: ex.weightKg ? { male: ex.weightKg, female: ex.weightKg } : undefined,
        restSec: ex.restAfterSec,
        note: ex.note,
      };
      return {
        movementId: ex.movementId,
        byLevel: {
          beginner: rx,
          intermediate: rx,
          experienced: rx,
          expert: rx,
        },
      };
    }),
  };

  return {
    id: cw.id,
    title: cw.title,
    category: 'daily_wod',
    primaryFormat: cw.format,
    estimatedMinutes: Math.max(10, Math.round((cw.durationSec ?? 900) / 60)),
    equipment: Array.from(equipmentSet),
    focus: `Özel WOD · ${LEVEL_META[cw.level].label}`,
    description: cw.notes || 'WOD Oluşturucu ile hazırlanan kişiselleştirilmiş antrenman.',
    coachStrategy: 'Özel planında belirlediğin set, ağırlık ve dinlenme sürelerine sadık kal.',
    blocks: [block],
    isCustom: true,
  };
}

export const WorkoutsView: React.FC<WorkoutsViewProps> = ({
  movementMap = MOVEMENT_MAP,
  preferences,
  customWods,
  personalRecords,
  onLaunchTimer,
  onInspectMovement,
  onSaveLog,
  onGoToBuilder,
  onLaunchMobility,
}) => {
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [onlyBodyweight, setOnlyBodyweight] = useState(false);

  // Skor kaydetme modalı durumu
  const [showLogModal, setShowLogModal] = useState(false);
  const [logScore, setLogScore] = useState('');
  const [logWeightSummary, setLogWeightSummary] = useState('');
  const [logRpe, setLogRpe] = useState(7);
  const [logNotes, setLogNotes] = useState('');
  const [logSavedFeedback, setLogSavedFeedback] = useState(false);
  const [logSaveError, setLogSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!showLogModal) return;
    window.history.pushState({ hcNav: true }, '');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowLogModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showLogModal]);

  useEffect(() => {
    if (!selectedWorkoutId) return;
    window.history.pushState({ hcNav: true }, '');
  }, [selectedWorkoutId]);

  useEffect(() => {
    if (!showLogModal && !selectedWorkoutId) return;
    const handleBack = (event: Event) => {
      if (event.defaultPrevented) return;
      if (showLogModal) {
        event.preventDefault();
        setShowLogModal(false);
      } else if (selectedWorkoutId) {
        event.preventDefault();
        setSelectedWorkoutId(null);
      }
    };
    window.addEventListener('hybridcamp-back', handleBack);
    return () => window.removeEventListener('hybridcamp-back', handleBack);
  }, [showLogModal, selectedWorkoutId]);

  const allWorkouts = useMemo(() => {
    const converted = customWods.map((cw) => convertCustomWodToWorkout(cw, movementMap));
    return [...converted, ...WORKOUTS];
  }, [customWods, movementMap]);

  const filteredWorkouts = useMemo(() => {
    return allWorkouts.filter((w) => {
      if (categoryFilter === 'custom' && !w.isCustom) return false;
      if (categoryFilter !== 'all' && categoryFilter !== 'custom' && w.category !== categoryFilter) {
        return false;
      }
      if (onlyBodyweight && !w.equipment.every((eq) => eq === 'bodyweight')) {
        return false;
      }
      return true;
    });
  }, [allWorkouts, categoryFilter, onlyBodyweight]);

  const selectedWorkout = useMemo(
    () => allWorkouts.find((w) => w.id === selectedWorkoutId) ?? null,
    [allWorkouts, selectedWorkoutId]
  );

  const launchBlockInTimer = (workout: Workout, block: WorkoutBlock) => {
    const level = preferences.level;
    const summary = block.exercises.map((ex) => {
      const mov = movementMap[ex.movementId];
      const pres = ex.byLevel[level];
      const pr = personalRecords[ex.movementId]?.oneRepMaxKg;
      return {
        name: pres.variationOverride || mov?.name || ex.movementId,
        reps: pres.sets ? `${pres.sets}×${pres.reps}` : pres.reps,
        weightText: pres.weightKg
          ? formatPrescriptionWeight(pres.weightKg, preferences.gender, preferences.unit, pr)
          : undefined,
        restSec: pres.restSec,
        sets: pres.sets,
      };
    });

    const firstExRest = block.exercises[0]?.byLevel[level]?.restSec;

    onLaunchTimer({
      title: `${workout.title} — ${block.title}`,
      format: block.format,
      durationSec: block.durationSec ?? block.timeCapSec ?? 600,
      timeCapSec: block.timeCapSec,
      rounds: block.rounds ?? block.exercises[0]?.byLevel[level]?.sets ?? 4,
      workSec: block.workSec ?? (block.format === 'tabata' ? 20 : undefined),
      restSec: block.restBetweenRoundsSec ?? block.restBetweenSetsSec ?? firstExRest ?? 60,
      restBetweenSetsSec: block.restBetweenSetsSec ?? firstExRest ?? 90,
      restBetweenMovementsSec: block.restBetweenMovementsSec ?? 15,
      intervalSec: block.intervalSec ?? 60,
      movementSummary: summary,
      sourceWorkoutId: workout.id,
    });
  };

  const handleSaveWorkoutLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorkout || !logScore.trim()) return;
    const rxStatus =
      preferences.level === 'expert'
        ? 'rx_plus'
        : preferences.level === 'experienced'
          ? 'rx'
          : 'scaled';

    const saved = onSaveLog({
      workoutId: selectedWorkout.id,
      workoutTitle: selectedWorkout.title,
      date: new Date().toISOString(),
      level: preferences.level,
      format: selectedWorkout.primaryFormat,
      score: logScore.trim(),
      usedWeightSummary: logWeightSummary.trim() || undefined,
      rxStatus,
      rpe: logRpe,
      notes: logNotes.trim() || undefined,
    });

    if (saved === false) {
      setLogSaveError(
        'Cihaz depolamasına yazılamadı (alan dolu olabilir). Girdiğin skor korundu; yer açıp tekrar kaydet.'
      );
      return;
    }

    setLogSaveError(null);
    setLogScore('');
    setLogWeightSummary('');
    setLogNotes('');
    setShowLogModal(false);
    setLogSavedFeedback(true);
    setTimeout(() => setLogSavedFeedback(false), 3000);
  };

  if (selectedWorkout) {
    const mainBlock =
      selectedWorkout.blocks.find((b) => b.type === 'metcon') ??
      selectedWorkout.blocks.find((b) => b.type === 'strength') ??
      selectedWorkout.blocks[0];

    const workoutMovementIds = selectedWorkout.blocks.flatMap((b) =>
      b.exercises.map((ex) => ex.movementId)
    );
    const recommendedFlow = recommendMobilityForMovements(workoutMovementIds);

    return (
      <section>
        <div className="row-between" style={{ marginBottom: 18, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedWorkoutId(null)}
          >
            <ArrowLeft size={15} /> Tüm Antrenmanlara Dön
          </button>

          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            {logSavedFeedback && (
              <span className="tag tag-work">Günlüğe kaydedildi!</span>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowLogModal(true)}
            >
              <BookmarkCheck size={15} /> Skoru Günlüğe Kaydet
            </button>
            {mainBlock && (
              <button
                type="button"
                id="btn-launch-main-timer"
                className="btn btn-primary btn-sm"
                onClick={() => launchBlockInTimer(selectedWorkout, mainBlock)}
              >
                <Play size={15} /> Ana Bloğu Zamanlayıcıda Başlat
              </button>
            )}
          </div>
        </div>

        <div className="page-header" style={{ marginBottom: 20 }}>
          <div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="tag tag-accent">
                {FORMAT_LABELS[selectedWorkout.primaryFormat].short}
              </span>
              {selectedWorkout.benchmarkGroup && (
                <span className="tag tag-gold">
                  <Trophy size={12} /> {selectedWorkout.benchmarkGroup}
                </span>
              )}
              <span className="tag">
                Aktif Seviye: {LEVEL_META[preferences.level].label}
              </span>
            </div>
            <h1 className="page-title">{selectedWorkout.title}</h1>
            <p className="page-subtitle">{selectedWorkout.description}</p>
          </div>
        </div>

        {/* Isınma → Ana WOD → Soğuma 3 Adımlı Tek Akış Şeridi */}
        <div className="flow-ribbon surface" style={{ marginBottom: 20 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!onLaunchMobility}
            onClick={() => onLaunchMobility?.(recommendedFlow.warmup.id)}
            title={`${recommendedFlow.warmup.title} akışını aç`}
          >
            <Sparkles size={14} style={{ color: 'var(--gold)' }} />
            <span>
              <strong>1. Önerilen Isınma:</strong> {recommendedFlow.warmup.title} (
              {recommendedFlow.warmup.durationMin} dk)
            </span>
          </button>

          {mainBlock && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => launchBlockInTimer(selectedWorkout, mainBlock)}
            >
              <Play size={14} />
              <span>
                <strong>2. Ana Antrenman:</strong> Zamanlayıcıda Başlat
              </span>
            </button>
          )}

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!onLaunchMobility}
            onClick={() => onLaunchMobility?.(recommendedFlow.cooldown.id)}
            title={`${recommendedFlow.cooldown.title} akışını aç`}
          >
            <Wind size={14} style={{ color: 'var(--rest)' }} />
            <span>
              <strong>3. Soğuma Akışı:</strong> {recommendedFlow.cooldown.title} (
              {recommendedFlow.cooldown.durationMin} dk)
            </span>
          </button>
        </div>

        <div className="detail-layout">
          <div>
            {selectedWorkout.blocks.map((block) => {
              const blockTypeLabel =
                block.type === 'warmup'
                  ? 'ISINMA'
                  : block.type === 'strength'
                    ? 'KUVVET / TEKNİK'
                    : block.type === 'cooldown'
                      ? 'SOĞUMA'
                      : 'ANA WOD';
              return (
                <div key={block.id} className="surface block-section">
                  <div className="block-header">
                    <div>
                      <div className="row" style={{ gap: 8, marginBottom: 4 }}>
                        <span
                          className={`tag ${
                            block.type === 'metcon'
                              ? 'tag-accent'
                              : block.type === 'strength'
                                ? 'tag-gold'
                                : 'tag-rest'
                          }`}
                        >
                          {blockTypeLabel}
                        </span>
                        <span className="tag">{FORMAT_LABELS[block.format].short}</span>
                        {block.restBetweenSetsSec !== undefined && block.restBetweenSetsSec > 0 && (
                          <span className="tag tag-rest">
                            Set Arası: {formatRestReadable(block.restBetweenSetsSec)}
                          </span>
                        )}
                        {block.restBetweenRoundsSec !== undefined && block.restBetweenRoundsSec > 0 && (
                          <span className="tag tag-rest">
                            Tur Arası: {formatRestReadable(block.restBetweenRoundsSec)}
                          </span>
                        )}
                        {block.restBetweenMovementsSec !== undefined && block.restBetweenMovementsSec > 0 && (
                          <span className="tag tag-rest">
                            Geçiş: {formatRestReadable(block.restBetweenMovementsSec)}
                          </span>
                        )}
                      </div>
                      <h2 className="block-title">
                        {block.titleByLevel?.[preferences.level] ?? block.title}
                      </h2>
                      {block.subtitle && (
                        <div className="text-sm muted" style={{ marginTop: 2 }}>
                          {block.subtitle}
                        </div>
                      )}
                    </div>

                    {block.type !== 'cooldown' && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => launchBlockInTimer(selectedWorkout, block)}
                      >
                        <Play size={14} /> Zamanlayıcıya Aktar
                      </button>
                    )}
                  </div>

                  <p className="text-sm muted" style={{ margin: '6px 0 0' }}>
                    {block.instructionsByLevel?.[preferences.level] ?? block.instructions}
                  </p>

                  {block.exercises.length > 0 && (
                    <div className="exercise-list">
                      {block.exercises.map((ex, idx) => {
                        const mov = movementMap[ex.movementId];
                        const pres = ex.byLevel[preferences.level];
                        const user1RM = personalRecords[ex.movementId]?.oneRepMaxKg;
                        const weightLabel = pres.weightKg
                          ? formatPrescriptionWeight(
                              pres.weightKg,
                              preferences.gender,
                              preferences.unit,
                              user1RM
                            )
                          : null;

                        return (
                          <div key={`${block.id}-${ex.movementId}-${idx}`} className="exercise-row">
                            <div
                              className="exercise-thumb"
                              role={mov ? 'button' : undefined}
                              tabIndex={mov ? 0 : undefined}
                              aria-label={mov ? `${mov.name} yapılışını incele` : undefined}
                              onClick={() => mov && onInspectMovement(mov)}
                              onKeyDown={(e) => {
                                if (mov && (e.key === 'Enter' || e.key === ' ')) {
                                  e.preventDefault();
                                  onInspectMovement(mov);
                                }
                              }}
                              style={{ cursor: mov ? 'pointer' : 'default' }}
                              title="Hareket yapılışını incele"
                            >
                              {mov && (
                                <MovementAnimation
                                  media={mov.media}
                                  compact
                                  movementName={mov.name}
                                />
                              )}
                            </div>

                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                                {pres.variationOverride || mov?.name || ex.movementId}
                              </div>
                              {mov && (
                                <div className="text-xs muted">
                                  {mov.turkishSubtitle}
                                  {pres.variationOverride && pres.variationOverride !== mov.name
                                    ? ` · Temel: ${mov.name}`
                                    : ''}
                                </div>
                              )}
                              <div className="exercise-specs">
                                {pres.sets && <span className="spec-pill">{pres.sets} Set</span>}
                                <span className="spec-pill">{formatRepsPill(pres.reps)}</span>
                                {weightLabel && (
                                  <span className="spec-pill weight">{weightLabel}</span>
                                )}
                                {pres.restSec !== undefined && pres.restSec > 0 && (
                                  <span className="spec-pill rest">
                                    Dinlenme: {formatRestReadable(pres.restSec)}
                                  </span>
                                )}
                              </div>
                              {pres.note && (
                                <div className="text-xs muted" style={{ marginTop: 5 }}>
                                  Not: {pres.note}
                                </div>
                              )}
                            </div>

                            <div className="exercise-row-right">
                              {mov && (
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => onInspectMovement(mov)}
                                >
                                  Nasıl Yapılır?
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sağ Bilgi Sütunu: Koç Stratejisi, Ekipmanlar, Seviye Özeti */}
          <aside className="stack">
            <div className="surface" style={{ padding: 18 }}>
              <div
                className="row"
                style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8, color: 'var(--accent)' }}
              >
                <Info size={16} /> Koç Stratejisi & Tempo
              </div>
              <p className="text-sm muted" style={{ margin: 0 }}>
                {selectedWorkout.coachStrategy}
              </p>
            </div>

            <div className="surface" style={{ padding: 18 }}>
              <div className="field-label" style={{ marginBottom: 8 }}>
                Gerekli Ekipmanlar ({LEVEL_META[preferences.level].label})
              </div>
              <div className="chip-row">
                {(selectedWorkout.equipmentByLevel?.[preferences.level] ?? selectedWorkout.equipment).map(
                  (eq) => (
                    <span key={eq} className="tag">
                      <Dumbbell size={12} /> {EQUIPMENT_LABELS[eq]}
                    </span>
                  )
                )}
              </div>
              <hr className="divider" />
              <div className="text-xs muted" style={{ display: 'flex', gap: 6 }}>
                <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>
                  Eksik ekipmanın varsa herhangi bir hareketin yanındaki{' '}
                  <strong>Nasıl Yapılır?</strong> butonuna basıp eşdeğer alternatifleri görebilirsin.
                </span>
              </div>
            </div>

            <div className="surface" style={{ padding: 18 }}>
              <div className="field-label" style={{ marginBottom: 6 }}>
                Seçili Seviye Profili
              </div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>
                {LEVEL_META[preferences.level].label} ({LEVEL_META[preferences.level].badge})
              </div>
              <p className="text-xs muted" style={{ margin: 0 }}>
                {LEVEL_META[preferences.level].description}. Üstteki seviye çubuğundan anında tüm
                reçeteyi ölçekleyebilirsin.
              </p>
            </div>
          </aside>
        </div>

        {/* Antrenmanı Günlüğe Kaydet Modalı */}
        {showLogModal && (
          <div className="modal-backdrop" onClick={() => setShowLogModal(false)}>
            <div
              className="modal-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="log-modal-title"
              style={{ maxWidth: 480 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <h2 id="log-modal-title" style={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>
                    Skoru Günlüğe Kaydet
                  </h2>
                  <div className="text-sm muted">
                    {selectedWorkout.title} · {LEVEL_META[preferences.level].label}
                  </div>
                  {logSaveError && (
                    <div className="text-xs" style={{ color: 'var(--danger)', marginTop: 6 }}>
                      {logSaveError}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Kapat"
                  onClick={() => setShowLogModal(false)}
                >
                  <X size={16} />
                </button>
              </div>

              <form className="stack" onSubmit={handleSaveWorkoutLog}>
                <div className="field-group">
                  <label className="field-label" htmlFor="log-score-input">
                    Skor / Süre / Tur Sayısı *
                  </label>
                  <input
                    id="log-score-input"
                    type="text"
                    className="input"
                    required
                    placeholder="Örn: 06:45 veya 14 Tur + 8 Tekrar veya 5×5 @ 85 kg"
                    value={logScore}
                    onChange={(e) => setLogScore(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="log-weight-input">
                    Kullanılan Ağırlık Özeti (Opsiyonel)
                  </label>
                  <input
                    id="log-weight-input"
                    type="text"
                    className="input"
                    placeholder="Örn: 43 kg Barbell · Bantlı Pull-Up"
                    value={logWeightSummary}
                    onChange={(e) => setLogWeightSummary(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="log-rpe-range">
                    Algılanan Zorluk (RPE): <strong>{logRpe} / 10</strong>
                  </label>
                  <input
                    id="log-rpe-range"
                    type="range"
                    min={1}
                    max={10}
                    value={logRpe}
                    onChange={(e) => setLogRpe(Number(e.target.value))}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="log-notes-input">
                    Antrenman Notu
                  </label>
                  <textarea
                    id="log-notes-input"
                    className="textarea"
                    rows={3}
                    placeholder="Nefes kontrolü, bölünme stratejisi veya bir sonraki hedef..."
                    value={logNotes}
                    onChange={(e) => setLogNotes(e.target.value)}
                  />
                </div>

                <div className="row" style={{ justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowLogModal(false)}
                  >
                    Vazgeç
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Günlüğe Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Antrenmanlar & Benchmark WOD</h1>
          <p className="page-subtitle">
            Üst çubuktan seviyeni seçtiğinde tüm antrenmanların hareket varyasyonları, set/tekrarları,
            ağırlıkları ve dinlenme süreleri anında uyarlanır.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={onGoToBuilder}>
          + Özel WOD Oluştur
        </button>
      </div>

      <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
        <div className="chip-row">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`chip ${categoryFilter === tab.id ? 'active' : ''}`}
              onClick={() => setCategoryFilter(tab.id)}
            >
              {tab.label}
              {tab.id === 'custom' && customWods.length > 0 ? ` (${customWods.length})` : ''}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`chip ${onlyBodyweight ? 'active' : ''}`}
          onClick={() => setOnlyBodyweight((v) => !v)}
        >
          Sadece Ekipmansız
        </button>
      </div>

      {filteredWorkouts.length === 0 ? (
        <div className="surface empty-state">
          <p>
            {categoryFilter === 'custom'
              ? 'Henüz kendi oluşturduğun bir WOD yok.'
              : 'Bu filtreye uygun antrenman bulunamadı.'}
          </p>
          {categoryFilter === 'custom' && (
            <button type="button" className="btn btn-primary btn-sm" onClick={onGoToBuilder}>
              İlk Özel WOD’unu Oluştur
            </button>
          )}
        </div>
      ) : (
        <div className="card-grid">
          {filteredWorkouts.map((wod) => (
            <article
              key={wod.id}
              id={`wod-card-${wod.id}`}
              className="surface wod-card"
              role="button"
              tabIndex={0}
              onClick={() => setSelectedWorkoutId(wod.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedWorkoutId(wod.id);
                }
              }}
            >
              <div className="wod-card-top">
                <span className="tag tag-accent">{FORMAT_LABELS[wod.primaryFormat].short}</span>
                {wod.benchmarkGroup ? (
                  <span className="tag tag-gold">
                    <Trophy size={11} /> {wod.benchmarkGroup}
                  </span>
                ) : wod.isCustom ? (
                  <span className="tag tag-work">Özel WOD</span>
                ) : (
                  <span className="tag">{wod.blocks.length} Blok</span>
                )}
              </div>

              <div>
                <h2 className="wod-card-title">{wod.title}</h2>
                <div className="text-xs" style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 4 }}>
                  {wod.focus}
                </div>
              </div>

              <p className="wod-card-desc">{wod.description}</p>

              <div className="chip-row">
                {(wod.equipmentByLevel?.[preferences.level] ?? wod.equipment)
                  .slice(0, 3)
                  .map((eq) => (
                    <span key={eq} className="tag">
                      {EQUIPMENT_LABELS[eq]}
                    </span>
                  ))}
              </div>

              <div className="wod-meta-row">
                <span className="wod-meta-item">
                  <Clock size={14} /> ~{wod.estimatedMinutes} dk
                </span>
                <span className="wod-meta-item" style={{ marginLeft: 'auto', color: 'var(--text-primary)', fontWeight: 600 }}>
                  {LEVEL_META[preferences.level].label} Reçetesini Aç →
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
