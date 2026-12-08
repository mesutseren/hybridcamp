import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  Flame,
  HeartPulse,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Wind,
} from 'lucide-react';
import { FORMAT_LABELS, LEVEL_META } from '../types/training';
import type {
  Movement,
  PersonalRecord,
  ProgramDay,
  ProgramProgress,
  ProgramWeek,
  TimerPresetPayload,
  TrainingProgram,
  UserPreferences,
} from '../types/training';
import { formatPrescriptionWeight, formatRestReadable } from '../utils/units';
import { recommendMobilityForMovements } from '../utils/mobilityMatch';
import { MovementAnimation } from './MovementAnimation';

export interface ProgramsViewProps {
  programs: TrainingProgram[];
  movementMap: Record<string, Movement>;
  preferences: UserPreferences;
  personalRecords: Record<string, PersonalRecord>;
  progress: ProgramProgress;
  onToggleDayComplete: (dayId: string) => void;
  onResetProgramProgress: (programId: string, dayIds: string[]) => void;
  onLaunchTimer: (payload: TimerPresetPayload) => void;
  onInspectMovement: (movement: Movement) => void;
  onLaunchMobility?: (routineId: string) => void;
}

function getProgramStats(program: TrainingProgram, completedDayIds: Record<string, string>) {
  const allDays = program.weeks.flatMap((w) => w.days);
  const allDayIds = allDays.map((d) => d.id);
  const completedCount = allDays.filter((d) => Boolean(completedDayIds[d.id])).length;
  const totalCount = allDays.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return { allDays, allDayIds, completedCount, totalCount, percent };
}

function formatShortTrDate(iso?: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
}

export const ProgramsView: React.FC<ProgramsViewProps> = ({
  programs,
  movementMap,
  preferences,
  personalRecords,
  progress,
  onToggleDayComplete,
  onResetProgramProgress,
  onLaunchTimer,
  onInspectMovement,
  onLaunchMobility,
}) => {
  const defaultProgramId = useMemo(() => {
    const levelMatch = programs.find((p) => p.targetLevels.includes(preferences.level));
    return levelMatch?.id ?? programs[0]?.id ?? '';
  }, [programs, preferences.level]);

  const [selectedProgramId, setSelectedProgramId] = useState<string>(defaultProgramId);
  const [selectedWeekNum, setSelectedWeekNum] = useState<number>(1);
  const [confirmReset, setConfirmReset] = useState(false);

  const completedDayIds = progress?.completedDayIds ?? {};

  const selectedProgram = useMemo(() => {
    if (programs.length === 0) return null;
    return programs.find((p) => p.id === selectedProgramId) ?? programs[0];
  }, [programs, selectedProgramId]);

  const selectedWeek: ProgramWeek | null = useMemo(() => {
    if (!selectedProgram || selectedProgram.weeks.length === 0) return null;
    return (
      selectedProgram.weeks.find((w) => w.weekNumber === selectedWeekNum) ??
      selectedProgram.weeks[0]
    );
  }, [selectedProgram, selectedWeekNum]);

  const handleSelectProgram = (program: TrainingProgram) => {
    setSelectedProgramId(program.id);
    setConfirmReset(false);
    // Tamamlanmamış ilk haftaya otomatik odaklan
    const firstOpenWeek = program.weeks.find((w) =>
      w.days.some((d) => !completedDayIds[d.id])
    );
    setSelectedWeekNum(firstOpenWeek?.weekNumber ?? program.weeks[0]?.weekNumber ?? 1);
  };

  const launchDayInTimer = (program: TrainingProgram, week: ProgramWeek, day: ProgramDay) => {
    const level = preferences.level;
    const summary = day.exercises.map((ex) => {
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

    const firstExRest = day.exercises[0]?.byLevel[level]?.restSec;
    const derivedDuration = day.durationSec ?? Math.max(300, day.estimatedMinutes * 60);

    onLaunchTimer({
      title: `${program.title} · H${week.weekNumber} G${day.dayNumber} — ${day.title}`,
      format: day.mainFormat,
      durationSec: derivedDuration,
      timeCapSec:
        day.mainFormat === 'for_time' || day.mainFormat === 'chipper'
          ? derivedDuration
          : undefined,
      rounds: day.rounds ?? day.exercises[0]?.byLevel[level]?.sets ?? 4,
      workSec: day.workSec ?? (day.mainFormat === 'tabata' ? 20 : undefined),
      restSec: day.restBetweenRoundsSec ?? day.restBetweenSetsSec ?? firstExRest ?? 60,
      restBetweenSetsSec: day.restBetweenSetsSec ?? firstExRest ?? 90,
      restBetweenMovementsSec: 15,
      intervalSec: 60,
      movementSummary: summary,
      sourceWorkoutId: day.linkedWorkoutId ?? day.id,
    });
  };

  if (!selectedProgram || !selectedWeek) {
    return (
      <section>
        <div className="page-header">
          <div>
            <h1 className="page-title">4 Haftalık Programlar</h1>
            <p className="page-subtitle">Henüz tanımlı bir antrenman programı bulunmuyor.</p>
          </div>
        </div>
        <div className="surface empty-state">Program verisi yüklenemedi.</div>
      </section>
    );
  }

  const activeStats = getProgramStats(selectedProgram, completedDayIds);
  const weekCompletedCount = selectedWeek.days.filter((d) =>
    Boolean(completedDayIds[d.id])
  ).length;

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">4 Haftalık Programlar</h1>
          <p className="page-subtitle">
            Kademeli ilerleyen haftalık fonksiyonel antrenman blokları. Tüm ağırlık, varyasyon ve
            dinlenme süreleri seçili <strong>{LEVEL_META[preferences.level].label}</strong> seviyene
            ve <strong>{preferences.unit.toUpperCase()}</strong> birimine göre otomatik ölçeklenir.
          </p>
        </div>

        <div className="chip-row">
          <span className="tag tag-accent">
            <Target size={13} /> {LEVEL_META[preferences.level].label} ({LEVEL_META[preferences.level].badge})
          </span>
          <span className="tag tag-work">
            <CheckCircle2 size={13} /> %{activeStats.percent} Tamamlandı
          </span>
        </div>
      </div>

      {/* Program Seçici Kartları */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {programs.map((program) => {
          const isSelected = program.id === selectedProgram.id;
          const stats = getProgramStats(program, completedDayIds);
          const fitsUserLevel = program.targetLevels.includes(preferences.level);

          return (
            <button
              key={program.id}
              type="button"
              className="surface"
              onClick={() => handleSelectProgram(program)}
              style={{
                padding: 18,
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                borderColor: isSelected ? 'var(--accent)' : undefined,
                boxShadow: isSelected ? '0 0 0 1px var(--accent)' : undefined,
                transition: 'border-color 0.16s ease, transform 0.16s ease',
              }}
            >
              <div className="row-between" style={{ width: '100%', flexWrap: 'wrap', gap: 6 }}>
                <span className={`tag ${isSelected ? 'tag-accent' : ''}`}>
                  <Calendar size={12} /> {program.weeksCount} Hafta · Haftada {program.daysPerWeek}{' '}
                  Gün
                </span>
                {fitsUserLevel && <span className="tag tag-work">Seviyene Uygun</span>}
              </div>

              <div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.45rem', fontWeight: 800, textTransform: 'uppercase' }}
                >
                  {program.title}
                </div>
                <div className="text-sm muted" style={{ marginTop: 3 }}>
                  {program.subtitle}
                </div>
              </div>

              <div className="chip-row">
                {program.targetLevels.map((lvl) => (
                  <span key={lvl} className="tag text-xs">
                    {LEVEL_META[lvl].label}
                  </span>
                ))}
              </div>

              {/* İlerleme Çubuğu */}
              <div style={{ width: '100%', marginTop: 'auto', paddingTop: 6 }}>
                <div className="row-between text-xs" style={{ marginBottom: 5 }}>
                  <span className="muted">İlerleme</span>
                  <span className="font-mono" style={{ fontWeight: 700 }}>
                    {stats.completedCount}/{stats.totalCount} gün · %{stats.percent}
                  </span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: 7,
                    borderRadius: 99,
                    background: 'var(--bg-elevated)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${stats.percent}%`,
                      height: '100%',
                      background: stats.percent === 100 ? 'var(--work)' : 'var(--accent)',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Seçili Program Özeti + Hafta Seçici */}
      <div className="surface" style={{ padding: 20, marginBottom: 18 }}>
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 14, marginBottom: 16 }}>
          <div style={{ maxWidth: 720 }}>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 800, textTransform: 'uppercase' }}>
              {selectedProgram.title}
            </h2>
            <p className="text-sm muted" style={{ margin: '6px 0 0' }}>
              {selectedProgram.description}
            </p>
          </div>

          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={activeStats.completedCount === 0}
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw size={14} /> İlerlemeyi Sıfırla
              </button>
            ) : (
              <div className="row" style={{ gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onResetProgramProgress(selectedProgram.id, activeStats.allDayIds);
                    setConfirmReset(false);
                  }}
                >
                  Emin misin? Sıfırla
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Vazgeç
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Hafta 1 - 4 Seçim Hapları */}
        <div
          className="chip-row"
          role="tablist"
          aria-label="Program Haftaları"
          style={{ marginBottom: 16 }}
        >
          {selectedProgram.weeks.map((week) => {
            const isWeekActive = week.weekNumber === selectedWeek.weekNumber;
            const doneInWeek = week.days.filter((d) =>
              Boolean(completedDayIds[d.id])
            ).length;
            const allDoneInWeek = week.days.length > 0 && doneInWeek === week.days.length;

            return (
              <button
                key={week.weekNumber}
                type="button"
                role="tab"
                aria-selected={isWeekActive}
                className={`chip ${isWeekActive ? 'active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}
                onClick={() => setSelectedWeekNum(week.weekNumber)}
              >
                {allDoneInWeek && (
                  <CheckCircle2
                    size={14}
                    style={{ color: isWeekActive ? 'inherit' : 'var(--work)' }}
                  />
                )}
                <span>{week.weekNumber}. Hafta</span>
                <span className="font-mono text-xs" style={{ opacity: 0.8 }}>
                  {doneInWeek}/{week.days.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Seçili Haftanın Tema & Hedef Bandı */}
        <div
          className="surface-elevated"
          style={{
            padding: 14,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: 240 }}>
            <div className="row" style={{ gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <span className="tag tag-accent">{selectedWeek.weekNumber}. Hafta Teması</span>
              <strong style={{ fontSize: '1rem' }}>{selectedWeek.theme}</strong>
            </div>
            <p className="text-sm muted" style={{ margin: 0 }}>
              <strong>Haftalık Hedef:</strong> {selectedWeek.goal}
            </p>
          </div>

          <span
            className={`tag font-mono ${
              weekCompletedCount === selectedWeek.days.length ? 'tag-work' : ''
            }`}
          >
            {weekCompletedCount}/{selectedWeek.days.length} Gün Tamamlandı
          </span>
        </div>
      </div>

      {/* Günlük Antrenman Kartları (Gün 1–5) */}
      <div className="stack">
        {selectedWeek.days.map((day) => {
          const completedAt = completedDayIds[day.id];
          const isCompleted = Boolean(completedAt);
          const completedDateLabel = formatShortTrDate(completedAt);
          const isRest = Boolean(day.isRestDay);
          const dayFlow = recommendMobilityForMovements(
            day.exercises.map((ex) => ex.movementId),
            { isRestDay: isRest }
          );

          const renderDayExercises = () =>
            day.exercises.length > 0 ? (
              <div className="exercise-list">
                {day.exercises.map((ex, idx) => {
                  const mov = movementMap[ex.movementId];
                  const pres = ex.byLevel[preferences.level];
                  const userPr = personalRecords[ex.movementId]?.oneRepMaxKg;
                  const weightLabel = pres.weightKg
                    ? formatPrescriptionWeight(
                        pres.weightKg,
                        preferences.gender,
                        preferences.unit,
                        userPr
                      )
                    : null;
                  const displayName = mov?.name ?? ex.movementId;

                  return (
                    <div key={`${day.id}-${ex.movementId}-${idx}`} className="exercise-row">
                      <div
                        className="exercise-thumb"
                        role={mov ? 'button' : undefined}
                        tabIndex={mov ? 0 : undefined}
                        aria-label={mov ? `${mov.name} tekniğini incele` : undefined}
                        style={{ cursor: mov ? 'pointer' : 'default' }}
                        onClick={() => mov && onInspectMovement(mov)}
                        onKeyDown={(e) => {
                          if (mov && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            onInspectMovement(mov);
                          }
                        }}
                        title={mov ? `${mov.name} tekniğini incele` : undefined}
                      >
                        {mov ? (
                          <MovementAnimation
                            media={mov.media}
                            compact
                            movementName={mov.name}
                          />
                        ) : (
                          <span className="font-mono text-xs muted">WOD</span>
                        )}
                      </div>

                      <div>
                        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                          {mov ? (
                            <button
                              type="button"
                              onClick={() => onInspectMovement(mov)}
                              style={{
                                border: 'none',
                                background: 'transparent',
                                padding: 0,
                                color: 'var(--text-primary)',
                                fontWeight: 700,
                                fontSize: '0.98rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                textDecoration: 'underline',
                                textDecorationColor: 'var(--border-strong)',
                                textUnderlineOffset: 3,
                              }}
                            >
                              {displayName}
                              <Eye size={13} style={{ color: 'var(--accent)' }} />
                            </button>
                          ) : (
                            <strong>{displayName}</strong>
                          )}

                          {pres.variationOverride && (
                            <span className="tag tag-accent">{pres.variationOverride}</span>
                          )}
                        </div>

                        {mov && (
                          <div className="text-xs muted" style={{ marginTop: 2 }}>
                            {mov.turkishSubtitle}
                          </div>
                        )}

                        <div className="exercise-specs">
                          <span className="spec-pill">
                            {pres.sets ? `${pres.sets}×${pres.reps}` : pres.reps}
                          </span>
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
                            className="btn btn-secondary btn-sm"
                            onClick={() => onInspectMovement(mov)}
                          >
                            Teknik
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null;

          return (
            <article
              key={day.id}
              className="surface"
              style={{
                padding: 20,
                borderLeft: isCompleted
                  ? '4px solid var(--work)'
                  : isRest
                    ? '4px solid var(--rest)'
                    : '4px solid var(--accent)',
              }}
            >
              {/* Kart Üst Satırı */}
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div className="chip-row" style={{ marginBottom: 6 }}>
                    <span className="tag font-mono">{day.dayLabel}</span>
                    {isRest ? (
                      <span className="tag tag-rest">
                        <HeartPulse size={12} /> Aktif Dinlenme & Mobilite
                      </span>
                    ) : (
                      <span className="tag tag-accent">
                        <Flame size={12} /> {FORMAT_LABELS[day.mainFormat].short}
                      </span>
                    )}
                    <span className="tag">
                      <Clock size={12} /> ~{day.estimatedMinutes} dk
                    </span>
                    <span className="tag tag-gold">{day.focus}</span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, textTransform: 'uppercase' }}>
                    {day.title}
                  </h3>
                </div>

                {/* Tamamlandı / Tamamla Düğmesi */}
                <div className="row" style={{ gap: 8 }}>
                  {isCompleted && completedDateLabel && (
                    <span className="text-xs muted font-mono">{completedDateLabel}</span>
                  )}
                  <button
                    type="button"
                    className={`btn btn-sm ${isCompleted ? 'btn-work' : 'btn-secondary'}`}
                    onClick={() => onToggleDayComplete(day.id)}
                    aria-pressed={isCompleted}
                  >
                    {isCompleted ? <Check size={15} /> : <Circle size={15} />}
                    {isCompleted ? 'Tamamlandı' : 'Tamamla'}
                  </button>
                </div>
              </div>

              {/* Aktif Dinlenme / Toparlanma Günü İçeriği */}
              {isRest ? (
                <div className="stack-sm">
                  <div
                    className="surface-elevated"
                    style={{
                      padding: 14,
                      background: 'var(--rest-soft)',
                      borderColor: 'rgba(56, 189, 248, 0.25)',
                    }}
                  >
                    <div
                      className="row text-sm"
                      style={{ color: 'var(--rest)', fontWeight: 700, marginBottom: 6 }}
                    >
                      <Sparkles size={15} /> Mobilite & Toparlanma Rehberi
                    </div>
                    <p className="text-sm" style={{ margin: 0 }}>
                      {day.mainInstructions}
                    </p>
                  </div>

                  <div className="grid-2" style={{ gap: 10 }}>
                    <div className="surface-elevated" style={{ padding: 12 }}>
                      <div className="field-label" style={{ marginBottom: 4 }}>
                        Başlangıç / Akış
                      </div>
                      <p className="text-xs muted" style={{ margin: 0 }}>
                        {day.warmupNote}
                      </p>
                    </div>
                    <div className="surface-elevated" style={{ padding: 12 }}>
                      <div className="field-label" style={{ marginBottom: 4 }}>
                        Esneme & Nefes
                      </div>
                      <p className="text-xs muted" style={{ margin: 0 }}>
                        {day.cooldownNote}
                      </p>
                    </div>
                  </div>

                  {day.exercises.length > 0 && (
                    <>
                      <div className="chip-row" style={{ marginTop: 4 }}>
                        <span className="spec-pill">{FORMAT_LABELS[day.mainFormat].label}</span>
                        {day.rounds ? <span className="spec-pill">{day.rounds} Tur</span> : null}
                        {day.restBetweenRoundsSec ? (
                          <span className="spec-pill rest">
                            Tur Arası: {formatRestReadable(day.restBetweenRoundsSec)}
                          </span>
                        ) : null}
                      </div>
                      {renderDayExercises()}
                      <div
                        className="row"
                        style={{
                          justifyContent: 'flex-end',
                          gap: 8,
                          flexWrap: 'wrap',
                          paddingTop: 10,
                          borderTop: '1px solid var(--border-hairline)',
                        }}
                      >
                        {onLaunchMobility && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => onLaunchMobility(dayFlow.cooldown.id)}
                          >
                            <Wind size={14} style={{ color: 'var(--rest)' }} />{' '}
                            {dayFlow.cooldown.title} ({dayFlow.cooldown.durationMin} dk)
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => launchDayInTimer(selectedProgram, selectedWeek, day)}
                        >
                          <Play size={15} /> Toparlanma Akışını Başlat
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                /* Normal Antrenman Günü İçeriği */
                <div className="stack">
                  {/* 3 Adımlı Tek Akış Şeridi: Isınma → Ana Antrenman → Soğuma */}
                  <div className="flow-ribbon">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={!onLaunchMobility}
                      onClick={() => onLaunchMobility?.(dayFlow.warmup.id)}
                    >
                      <Sparkles size={13} style={{ color: 'var(--gold)' }} />
                      <span>
                        <strong>1. Isınma:</strong> {dayFlow.warmup.title} ({dayFlow.warmup.durationMin}{' '}
                        dk)
                      </span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => launchDayInTimer(selectedProgram, selectedWeek, day)}
                    >
                      <Play size={13} />
                      <span>
                        <strong>2. Ana Antrenman</strong> (Sayaç)
                      </span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={!onLaunchMobility}
                      onClick={() => onLaunchMobility?.(dayFlow.cooldown.id)}
                    >
                      <Wind size={13} style={{ color: 'var(--rest)' }} />
                      <span>
                        <strong>3. Soğuma:</strong> {dayFlow.cooldown.durationMin} dk Esneme
                      </span>
                    </button>
                  </div>

                  {/* Isınma Özeti */}
                  <div className="surface-elevated" style={{ padding: '10px 14px' }}>
                    <span
                      className="text-xs"
                      style={{
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: 'var(--gold)',
                        marginRight: 8,
                      }}
                    >
                      Isınma:
                    </span>
                    <span className="text-sm muted">{day.warmupNote}</span>
                  </div>

                  {/* Ana Antrenman Talimatları & Süre / Dinlenme Parametreleri */}
                  <div>
                    <div className="chip-row" style={{ marginBottom: 8 }}>
                      <span className="spec-pill">{FORMAT_LABELS[day.mainFormat].label}</span>
                      {day.durationSec ? (
                        <span className="spec-pill">
                          Süre: {formatRestReadable(day.durationSec)}
                        </span>
                      ) : null}
                      {day.rounds ? <span className="spec-pill">{day.rounds} Tur</span> : null}
                      {day.workSec ? (
                        <span className="spec-pill">
                          Çalışma: {formatRestReadable(day.workSec)}
                        </span>
                      ) : null}
                      {day.restBetweenSetsSec ? (
                        <span className="spec-pill rest">
                          Set Arası: {formatRestReadable(day.restBetweenSetsSec)}
                        </span>
                      ) : null}
                      {day.restBetweenRoundsSec ? (
                        <span className="spec-pill rest">
                          Tur Arası: {formatRestReadable(day.restBetweenRoundsSec)}
                        </span>
                      ) : null}
                    </div>

                    <p className="text-sm" style={{ margin: 0 }}>
                      {day.mainInstructions}
                    </p>

                    {/* Seviyeye Uyarlı Hareket Listesi */}
                    {renderDayExercises()}
                  </div>

                  {/* Soğuma & Zamanlayıcı Başlat Alt Bandı */}
                  <div
                    className="row-between"
                    style={{
                      flexWrap: 'wrap',
                      gap: 12,
                      paddingTop: 12,
                      borderTop: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div
                      className="row text-xs muted"
                      style={{ flex: 1, minWidth: 220, alignItems: 'flex-start' }}
                    >
                      <Wind size={14} style={{ flexShrink: 0, marginTop: 2, color: 'var(--rest)' }} />
                      <span>
                        <strong>Soğuma:</strong> {day.cooldownNote}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => launchDayInTimer(selectedProgram, selectedWeek, day)}
                    >
                      <Play size={16} /> Günün Antrenmanını Zamanlayıcıda Başlat
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
