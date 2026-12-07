import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  Dumbbell,
  HeartPulse,
  ListChecks,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Wind,
} from 'lucide-react';
import {
  MOBILITY_CATEGORY_LABELS,
  MOBILITY_ZONE_LABELS,
} from '../types/training';
import type {
  MobilityCategory,
  MobilityProgress,
  MobilityRoutine,
  MobilityZone,
  Movement,
} from '../types/training';
import {
  playCountdownBeep,
  playFinishFanfare,
  playGoBeep,
  playRestBeep,
} from '../utils/audio';
import { formatSeconds } from '../utils/units';

export interface MobilityViewProps {
  routines: MobilityRoutine[];
  movementMap: Record<string, Movement>;
  progress: MobilityProgress;
  soundEnabled: boolean;
  onCompleteRoutine: (routineId: string) => void;
  onInspectMovement: (movement: Movement) => void;
}

type PlayerPhase = 'idle' | 'transition' | 'active' | 'completed';

interface PlayerState {
  phase: PlayerPhase;
  drillIndex: number;
  remainingSec: number;
  isRunning: boolean;
}

const TRANSITION_SEC = 5;

const CATEGORIES: MobilityCategory[] = ['warmup', 'cooldown', 'joint_care', 'active_recovery'];
const ZONES: MobilityZone[] = ['shoulder', 'hip', 'back', 'wrist', 'ankle', 'full_body'];

function getCategoryTagClass(category: MobilityCategory): string {
  switch (category) {
    case 'warmup':
      return 'tag-accent';
    case 'cooldown':
      return 'tag-rest';
    case 'joint_care':
      return 'tag-gold';
    case 'active_recovery':
      return 'tag-work';
  }
}

export const MobilityView: React.FC<MobilityViewProps> = ({
  routines,
  movementMap,
  progress,
  soundEnabled,
  onCompleteRoutine,
  onInspectMovement,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | MobilityCategory>('all');
  const [selectedZone, setSelectedZone] = useState<'all' | MobilityZone>('all');
  const [activeRoutineId, setActiveRoutineId] = useState<string | null>(null);

  const [player, setPlayer] = useState<PlayerState>({
    phase: 'idle',
    drillIndex: 0,
    remainingSec: 0,
    isRunning: false,
  });

  const soundEnabledRef = useRef(soundEnabled);
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const onCompleteRef = useRef(onCompleteRoutine);
  useEffect(() => {
    onCompleteRef.current = onCompleteRoutine;
  }, [onCompleteRoutine]);

  const completedThisRunRef = useRef(false);

  const activeRoutine = useMemo(
    () => routines.find((r) => r.id === activeRoutineId) ?? null,
    [routines, activeRoutineId]
  );

  const filteredRoutines = useMemo(() => {
    return routines.filter((routine) => {
      if (selectedCategory !== 'all' && routine.category !== selectedCategory) {
        return false;
      }
      if (selectedZone !== 'all' && !routine.targetZones.includes(selectedZone)) {
        return false;
      }
      return true;
    });
  }, [routines, selectedCategory, selectedZone]);

  const summaryStats = useMemo(() => {
    const totalDrills = routines.reduce((sum, r) => sum + r.drills.length, 0);
    const totalCompletions = Object.values(progress.completedRoutineCounts).reduce(
      (sum, count) => sum + count,
      0
    );
    return {
      routineCount: routines.length,
      totalDrills,
      totalCompletions,
    };
  }, [routines, progress.completedRoutineCounts]);

  const markRoutineCompletedOnce = (routineId: string) => {
    if (completedThisRunRef.current) return;
    completedThisRunRef.current = true;
    onCompleteRef.current(routineId);
  };

  // Rehberli mobilite zamanlayıcı döngüsü (1 sn adımlı, StrictMode güvenli)
  useEffect(() => {
    if (!activeRoutine || !player.isRunning) return;
    if (player.phase !== 'transition' && player.phase !== 'active') return;

    const currentDrill = activeRoutine.drills[player.drillIndex];
    if (!currentDrill) return;

    const timerId = window.setTimeout(() => {
      const soundOn = soundEnabledRef.current;

      if (player.phase === 'transition') {
        const nextSec = player.remainingSec - 1;
        if (nextSec > 0) {
          if (nextSec <= 3) {
            playCountdownBeep(soundOn);
          }
          setPlayer((prev) => ({ ...prev, remainingSec: nextSec }));
        } else {
          playGoBeep(soundOn);
          setPlayer((prev) => ({
            ...prev,
            phase: 'active',
            remainingSec: currentDrill.durationSec,
          }));
        }
        return;
      }

      // Aktif hareket fazı
      const nextSec = player.remainingSec - 1;
      const halfSec = Math.floor(currentDrill.durationSec / 2);

      if (nextSec > 0) {
        if (currentDrill.bilateral && nextSec === halfSec) {
          playCountdownBeep(soundOn);
        } else if (nextSec <= 3) {
          playCountdownBeep(soundOn);
        }
        setPlayer((prev) => ({ ...prev, remainingSec: nextSec }));
        return;
      }

      // Mevcut hareket tamamlandı
      const isLastDrill = player.drillIndex >= activeRoutine.drills.length - 1;
      if (isLastDrill) {
        playFinishFanfare(soundOn);
        setPlayer((prev) => ({
          ...prev,
          phase: 'completed',
          remainingSec: 0,
          isRunning: false,
        }));
        markRoutineCompletedOnce(activeRoutine.id);
      } else {
        playRestBeep(soundOn);
        setPlayer((prev) => ({
          ...prev,
          phase: 'transition',
          drillIndex: prev.drillIndex + 1,
          remainingSec: TRANSITION_SEC,
        }));
      }
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [activeRoutine, player]);

  const handleOpenRoutine = (routine: MobilityRoutine, autoStart: boolean) => {
    completedThisRunRef.current = false;
    setActiveRoutineId(routine.id);
    if (autoStart) {
      playCountdownBeep(soundEnabled);
      setPlayer({
        phase: 'transition',
        drillIndex: 0,
        remainingSec: TRANSITION_SEC,
        isRunning: true,
      });
    } else {
      setPlayer({
        phase: 'idle',
        drillIndex: 0,
        remainingSec: routine.drills[0]?.durationSec ?? 45,
        isRunning: false,
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setActiveRoutineId(null);
    setPlayer({
      phase: 'idle',
      drillIndex: 0,
      remainingSec: 0,
      isRunning: false,
    });
  };

  const handleTogglePlayPause = () => {
    if (!activeRoutine) return;

    if (player.phase === 'completed') {
      completedThisRunRef.current = false;
      playCountdownBeep(soundEnabled);
      setPlayer({
        phase: 'transition',
        drillIndex: 0,
        remainingSec: TRANSITION_SEC,
        isRunning: true,
      });
      return;
    }

    if (player.phase === 'idle') {
      playCountdownBeep(soundEnabled);
      setPlayer((prev) => ({
        ...prev,
        phase: 'transition',
        remainingSec: TRANSITION_SEC,
        isRunning: true,
      }));
      return;
    }

    setPlayer((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  };

  const handlePrevDrill = () => {
    if (!activeRoutine) return;
    const prevIdx = Math.max(0, player.drillIndex - 1);
    const targetDrill = activeRoutine.drills[prevIdx];
    if (!targetDrill) return;

    setPlayer((prev) => ({
      phase: prev.isRunning ? 'transition' : 'idle',
      drillIndex: prevIdx,
      remainingSec: prev.isRunning ? TRANSITION_SEC : targetDrill.durationSec,
      isRunning: prev.isRunning,
    }));
  };

  const handleNextOrSkip = () => {
    if (!activeRoutine) return;

    if (player.phase === 'transition') {
      const drill = activeRoutine.drills[player.drillIndex];
      if (!drill) return;
      playGoBeep(soundEnabled);
      setPlayer((prev) => ({
        ...prev,
        phase: 'active',
        remainingSec: drill.durationSec,
      }));
      return;
    }

    const isLastDrill = player.drillIndex >= activeRoutine.drills.length - 1;
    if (isLastDrill) {
      playFinishFanfare(soundEnabled);
      setPlayer((prev) => ({
        ...prev,
        phase: 'completed',
        remainingSec: 0,
        isRunning: false,
      }));
      markRoutineCompletedOnce(activeRoutine.id);
      return;
    }

    const nextIdx = player.drillIndex + 1;
    const nextDrill = activeRoutine.drills[nextIdx];
    if (!nextDrill) return;

    if (player.isRunning) {
      playRestBeep(soundEnabled);
      setPlayer({
        phase: 'transition',
        drillIndex: nextIdx,
        remainingSec: TRANSITION_SEC,
        isRunning: true,
      });
    } else {
      setPlayer({
        phase: 'idle',
        drillIndex: nextIdx,
        remainingSec: nextDrill.durationSec,
        isRunning: false,
      });
    }
  };

  const handleResetRoutine = () => {
    if (!activeRoutine) return;
    completedThisRunRef.current = false;
    setPlayer({
      phase: 'idle',
      drillIndex: 0,
      remainingSec: activeRoutine.drills[0]?.durationSec ?? 45,
      isRunning: false,
    });
  };

  const handleJumpToDrill = (index: number) => {
    if (!activeRoutine) return;
    const targetDrill = activeRoutine.drills[index];
    if (!targetDrill) return;

    if (player.phase === 'completed') {
      completedThisRunRef.current = false;
    }

    const keepRunning = player.isRunning && player.phase !== 'completed';
    if (keepRunning) {
      playGoBeep(soundEnabled);
    }

    setPlayer({
      phase: keepRunning ? 'active' : 'idle',
      drillIndex: index,
      remainingSec: targetDrill.durationSec,
      isRunning: keepRunning,
    });
  };

  // =========================================================================
  // REHBERLİ MOBİLİTE OYNATICISI EKRANI
  // =========================================================================
  if (activeRoutine) {
    const drills = activeRoutine.drills;
    const currentDrill = drills[player.drillIndex] ?? drills[0];
    const completedCount = progress.completedRoutineCounts[activeRoutine.id] ?? 0;

    const halfSec = currentDrill ? Math.floor(currentDrill.durationSec / 2) : 0;
    const isSecondSide =
      Boolean(currentDrill?.bilateral) &&
      player.phase === 'active' &&
      player.remainingSec <= halfSec;

    const routineProgressPct =
      player.phase === 'completed'
        ? 100
        : Math.round(
            ((player.drillIndex +
              (player.phase === 'active' && currentDrill
                ? (currentDrill.durationSec - player.remainingSec) / currentDrill.durationSec
                : 0)) /
              Math.max(1, drills.length)) *
              100
          );

    const currentPhaseTotal =
      player.phase === 'transition'
        ? TRANSITION_SEC
        : currentDrill?.durationSec ?? 1;

    const currentPhaseElapsedPct =
      player.phase === 'completed'
        ? 100
        : player.phase === 'idle'
          ? 0
          : Math.min(
              100,
              Math.max(0, ((currentPhaseTotal - player.remainingSec) / Math.max(1, currentPhaseTotal)) * 100)
            );

    const stageBorderClass =
      player.phase === 'active'
        ? 'phase-work'
        : player.phase === 'transition'
          ? 'phase-prep'
          : '';

    const phaseBadgeClass =
      player.phase === 'active'
        ? 'work'
        : player.phase === 'transition'
          ? 'prep'
          : player.phase === 'completed'
            ? 'done'
            : 'idle';

    const phaseLabel =
      player.phase === 'transition'
        ? 'HAZIRLIK / GEÇİŞ'
        : player.phase === 'active'
          ? 'UYGULA'
          : player.phase === 'completed'
            ? 'TAMAMLANDI'
            : 'BAŞLAMAYA HAZIR';

    const digitColorClass =
      player.phase === 'active'
        ? 'work'
        : player.phase === 'transition'
          ? 'prep'
          : '';

    const relatedMovements = activeRoutine.relatedMovementIds
      .map((id) => movementMap[id])
      .filter((m): m is Movement => Boolean(m));

    return (
      <section>
        {/* Üst Geri Dönüş & Başlık Çubuğu */}
        <div className="page-header" style={{ marginBottom: 18 }}>
          <div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ marginBottom: 10, paddingLeft: 0 }}
              onClick={handleBackToList}
            >
              <ArrowLeft size={15} /> Tüm Mobilite Akışlarına Dön
            </button>
            <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
              <span className={`tag ${getCategoryTagClass(activeRoutine.category)}`}>
                {MOBILITY_CATEGORY_LABELS[activeRoutine.category]}
              </span>
              <span className="tag font-mono">{activeRoutine.estimatedMinutes} dk</span>
              <span className="tag font-mono">{drills.length} Hareket</span>
              {completedCount > 0 && (
                <span className="tag tag-work">
                  <CheckCircle2 size={12} /> {completedCount} kez tamamlandı
                </span>
              )}
            </div>
            <h1 className="page-title">{activeRoutine.title}</h1>
            <p className="page-subtitle">{activeRoutine.summary}</p>
          </div>
        </div>

        {/* Genel Akış İlerleme Çubuğu */}
        <div className="surface" style={{ padding: '12px 16px', marginBottom: 18 }}>
          <div className="row-between" style={{ marginBottom: 6, flexWrap: 'wrap' }}>
            <span className="text-xs muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {player.phase === 'completed'
                ? `Tüm Akış Tamamlandı (${drills.length} / ${drills.length})`
                : `Hareket ${player.drillIndex + 1} / ${drills.length} · ${currentDrill?.name ?? ''}`}
            </span>
            <span className="font-mono text-xs" style={{ fontWeight: 700 }}>
              %{routineProgressPct}
            </span>
          </div>
          <div
            style={{
              width: '100%',
              height: 8,
              borderRadius: 99,
              background: 'var(--bg-elevated)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${routineProgressPct}%`,
                height: '100%',
                background: player.phase === 'completed' ? 'var(--work)' : 'var(--accent)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <div className="timer-shell">
          {/* Sol: Rehberli Mobilite Oynatıcı Sahnesi */}
          <div className={`surface timer-stage ${stageBorderClass}`}>
            <div className={`timer-phase-label ${phaseBadgeClass}`}>{phaseLabel}</div>

            {player.phase === 'completed' ? (
              <div style={{ padding: '18px 8px', maxWidth: 480 }}>
                <CheckCircle2 size={54} style={{ color: 'var(--work)', marginBottom: 12 }} />
                <h2 style={{ fontSize: '2rem', textTransform: 'uppercase', marginBottom: 8 }}>
                  Harika İş — Akış Tamamlandı!
                </h2>
                <p className="text-sm muted" style={{ margin: '0 0 18px' }}>
                  <strong>{activeRoutine.title}</strong> başarıyla tamamlandı ve ilerleme kaydına
                  eklendi ({completedCount} kez tamamlandı).
                </p>
                <div className="timer-controls">
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    onClick={handleTogglePlayPause}
                  >
                    <RotateCcw size={18} /> Akışı Tekrar Başlat
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-lg"
                    onClick={handleBackToList}
                  >
                    <ArrowLeft size={18} /> Diğer Akışlara Dön
                  </button>
                </div>
              </div>
            ) : (
              <>
                {player.phase === 'transition' && currentDrill && (
                  <div className="text-sm" style={{ color: 'var(--gold)', fontWeight: 700, marginBottom: 2 }}>
                    Sıradaki Hareket İçin Pozisyon Al: {currentDrill.name}
                  </div>
                )}

                <div className={`timer-digits ${digitColorClass}`} aria-live="polite">
                  {formatSeconds(player.remainingSec)}
                </div>

                {/* Mevcut Faz İlerleme Çubuğu */}
                <div className="timer-progress-bar">
                  <div
                    className={`timer-progress-fill ${player.phase === 'active' ? 'work' : ''}`}
                    style={{ width: `${currentPhaseElapsedPct}%` }}
                  />
                </div>

                {/* Çift Yönlü (Bilateral) Yarı Süre Uyarısı */}
                {currentDrill?.bilateral && (
                  <div
                    className={`mobility-bilateral-banner ${isSecondSide ? 'switched' : ''}`}
                    role="status"
                  >
                    <ArrowLeftRight size={17} />
                    {isSecondSide ? (
                      <span>⇄ Yarı Süre — Diğer Tarafa Geç!</span>
                    ) : (
                      <span>
                        Çift Yönlü Hareket · İlk Taraf ({formatSeconds(halfSec)} kaldığında taraf
                        değiştir)
                      </span>
                    )}
                  </div>
                )}

                {/* Oynatıcı Kontrolleri */}
                <div className="timer-controls">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handlePrevDrill}
                    disabled={player.drillIndex === 0 && player.phase === 'idle'}
                    title="Önceki hareket"
                  >
                    <SkipBack size={16} /> Önceki
                  </button>

                  <button
                    type="button"
                    id="btn-mobility-play-pause"
                    className={`btn btn-lg ${player.isRunning ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ minWidth: 168 }}
                    onClick={handleTogglePlayPause}
                  >
                    {player.isRunning ? (
                      <>
                        <Pause size={18} /> Duraklat
                      </>
                    ) : (
                      <>
                        <Play size={18} /> {player.phase === 'idle' ? 'Başlat' : 'Devam Et'}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleNextOrSkip}
                    title={
                      player.drillIndex >= drills.length - 1
                        ? 'Akışı tamamla'
                        : 'Sonraki harekete geç'
                    }
                  >
                    <SkipForward size={16} />{' '}
                    {player.drillIndex >= drills.length - 1 && player.phase !== 'transition'
                      ? 'Bitir'
                      : 'Sonraki / Atla'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={handleResetRoutine}
                    title="Baştan sıfırla"
                  >
                    <RotateCcw size={16} /> Sıfırla
                  </button>
                </div>

                {/* Aktif Hareket Talimat & Nefes Kartı */}
                {currentDrill && (
                  <div className="mobility-cue-box">
                    <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                      <div>
                        <div className="text-xs muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          Hareket {player.drillIndex + 1} / {drills.length}
                        </div>
                        <h2 style={{ fontSize: '1.45rem', textTransform: 'uppercase', marginTop: 2 }}>
                          {currentDrill.name}
                        </h2>
                        <div className="text-sm muted">{currentDrill.turkishSubtitle}</div>
                      </div>

                      <div className="chip-row">
                        <span className="tag font-mono">
                          <Clock size={12} /> {currentDrill.durationSec} sn
                        </span>
                        {currentDrill.bilateral && (
                          <span className="tag tag-gold">⇄ Çift Yönlü</span>
                        )}
                        {currentDrill.targetZones.map((zone) => (
                          <span key={zone} className="tag">
                            {MOBILITY_ZONE_LABELS[zone]}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.6 }}>
                      {currentDrill.instruction}
                    </p>

                    <div className="mobility-breath-row">
                      <Wind size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>
                        <strong>Nefes İpucu:</strong> {currentDrill.breathingCue}
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sağ: Tıklanabilir Akış Çalma Listesi & İlişkili Hareketler */}
          <aside className="stack">
            <div className="surface" style={{ padding: 18 }}>
              <div className="row-between" style={{ marginBottom: 12 }}>
                <div className="row" style={{ gap: 8 }}>
                  <ListChecks size={17} style={{ color: 'var(--accent)' }} />
                  <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>
                    Akış Listesi ({drills.length})
                  </h2>
                </div>
                <span className="text-xs muted">Tıkla & Atla</span>
              </div>

              <div className="stack-sm">
                {drills.map((drill, idx) => {
                  const isCurrent = player.phase !== 'completed' && idx === player.drillIndex;
                  const isDone =
                    player.phase === 'completed' || idx < player.drillIndex;

                  return (
                    <button
                      key={drill.id}
                      type="button"
                      className={`mobility-playlist-item ${isCurrent ? 'active' : isDone ? 'done' : ''}`}
                      onClick={() => handleJumpToDrill(idx)}
                    >
                      <span className="mobility-step-index">
                        {isDone ? <CheckCircle2 size={14} /> : String(idx + 1).padStart(2, '0')}
                      </span>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: '0.88rem',
                            lineHeight: 1.25,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {drill.name}
                        </div>
                        <div className="text-xs muted" style={{ marginTop: 2 }}>
                          {drill.durationSec} sn
                          {drill.bilateral ? ' · ⇄ Çift Yönlü' : ''}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {relatedMovements.length > 0 && (
              <div className="surface" style={{ padding: 16 }}>
                <div className="row" style={{ gap: 7, marginBottom: 8 }}>
                  <Dumbbell size={15} style={{ color: 'var(--accent)' }} />
                  <strong className="text-sm" style={{ textTransform: 'uppercase' }}>
                    İlişkili Hareketler
                  </strong>
                </div>
                <p className="text-xs muted" style={{ margin: '0 0 10px' }}>
                  Bu akış özellikle aşağıdaki hareketlerin tekniğini ve açısını destekler:
                </p>
                <div className="chip-row">
                  {relatedMovements.map((movement) => (
                    <button
                      key={movement.id}
                      type="button"
                      className="mobility-movement-chip"
                      onClick={() => onInspectMovement(movement)}
                    >
                      <Dumbbell size={12} /> {movement.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MOBİLİTE & ESNEME KÜTÜPHANESİ EKRANI
  // =========================================================================
  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Mobilite & Esneme</h1>
          <p className="page-subtitle">
            Antrenman öncesi eklemleri hazırlayan dinamik ısınma akışları, bilek/ayak bileği bakım
            rutinleri, WOD sonrası nabız düşürücü soğuma ve dinlenme günü aktif toparlanma rehberi.
          </p>
        </div>

        <div className="chip-row">
          <span className="tag tag-accent">
            <HeartPulse size={13} /> {summaryStats.routineCount} Rehberli Akış
          </span>
          <span className="tag">
            <Sparkles size={13} /> {summaryStats.totalDrills} Hareket
          </span>
          {summaryStats.totalCompletions > 0 && (
            <span className="tag tag-work">
              <CheckCircle2 size={13} /> {summaryStats.totalCompletions} Tamamlandı
            </span>
          )}
        </div>
      </div>

      {/* Kategori Filtreleri */}
      <div className="stack-sm" style={{ marginBottom: 22 }}>
        <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
          <span
            className="text-xs muted"
            style={{
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              minWidth: 74,
            }}
          >
            Kategori:
          </span>
          <div className="chip-row">
            <button
              type="button"
              className={`chip ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              Tümü ({routines.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {MOBILITY_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Bölge Filtreleri */}
        <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
          <span
            className="text-xs muted"
            style={{
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              minWidth: 74,
            }}
          >
            Bölge:
          </span>
          <div className="chip-row">
            <button
              type="button"
              className={`chip ${selectedZone === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedZone('all')}
            >
              Tüm Bölgeler
            </button>
            {ZONES.map((zone) => (
              <button
                key={zone}
                type="button"
                className={`chip ${selectedZone === zone ? 'active' : ''}`}
                onClick={() => setSelectedZone(zone)}
              >
                {MOBILITY_ZONE_LABELS[zone]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rutin Kartları */}
      {filteredRoutines.length === 0 ? (
        <div className="surface empty-state">
          <HeartPulse size={28} style={{ opacity: 0.45, marginBottom: 8 }} />
          <div style={{ fontWeight: 700, marginBottom: 4 }}>
            Seçili filtrelere uygun mobilite akışı bulunamadı
          </div>
          <p className="text-sm muted" style={{ margin: '0 0 14px' }}>
            Kategori veya bölge filtresini genişleterek tüm akışları görebilirsin.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedZone('all');
            }}
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {filteredRoutines.map((routine) => {
            const count = progress.completedRoutineCounts[routine.id] ?? 0;
            const totalWorkSec = routine.drills.reduce((sum, d) => sum + d.durationSec, 0);
            const relatedMovements = routine.relatedMovementIds
              .map((id) => movementMap[id])
              .filter((m): m is Movement => Boolean(m));

            return (
              <article
                key={routine.id}
                className="surface wod-card"
                style={{ cursor: 'default' }}
              >
                <div className="wod-card-top" style={{ flexWrap: 'wrap' }}>
                  <span className={`tag ${getCategoryTagClass(routine.category)}`}>
                    {MOBILITY_CATEGORY_LABELS[routine.category]}
                  </span>

                  {count > 0 ? (
                    <span className="tag tag-work">
                      <CheckCircle2 size={12} /> {count} kez tamamlandı
                    </span>
                  ) : (
                    <span className="tag font-mono">
                      <Clock size={12} /> {routine.estimatedMinutes} dk
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="wod-card-title">{routine.title}</h2>
                  <p className="wod-card-desc" style={{ marginTop: 6, WebkitLineClamp: 3 }}>
                    {routine.summary}
                  </p>
                </div>

                {/* Hedef Bölge Etiketleri */}
                <div className="chip-row">
                  {routine.targetZones.map((zone) => (
                    <span key={zone} className="tag">
                      {MOBILITY_ZONE_LABELS[zone]}
                    </span>
                  ))}
                </div>

                {/* En İyi Kullanım İpucu */}
                <div
                  className="surface-elevated"
                  style={{ padding: '9px 11px', fontSize: '0.8rem', lineHeight: 1.45 }}
                >
                  <span
                    className="text-xs"
                    style={{
                      color: 'var(--accent)',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    En İyi Kullanım:{' '}
                  </span>
                  <span className="muted">{routine.bestBefore}</span>
                </div>

                {/* İlişkili Hareketler */}
                {relatedMovements.length > 0 && (
                  <div>
                    <div
                      className="text-xs muted"
                      style={{
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: 6,
                      }}
                    >
                      İlişkili Hareketler
                    </div>
                    <div className="chip-row">
                      {relatedMovements.map((movement) => (
                        <button
                          key={movement.id}
                          type="button"
                          className="mobility-movement-chip"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectMovement(movement);
                          }}
                        >
                          <Dumbbell size={11} /> {movement.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Meta & Başlat */}
                <div className="wod-meta-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div className="row" style={{ gap: 12 }}>
                    <span className="wod-meta-item font-mono">
                      <Clock size={14} /> {routine.estimatedMinutes} dk
                    </span>
                    <span className="wod-meta-item font-mono">
                      <ListChecks size={14} /> {routine.drills.length} hareket (
                      {formatSeconds(totalWorkSec)})
                    </span>
                  </div>

                  <button
                    type="button"
                    id={`btn-start-${routine.id}`}
                    className="btn btn-primary btn-sm"
                    onClick={() => handleOpenRoutine(routine, true)}
                  >
                    <Play size={14} /> Akışı Başlat
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
