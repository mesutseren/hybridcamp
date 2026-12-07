import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Plus,
  Minus,
  CheckCircle2,
  Coffee,
  Flame,
  Volume2,
  BookmarkCheck,
} from 'lucide-react';
import type {
  TimerPresetPayload,
  UserPreferences,
  WodFormat,
  WorkoutLogEntry,
} from '../types/training';
import { FORMAT_LABELS } from '../types/training';
import {
  playCountdownBeep,
  playFinishFanfare,
  playGoBeep,
  playRestBeep,
} from '../utils/audio';
import { formatRestReadable, formatSeconds } from '../utils/units';

type TimerMode = 'for_time' | 'amrap' | 'emom' | 'interval' | 'strength';
type TimerPhase = 'idle' | 'prep' | 'work' | 'rest' | 'done';

interface TimerViewProps {
  preset: TimerPresetPayload | null;
  preferences: UserPreferences;
  onSaveQuickLog: (entry: Omit<WorkoutLogEntry, 'id'>) => void;
}

function mapFormatToTimerMode(format: WodFormat): TimerMode {
  if (format === 'amrap') return 'amrap';
  if (format === 'emom') return 'emom';
  if (format === 'tabata' || format === 'rounds_with_rest') return 'interval';
  if (format === 'strength') return 'strength';
  return 'for_time';
}

export const TimerView: React.FC<TimerViewProps> = ({
  preset,
  preferences,
  onSaveQuickLog,
}) => {
  const [mode, setMode] = useState<TimerMode>('interval');
  const [title, setTitle] = useState('Serbest Box Zamanlayıcısı');
  const [prepEnabled, setPrepEnabled] = useState(true);

  // Yapılandırma değerleri
  const [durationMin, setDurationMin] = useState(12); // AMRAP / For Time cap
  const [roundsTotal, setRoundsTotal] = useState(8); // EMOM / Interval / Strength
  const [workSec, setWorkSec] = useState(40);
  const [restSec, setRestSec] = useState(20);
  const [emomIntervalSec, setEmomIntervalSec] = useState(60);
  const [strengthRestSec, setStrengthRestSec] = useState(120);

  // Canlı zamanlayıcı durumu
  const [phase, setPhase] = useState<TimerPhase>('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [phaseTotalSec, setPhaseTotalSec] = useState(1);
  const [currentRound, setCurrentRound] = useState(1);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [extraReps, setExtraReps] = useState(0);

  // Hızlı hareket/set arası dinlenme sayacı (For Time & AMRAP içinde opsiyonel kullanım)
  const [quickRestSec, setQuickRestSec] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const soundRef = useRef(preferences.soundEnabled);
  soundRef.current = preferences.soundEnabled;

  // Dışarıdan gelen WOD / Blok ön ayarını yükle
  useEffect(() => {
    if (!preset) return;
    const mapped = mapFormatToTimerMode(preset.format);
    setMode(mapped);
    setTitle(preset.title);
    setIsRunning(false);
    setPhase('idle');
    setCurrentRound(1);
    setCompletedRounds(0);
    setExtraReps(0);
    setQuickRestSec(null);

    if (mapped === 'amrap' || mapped === 'for_time') {
      const mins = Math.max(1, Math.round((preset.durationSec ?? preset.timeCapSec ?? 600) / 60));
      setDurationMin(mins);
      setCurrentSec(mapped === 'amrap' ? mins * 60 : 0);
      setPhaseTotalSec(mins * 60);
    } else if (mapped === 'emom') {
      const iv = preset.intervalSec ?? 60;
      const r = preset.rounds ?? Math.max(1, Math.round((preset.durationSec ?? 600) / iv));
      setEmomIntervalSec(iv);
      setRoundsTotal(r);
      setCurrentSec(iv);
      setPhaseTotalSec(iv);
    } else if (mapped === 'interval') {
      setWorkSec(preset.workSec ?? 20);
      setRestSec(preset.restSec ?? 10);
      setRoundsTotal(preset.rounds ?? 8);
      setCurrentSec(preset.workSec ?? 20);
      setPhaseTotalSec(preset.workSec ?? 20);
    } else if (mapped === 'strength') {
      setRoundsTotal(preset.rounds ?? 5);
      setStrengthRestSec(preset.restBetweenSetsSec ?? preset.restSec ?? 120);
      setCurrentSec(0);
      setPhaseTotalSec(preset.restBetweenSetsSec ?? 120);
    }
  }, [preset]);

  // Mod değiştiğinde idle görünümünü sıfırla
  const selectMode = (nextMode: TimerMode) => {
    setIsRunning(false);
    setPhase('idle');
    setMode(nextMode);
    setCurrentRound(1);
    setCompletedRounds(0);
    setExtraReps(0);
    setQuickRestSec(null);
    if (nextMode === 'amrap') {
      setCurrentSec(durationMin * 60);
      setPhaseTotalSec(durationMin * 60);
    } else if (nextMode === 'for_time') {
      setCurrentSec(0);
      setPhaseTotalSec(durationMin * 60);
    } else if (nextMode === 'emom') {
      setCurrentSec(emomIntervalSec);
      setPhaseTotalSec(emomIntervalSec);
    } else if (nextMode === 'interval') {
      setCurrentSec(workSec);
      setPhaseTotalSec(workSec);
    } else {
      setCurrentSec(0);
      setPhaseTotalSec(strengthRestSec);
    }
  };

  // Başlat / Devam
  const startTimer = () => {
    if (phase === 'idle' || phase === 'done') {
      setCurrentRound(1);
      setCompletedRounds(0);
      setExtraReps(0);
      setQuickRestSec(null);
      setSavedNotice(false);

      if (mode === 'strength') {
        setPhase('work');
        setCurrentSec(0);
        setPhaseTotalSec(strengthRestSec);
        setIsRunning(true);
        playGoBeep(soundRef.current);
        return;
      }

      if (prepEnabled) {
        setPhase('prep');
        setCurrentSec(5);
        setPhaseTotalSec(5);
        setIsRunning(true);
        playCountdownBeep(soundRef.current);
      } else {
        enterInitialWorkPhase();
      }
    } else {
      setIsRunning(true);
    }
  };

  const enterInitialWorkPhase = () => {
    setPhase('work');
    setIsRunning(true);
    playGoBeep(soundRef.current);
    if (mode === 'for_time') {
      setCurrentSec(0);
      setPhaseTotalSec(durationMin * 60);
    } else if (mode === 'amrap') {
      setCurrentSec(durationMin * 60);
      setPhaseTotalSec(durationMin * 60);
    } else if (mode === 'emom') {
      setCurrentSec(emomIntervalSec);
      setPhaseTotalSec(emomIntervalSec);
    } else if (mode === 'interval') {
      setCurrentSec(workSec);
      setPhaseTotalSec(workSec);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setPhase('idle');
    setCurrentRound(1);
    setCompletedRounds(0);
    setExtraReps(0);
    setQuickRestSec(null);
    if (mode === 'amrap') {
      setCurrentSec(durationMin * 60);
      setPhaseTotalSec(durationMin * 60);
    } else if (mode === 'for_time' || mode === 'strength') {
      setCurrentSec(0);
    } else if (mode === 'emom') {
      setCurrentSec(emomIntervalSec);
      setPhaseTotalSec(emomIntervalSec);
    } else {
      setCurrentSec(workSec);
      setPhaseTotalSec(workSec);
    }
  };

  // Ana 1 saniyelik hassas zamanlayıcı döngüsü
  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      // Hızlı mola sayacı aktifse onu da düşür
      setQuickRestSec((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          playGoBeep(soundRef.current);
          return null;
        }
        if (prev <= 4) playCountdownBeep(soundRef.current);
        return prev - 1;
      });

      setCurrentSec((prev) => {
        // 1) Hazırlık fazı (5 sn geri sayım)
        if (phase === 'prep') {
          if (prev <= 1) {
            playGoBeep(soundRef.current);
            setPhase('work');
            if (mode === 'for_time') {
              setPhaseTotalSec(durationMin * 60);
              return 0;
            }
            if (mode === 'amrap') {
              setPhaseTotalSec(durationMin * 60);
              return durationMin * 60;
            }
            if (mode === 'emom') {
              setPhaseTotalSec(emomIntervalSec);
              return emomIntervalSec;
            }
            setPhaseTotalSec(workSec);
            return workSec;
          }
          if (prev <= 4) playCountdownBeep(soundRef.current);
          return prev - 1;
        }

        // 2) For Time (Yukarı sayar, Time Cap'e kadar)
        if (mode === 'for_time' && phase === 'work') {
          const cap = durationMin * 60;
          const next = prev + 1;
          if (cap > 0 && next >= cap) {
            setPhase('done');
            setIsRunning(false);
            playFinishFanfare(soundRef.current);
            return cap;
          }
          if (cap > 0 && cap - next <= 3 && cap - next > 0) {
            playCountdownBeep(soundRef.current);
          }
          return next;
        }

        // 3) AMRAP (Aşağı sayar)
        if (mode === 'amrap' && phase === 'work') {
          if (prev <= 1) {
            setPhase('done');
            setIsRunning(false);
            playFinishFanfare(soundRef.current);
            return 0;
          }
          if (prev <= 4) playCountdownBeep(soundRef.current);
          return prev - 1;
        }

        // 4) EMOM / E2MOM (Her intervalde yeni tur)
        if (mode === 'emom' && phase === 'work') {
          if (prev <= 1) {
            if (currentRound >= roundsTotal) {
              setPhase('done');
              setIsRunning(false);
              playFinishFanfare(soundRef.current);
              return 0;
            }
            setCurrentRound((r) => r + 1);
            playGoBeep(soundRef.current);
            setPhaseTotalSec(emomIntervalSec);
            return emomIntervalSec;
          }
          if (prev <= 4) playCountdownBeep(soundRef.current);
          return prev - 1;
        }

        // 5) Tabata / Interval / Tur+Dinlenme
        if (mode === 'interval') {
          if (prev <= 1) {
            if (phase === 'work') {
              if (currentRound >= roundsTotal && restSec <= 0) {
                setPhase('done');
                setIsRunning(false);
                playFinishFanfare(soundRef.current);
                return 0;
              }
              if (currentRound >= roundsTotal) {
                setPhase('done');
                setIsRunning(false);
                playFinishFanfare(soundRef.current);
                return 0;
              }
              setPhase('rest');
              setPhaseTotalSec(restSec);
              playRestBeep(soundRef.current);
              return restSec;
            }
            if (phase === 'rest') {
              setCurrentRound((r) => r + 1);
              setPhase('work');
              setPhaseTotalSec(workSec);
              playGoBeep(soundRef.current);
              return workSec;
            }
          }
          if (prev <= 4) playCountdownBeep(soundRef.current);
          return prev - 1;
        }

        // 6) Kuvvet (Set + Dinlenme): Work fazı yukarı sayar, Rest fazı aşağı sayar
        if (mode === 'strength') {
          if (phase === 'work') {
            return prev + 1;
          }
          if (phase === 'rest') {
            if (prev <= 1) {
              if (currentRound >= roundsTotal) {
                setPhase('done');
                setIsRunning(false);
                playFinishFanfare(soundRef.current);
                return 0;
              }
              setCurrentRound((r) => r + 1);
              setPhase('work');
              playGoBeep(soundRef.current);
              return 0;
            }
            if (prev <= 4) playCountdownBeep(soundRef.current);
            return prev - 1;
          }
        }

        return prev;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    isRunning,
    phase,
    mode,
    durationMin,
    emomIntervalSec,
    roundsTotal,
    currentRound,
    workSec,
    restSec,
  ]);

  // Kuvvet modunda seti bitirip dinlenme geri sayımını başlat
  const completeStrengthSet = () => {
    setCompletedRounds((c) => c + 1);
    if (currentRound >= roundsTotal) {
      setPhase('done');
      setIsRunning(false);
      playFinishFanfare(soundRef.current);
      return;
    }
    setPhase('rest');
    setCurrentSec(strengthRestSec);
    setPhaseTotalSec(strengthRestSec);
    setIsRunning(true);
    playRestBeep(soundRef.current);
  };

  // Dinlenme fazına +15 sn ekle veya atla
  const addRestSeconds = (delta: number) => {
    setCurrentSec((s) => Math.max(1, s + delta));
    setPhaseTotalSec((t) => Math.max(t, currentSec + delta));
  };

  const skipRestPhase = () => {
    if (phase !== 'rest') return;
    if (currentRound >= roundsTotal) {
      setPhase('done');
      setIsRunning(false);
      playFinishFanfare(soundRef.current);
      return;
    }
    setCurrentRound((r) => r + 1);
    setPhase('work');
    playGoBeep(soundRef.current);
    if (mode === 'interval') {
      setCurrentSec(workSec);
      setPhaseTotalSec(workSec);
    } else {
      setCurrentSec(0);
    }
  };

  const finishForTimeNow = () => {
    setPhase('done');
    setIsRunning(false);
    playFinishFanfare(soundRef.current);
  };

  const handleQuickLog = () => {
    const formatMap: Record<TimerMode, WodFormat> = {
      for_time: 'for_time',
      amrap: 'amrap',
      emom: 'emom',
      interval: 'tabata',
      strength: 'strength',
    };
    let scoreText = formatSeconds(currentSec);
    if (mode === 'amrap') {
      scoreText = `${completedRounds} Tur${extraReps > 0 ? ` + ${extraReps} Tekrar` : ''} (${durationMin} dk)`;
    } else if (mode === 'strength') {
      scoreText = `${Math.max(completedRounds, currentRound)}/${roundsTotal} Set tamamlandı`;
    } else if (mode === 'emom' || mode === 'interval') {
      scoreText = `${currentRound}/${roundsTotal} Tur tamamlandı`;
    }

    onSaveQuickLog({
      workoutId: preset?.sourceWorkoutId ?? `timer-${Date.now()}`,
      workoutTitle: title,
      date: new Date().toISOString(),
      level: preferences.level,
      format: preset?.format ?? formatMap[mode],
      score: scoreText,
      durationSec: mode === 'for_time' ? currentSec : durationMin * 60,
      rxStatus:
        preferences.level === 'expert'
          ? 'rx_plus'
          : preferences.level === 'experienced'
            ? 'rx'
            : 'scaled',
      rpe: 8,
    });
    setSavedNotice(true);
  };

  const progressRatio = (() => {
    if (phase === 'idle') return 0;
    if (phase === 'done') return 100;
    if (mode === 'for_time' && phase === 'work') {
      return Math.min(100, (currentSec / Math.max(1, durationMin * 60)) * 100);
    }
    if (mode === 'strength' && phase === 'work') {
      return (currentRound / Math.max(1, roundsTotal)) * 100;
    }
    return Math.min(100, ((phaseTotalSec - currentSec) / Math.max(1, phaseTotalSec)) * 100);
  })();

  const phaseLabelText =
    phase === 'prep'
      ? 'HAZIRLAN'
      : phase === 'work'
        ? mode === 'strength'
          ? `SET ${currentRound} / ${roundsTotal} · ÇALIŞ`
          : 'ÇALIŞ'
        : phase === 'rest'
          ? 'DİNLEN'
          : phase === 'done'
            ? 'ANTRENMAN TAMAMLANDI'
            : 'BAŞLAMAYA HAZIR';

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Akıllı Box Zamanlayıcısı</h1>
          <p className="page-subtitle">
            For Time, AMRAP, EMOM, Tabata/Interval ve set arası dinlenmeli Kuvvet sayacı. Sesli
            3-2-1 uyarılarıyla ekrana bakmadan antrenman yap.
          </p>
        </div>
        <div className="tag">
          <Volume2 size={13} /> {preferences.soundEnabled ? 'Bip Sesleri Aktif' : 'Sessiz Mod'}
        </div>
      </div>

      {/* Mod Seçim Şeridi */}
      <div className="chip-row" style={{ marginBottom: 20 }}>
        {[
          { id: 'for_time' as TimerMode, label: 'For Time' },
          { id: 'amrap' as TimerMode, label: 'AMRAP' },
          { id: 'emom' as TimerMode, label: 'EMOM / E2MOM' },
          { id: 'interval' as TimerMode, label: 'Tabata / Interval' },
          { id: 'strength' as TimerMode, label: 'Kuvvet (Set + Dinlenme)' },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`timer-mode-${tab.id}`}
            type="button"
            className={`chip ${mode === tab.id ? 'active' : ''}`}
            onClick={() => selectMode(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="timer-shell">
        {/* Sol: Dev Duvar Saati Sahnesi */}
        <div className={`surface timer-stage phase-${phase}`}>
          <div className="text-sm muted" style={{ fontWeight: 600, marginBottom: 10 }}>
            {title}
          </div>

          <div className={`timer-phase-label ${phase}`}>{phaseLabelText}</div>

          <div className={`timer-digits ${phase}`} id="timer-display">
            {formatSeconds(currentSec)}
          </div>

          {/* İsteğe Bağlı Hareket Arası Hızlı Dinlenme Çubuğu */}
          {quickRestSec !== null && (
            <div
              className="surface-elevated row"
              style={{
                padding: '8px 14px',
                marginBottom: 14,
                borderColor: 'rgba(56, 189, 248, 0.45)',
              }}
            >
              <Coffee size={16} style={{ color: 'var(--rest)' }} />
              <span className="text-sm">
                Hareket Arası Dinlenme:{' '}
                <strong className="font-mono" style={{ color: 'var(--rest)' }}>
                  {formatSeconds(quickRestSec)}
                </strong>
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setQuickRestSec(null)}
              >
                Bitir
              </button>
            </div>
          )}

          <div className="timer-progress-bar">
            <div
              className={`timer-progress-fill ${phase}`}
              style={{ width: `${progressRatio}%` }}
            />
          </div>

          {/* Ana Kontroller */}
          <div className="timer-controls">
            {!isRunning ? (
              <button
                id="btn-timer-start"
                type="button"
                className="btn btn-primary btn-lg"
                onClick={startTimer}
              >
                <Play size={18} /> {phase === 'idle' || phase === 'done' ? 'Başlat' : 'Devam Et'}
              </button>
            ) : (
              <button
                id="btn-timer-pause"
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => setIsRunning(false)}
              >
                <Pause size={18} /> Duraklat
              </button>
            )}

            {mode === 'strength' && phase === 'work' && isRunning && (
              <button
                type="button"
                className="btn btn-rest btn-lg"
                onClick={completeStrengthSet}
              >
                <Coffee size={18} /> Seti Bitir → {formatRestReadable(strengthRestSec)} Dinlen
              </button>
            )}

            {phase === 'rest' && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => addRestSeconds(15)}
                >
                  +15 sn
                </button>
                <button type="button" className="btn btn-work" onClick={skipRestPhase}>
                  <SkipForward size={16} /> Dinlenmeyi Atla
                </button>
              </>
            )}

            {mode === 'for_time' && phase === 'work' && (
              <button type="button" className="btn btn-work" onClick={finishForTimeNow}>
                <CheckCircle2 size={16} /> Bitirdim
              </button>
            )}

            <button
              id="btn-timer-reset"
              type="button"
              className="btn btn-secondary"
              onClick={resetTimer}
            >
              <RotateCcw size={16} /> Sıfırla
            </button>
          </div>

          {/* Tur / Tekrar Sayacı ve Hızlı Hareket Arası Dinlenme */}
          <div className="timer-round-bar">
            {(mode === 'emom' || mode === 'interval' || mode === 'strength') && (
              <div>
                <div className="text-xs muted">TUR / SET</div>
                <div className="font-display" style={{ fontSize: '1.9rem', fontWeight: 800 }}>
                  {currentRound} / {roundsTotal}
                </div>
              </div>
            )}

            {(mode === 'amrap' || mode === 'for_time') && (
              <>
                <div className="row" style={{ gap: 10 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => setCompletedRounds((r) => Math.max(0, r - 1))}
                    aria-label="Tur azalt"
                  >
                    <Minus size={15} />
                  </button>
                  <div>
                    <div className="text-xs muted">TAMAMLANAN TUR</div>
                    <div className="font-display" style={{ fontSize: '1.9rem', fontWeight: 800 }}>
                      {completedRounds}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setCompletedRounds((r) => r + 1)}
                  >
                    <Plus size={15} /> Tur
                  </button>
                </div>

                {mode === 'amrap' && (
                  <div className="row" style={{ gap: 8 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setExtraReps((r) => Math.max(0, r - 1))}
                      aria-label="Tekrar azalt"
                    >
                      <Minus size={14} />
                    </button>
                    <div>
                      <div className="text-xs muted">EK TEKRAR</div>
                      <div className="font-mono" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                        +{extraReps}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setExtraReps((r) => r + 1)}
                      aria-label="Tekrar artır"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}

                {phase === 'work' && (
                  <div className="row" style={{ gap: 6 }}>
                    <span className="text-xs muted">Ara Dinlenme:</span>
                    {[15, 30, 60].map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuickRestSec(sec);
                          playRestBeep(soundRef.current);
                        }}
                      >
                        {sec} sn
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {phase === 'done' && (
            <div style={{ marginTop: 18 }}>
              {savedNotice ? (
                <span className="tag tag-work">Antrenman günlüğüne kaydedildi!</span>
              ) : (
                <button type="button" className="btn btn-primary" onClick={handleQuickLog}>
                  <BookmarkCheck size={16} /> Bu Sonucu Günlüğe Kaydet
                </button>
              )}
            </div>
          )}
        </div>

        {/* Sağ: Ayar Paneli ve Yüklü WOD Hareket Özeti */}
        <aside className="stack">
          <div className="surface" style={{ padding: 18 }}>
            <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: 14 }}>
              Sayaç Ayarları
            </h2>

            <div className="stack">
              <div className="field-group">
                <label className="field-label" htmlFor="timer-title-input">
                  Antrenman Başlığı
                </label>
                <input
                  id="timer-title-input"
                  type="text"
                  className="input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {(mode === 'amrap' || mode === 'for_time') && (
                <div className="field-group">
                  <label className="field-label" htmlFor="timer-dur-min">
                    {mode === 'amrap' ? 'AMRAP Süresi (Dakika)' : 'Time Cap — Üst Süre (Dakika)'}
                  </label>
                  <input
                    id="timer-dur-min"
                    type="number"
                    min={1}
                    max={90}
                    className="input font-mono"
                    value={durationMin}
                    onChange={(e) => {
                      const val = Math.max(1, Number(e.target.value) || 1);
                      setDurationMin(val);
                      if (phase === 'idle' && mode === 'amrap') {
                        setCurrentSec(val * 60);
                        setPhaseTotalSec(val * 60);
                      }
                    }}
                  />
                </div>
              )}

              {mode === 'emom' && (
                <div className="grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="emom-interval">
                      Aralık (sn)
                    </label>
                    <select
                      id="emom-interval"
                      className="select font-mono"
                      value={emomIntervalSec}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setEmomIntervalSec(v);
                        if (phase === 'idle') {
                          setCurrentSec(v);
                          setPhaseTotalSec(v);
                        }
                      }}
                    >
                      <option value={60}>60 sn (EMOM)</option>
                      <option value={90}>90 sn (E1.5MOM)</option>
                      <option value={120}>120 sn (E2MOM)</option>
                      <option value={180}>180 sn (E3MOM)</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="emom-rounds">
                      Toplam Tur
                    </label>
                    <input
                      id="emom-rounds"
                      type="number"
                      min={1}
                      max={40}
                      className="input font-mono"
                      value={roundsTotal}
                      onChange={(e) => setRoundsTotal(Math.max(1, Number(e.target.value) || 1))}
                    />
                  </div>
                </div>
              )}

              {mode === 'interval' && (
                <>
                  <div className="chip-row">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setWorkSec(20);
                        setRestSec(10);
                        setRoundsTotal(8);
                        if (phase === 'idle') setCurrentSec(20);
                      }}
                    >
                      Klasik Tabata (20/10 × 8)
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setWorkSec(40);
                        setRestSec(20);
                        setRoundsTotal(10);
                        if (phase === 'idle') setCurrentSec(40);
                      }}
                    >
                      40/20 × 10
                    </button>
                  </div>

                  <div className="grid-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="iv-work">
                        Çalışma (sn)
                      </label>
                      <input
                        id="iv-work"
                        type="number"
                        min={5}
                        max={600}
                        className="input font-mono"
                        value={workSec}
                        onChange={(e) => {
                          const v = Math.max(5, Number(e.target.value) || 5);
                          setWorkSec(v);
                          if (phase === 'idle') setCurrentSec(v);
                        }}
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="iv-rest">
                        Dinlenme (sn)
                      </label>
                      <input
                        id="iv-rest"
                        type="number"
                        min={5}
                        max={600}
                        className="input font-mono"
                        value={restSec}
                        onChange={(e) => setRestSec(Math.max(5, Number(e.target.value) || 5))}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="iv-rounds">
                      Tur Sayısı
                    </label>
                    <input
                      id="iv-rounds"
                      type="number"
                      min={1}
                      max={30}
                      className="input font-mono"
                      value={roundsTotal}
                      onChange={(e) => setRoundsTotal(Math.max(1, Number(e.target.value) || 1))}
                    />
                  </div>
                </>
              )}

              {mode === 'strength' && (
                <div className="grid-2">
                  <div className="field-group">
                    <label className="field-label" htmlFor="str-sets">
                      Toplam Set
                    </label>
                    <input
                      id="str-sets"
                      type="number"
                      min={1}
                      max={15}
                      className="input font-mono"
                      value={roundsTotal}
                      onChange={(e) => setRoundsTotal(Math.max(1, Number(e.target.value) || 1))}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="str-rest">
                      Set Arası Dinlenme (sn)
                    </label>
                    <input
                      id="str-rest"
                      type="number"
                      min={15}
                      max={360}
                      step={15}
                      className="input font-mono"
                      value={strengthRestSec}
                      onChange={(e) =>
                        setStrengthRestSec(Math.max(15, Number(e.target.value) || 60))
                      }
                    />
                  </div>
                </div>
              )}

              {mode !== 'strength' && (
                <label className="row text-sm" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={prepEnabled}
                    onChange={(e) => setPrepEnabled(e.target.checked)}
                  />
                  <span>Başlangıçta 5 sn hazırlık geri sayımı</span>
                </label>
              )}
            </div>
          </div>

          {preset?.movementSummary && preset.movementSummary.length > 0 && (
            <div className="surface" style={{ padding: 18 }}>
              <div className="row-between" style={{ marginBottom: 10 }}>
                <span className="field-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Flame size={14} style={{ color: 'var(--accent)' }} /> Yüklü WOD Hareketleri
                </span>
                <span className="tag tag-accent">{FORMAT_LABELS[preset.format].short}</span>
              </div>
              <div className="stack-sm">
                {preset.movementSummary.map((item, i) => (
                  <div
                    key={`${item.name}-${i}`}
                    className="surface-elevated"
                    style={{ padding: '9px 11px' }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.name}</div>
                    <div className="exercise-specs" style={{ marginTop: 4 }}>
                      <span className="spec-pill">{item.reps}</span>
                      {item.weightText && (
                        <span className="spec-pill weight">{item.weightText}</span>
                      )}
                      {item.restSec !== undefined && item.restSec > 0 && (
                        <span className="spec-pill rest">
                          {formatRestReadable(item.restSec)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
};
