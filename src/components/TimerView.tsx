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
  VolumeX,
  Mic,
  MicOff,
  Maximize2,
  Minimize2,
  Sun,
  Wind,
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
  speakCue,
  unlockAudio,
} from '../utils/audio';
import { formatRestReadable, formatSeconds } from '../utils/units';
import { DEFAULT_COOLDOWN_ROUTINE_ID } from '../utils/mobilityMatch';
import { useWakeLock } from '../utils/useWakeLock';

type TimerMode = 'for_time' | 'amrap' | 'emom' | 'interval' | 'strength';
type TimerPhase = 'idle' | 'prep' | 'work' | 'rest' | 'done';

interface TimerViewProps {
  preset: TimerPresetPayload | null;
  preferences: UserPreferences;
  onSaveQuickLog: (entry: Omit<WorkoutLogEntry, 'id'>) => boolean | void;
  onLaunchMobility?: (routineId?: string) => void;
}

interface DerivedInitialConfig {
  mode: TimerMode;
  title: string;
  durationMin: number;
  roundsTotal: number;
  workSec: number;
  fixedWorkEnabled: boolean;
  restSec: number;
  emomIntervalSec: number;
  strengthRestSec: number;
  initialSec: number;
  initialPhaseTotalSec: number;
}

interface TimerEngineRef {
  phase: TimerPhase;
  currentRound: number;
  phaseStartAtMs: number;
  phaseEndAtMs: number;
  phaseTotalSec: number;
  pausedRemainderMs: number;
  lastBeepSec: number | null;
  sessionStartedAtMs: number | null;
  sessionElapsedBeforePauseMs: number;
  quickRestEndAtMs: number | null;
  quickRestPausedMs: number | null;
  quickRestLastBeepSec: number | null;
}

interface TimerConfigSnapshot {
  mode: TimerMode;
  durationMin: number;
  roundsTotal: number;
  workSec: number;
  fixedWorkEnabled: boolean;
  restSec: number;
  emomIntervalSec: number;
  strengthRestSec: number;
}

function mapFormatToTimerMode(format: WodFormat): TimerMode {
  if (format === 'amrap') return 'amrap';
  if (format === 'emom') return 'emom';
  if (format === 'tabata' || format === 'rounds_with_rest') return 'interval';
  if (format === 'strength') return 'strength';
  return 'for_time';
}

function deriveInitialConfig(preset: TimerPresetPayload | null): DerivedInitialConfig {
  if (!preset) {
    return {
      mode: 'interval',
      title: 'Serbest Box Zamanlayıcısı',
      durationMin: 12,
      roundsTotal: 8,
      workSec: 40,
      fixedWorkEnabled: true,
      restSec: 20,
      emomIntervalSec: 60,
      strengthRestSec: 120,
      initialSec: 40,
      initialPhaseTotalSec: 40,
    };
  }

  const mapped = mapFormatToTimerMode(preset.format);
  let durationMin = 12;
  let roundsTotal = 8;
  let workSec = 40;
  let fixedWorkEnabled = true;
  let restSec = 20;
  let emomIntervalSec = 60;
  let strengthRestSec = 120;
  let initialSec = 0;
  let initialPhaseTotalSec = 60;

  if (mapped === 'amrap' || mapped === 'for_time') {
    durationMin = Math.max(1, Math.round((preset.durationSec ?? preset.timeCapSec ?? 600) / 60));
    initialSec = mapped === 'amrap' ? durationMin * 60 : 0;
    initialPhaseTotalSec = durationMin * 60;
  } else if (mapped === 'emom') {
    emomIntervalSec = Math.max(15, preset.intervalSec ?? 60);
    roundsTotal =
      preset.rounds ?? Math.max(1, Math.round((preset.durationSec ?? 600) / emomIntervalSec));
    initialSec = emomIntervalSec;
    initialPhaseTotalSec = emomIntervalSec;
  } else if (mapped === 'interval') {
    const isRoundsWithRest = preset.format === 'rounds_with_rest';
    const hasExplicitWork = typeof preset.workSec === 'number' && preset.workSec > 0;
    fixedWorkEnabled = isRoundsWithRest ? hasExplicitWork : true;
    workSec = hasExplicitWork ? preset.workSec! : isRoundsWithRest ? 60 : 20;
    restSec = Math.max(0, preset.restSec ?? preset.restBetweenSetsSec ?? (isRoundsWithRest ? 60 : 10));
    roundsTotal = Math.max(1, preset.rounds ?? (isRoundsWithRest ? 4 : 8));
    initialSec = fixedWorkEnabled ? workSec : 0;
    initialPhaseTotalSec = fixedWorkEnabled ? workSec : Math.max(1, restSec);
  } else {
    roundsTotal = Math.max(1, preset.rounds ?? 5);
    strengthRestSec = Math.max(15, preset.restBetweenSetsSec ?? preset.restSec ?? 120);
    initialSec = 0;
    initialPhaseTotalSec = strengthRestSec;
  }

  return {
    mode: mapped,
    title: preset.title,
    durationMin,
    roundsTotal,
    workSec,
    fixedWorkEnabled,
    restSec,
    emomIntervalSec,
    strengthRestSec,
    initialSec,
    initialPhaseTotalSec,
  };
}

function isCountUpWorkPhase(mode: TimerMode, fixedWorkEnabled: boolean, phase: TimerPhase): boolean {
  if (phase !== 'work') return false;
  if (mode === 'for_time' || mode === 'strength') return true;
  if (mode === 'interval' && !fixedWorkEnabled) return true;
  return false;
}

export const TimerView: React.FC<TimerViewProps> = ({
  preset,
  preferences,
  onSaveQuickLog,
  onLaunchMobility,
}) => {
  const initialConfig = deriveInitialConfig(preset);

  const [mode, setMode] = useState<TimerMode>(initialConfig.mode);
  const [title, setTitle] = useState(initialConfig.title);
  const [prepEnabled, setPrepEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Yapılandırma değerleri
  const [durationMin, setDurationMin] = useState(initialConfig.durationMin);
  const [roundsTotal, setRoundsTotal] = useState(initialConfig.roundsTotal);
  const [workSec, setWorkSec] = useState(initialConfig.workSec);
  const [fixedWorkEnabled, setFixedWorkEnabled] = useState(initialConfig.fixedWorkEnabled);
  const [restSec, setRestSec] = useState(initialConfig.restSec);
  const [emomIntervalSec, setEmomIntervalSec] = useState(initialConfig.emomIntervalSec);
  const [strengthRestSec, setStrengthRestSec] = useState(initialConfig.strengthRestSec);

  // Canlı zamanlayıcı görünüm durumu
  const [phase, setPhase] = useState<TimerPhase>('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [currentSec, setCurrentSec] = useState(initialConfig.initialSec);
  const [phaseTotalSec, setPhaseTotalSec] = useState(initialConfig.initialPhaseTotalSec);
  const [currentRound, setCurrentRound] = useState(1);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [extraReps, setExtraReps] = useState(0);

  // Hızlı hareket/set arası dinlenme sayacı (For Time & AMRAP içinde opsiyonel)
  const [quickRestSec, setQuickRestSec] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [quickLogError, setQuickLogError] = useState<string | null>(null);

  const soundRef = useRef(preferences.soundEnabled);
  const voiceRef = useRef(voiceEnabled);
  const configRef = useRef<TimerConfigSnapshot>({
    mode,
    durationMin,
    roundsTotal,
    workSec,
    fixedWorkEnabled,
    restSec,
    emomIntervalSec,
    strengthRestSec,
  });

  const engineRef = useRef<TimerEngineRef>({
    phase: 'idle',
    currentRound: 1,
    phaseStartAtMs: 0,
    phaseEndAtMs: 0,
    phaseTotalSec: initialConfig.initialPhaseTotalSec,
    pausedRemainderMs: 0,
    lastBeepSec: null,
    sessionStartedAtMs: null,
    sessionElapsedBeforePauseMs: 0,
    quickRestEndAtMs: null,
    quickRestPausedMs: null,
    quickRestLastBeepSec: null,
  });

  useEffect(() => {
    soundRef.current = preferences.soundEnabled;
  }, [preferences.soundEnabled]);

  useEffect(() => {
    voiceRef.current = voiceEnabled;
  }, [voiceEnabled]);

  useEffect(() => {
    configRef.current = {
      mode,
      durationMin,
      roundsTotal,
      workSec,
      fixedWorkEnabled,
      restSec,
      emomIntervalSec,
      strengthRestSec,
    };
  }, [mode, durationMin, roundsTotal, workSec, fixedWorkEnabled, restSec, emomIntervalSec, strengthRestSec]);

  // Tam ekran modunda Escape ve telefon geri tuşu ile çıkış
  useEffect(() => {
    if (!isFullscreen) return;
    window.history.pushState({ hcNav: true }, '');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    const handleBack = (event: Event) => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      setIsFullscreen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hybridcamp-back', handleBack);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hybridcamp-back', handleBack);
    };
  }, [isFullscreen]);

  const wakeLock = useWakeLock(isRunning && phase !== 'idle' && phase !== 'done');

  const announce = (text: string) => {
    if (soundRef.current && voiceRef.current) {
      speakCue(text, true);
    }
  };

  const resetEngineIdle = (nextSec: number, nextTotal: number) => {
    engineRef.current = {
      phase: 'idle',
      currentRound: 1,
      phaseStartAtMs: 0,
      phaseEndAtMs: 0,
      phaseTotalSec: Math.max(1, nextTotal),
      pausedRemainderMs: 0,
      lastBeepSec: null,
      sessionStartedAtMs: null,
      sessionElapsedBeforePauseMs: 0,
      quickRestEndAtMs: null,
      quickRestPausedMs: null,
      quickRestLastBeepSec: null,
    };
    setIsRunning(false);
    setPhase('idle');
    setCurrentRound(1);
    setCompletedRounds(0);
    setExtraReps(0);
    setQuickRestSec(null);
    setCurrentSec(nextSec);
    setPhaseTotalSec(Math.max(1, nextTotal));
  };

  const getIdleDisplayValues = (
    targetMode: TimerMode,
    cfg: TimerConfigSnapshot
  ): { sec: number; total: number } => {
    if (targetMode === 'amrap') {
      return { sec: cfg.durationMin * 60, total: cfg.durationMin * 60 };
    }
    if (targetMode === 'for_time') {
      return { sec: 0, total: cfg.durationMin * 60 };
    }
    if (targetMode === 'emom') {
      return { sec: cfg.emomIntervalSec, total: cfg.emomIntervalSec };
    }
    if (targetMode === 'interval') {
      return cfg.fixedWorkEnabled
        ? { sec: cfg.workSec, total: cfg.workSec }
        : { sec: 0, total: Math.max(1, cfg.restSec) };
    }
    return { sec: 0, total: cfg.strengthRestSec };
  };

  const selectMode = (nextMode: TimerMode) => {
    setMode(nextMode);
    const nextCfg: TimerConfigSnapshot = { ...configRef.current, mode: nextMode };
    const { sec, total } = getIdleDisplayValues(nextMode, nextCfg);
    resetEngineIdle(sec, total);
  };

  const enterWorkPhaseNow = (now: number, targetMode: TimerMode, roundNum: number) => {
    const cfg = configRef.current;
    const eng = engineRef.current;
    eng.phase = 'work';
    eng.currentRound = roundNum;
    eng.lastBeepSec = null;

    if (targetMode === 'for_time') {
      eng.phaseStartAtMs = now;
      eng.phaseTotalSec = Math.max(1, cfg.durationMin * 60);
      setCurrentSec(0);
      setPhaseTotalSec(eng.phaseTotalSec);
    } else if (targetMode === 'amrap') {
      const dur = Math.max(1, cfg.durationMin * 60);
      eng.phaseEndAtMs = now + dur * 1000;
      eng.phaseTotalSec = dur;
      setCurrentSec(dur);
      setPhaseTotalSec(dur);
    } else if (targetMode === 'emom') {
      const iv = Math.max(1, cfg.emomIntervalSec);
      eng.phaseEndAtMs = now + iv * 1000;
      eng.phaseTotalSec = iv;
      setCurrentSec(iv);
      setPhaseTotalSec(iv);
    } else if (targetMode === 'interval') {
      if (cfg.fixedWorkEnabled) {
        const w = Math.max(1, cfg.workSec);
        eng.phaseEndAtMs = now + w * 1000;
        eng.phaseTotalSec = w;
        setCurrentSec(w);
        setPhaseTotalSec(w);
      } else {
        eng.phaseStartAtMs = now;
        eng.phaseTotalSec = Math.max(1, cfg.restSec);
        setCurrentSec(0);
        setPhaseTotalSec(eng.phaseTotalSec);
      }
    } else {
      eng.phaseStartAtMs = now;
      eng.phaseTotalSec = Math.max(1, cfg.strengthRestSec);
      setCurrentSec(0);
      setPhaseTotalSec(eng.phaseTotalSec);
    }

    setPhase('work');
    setCurrentRound(roundNum);
    playGoBeep(soundRef.current);
    announce(roundNum === 1 ? 'Başla' : `${roundNum}. tur başla`);
  };

  const finishSessionNow = (now: number, finalSecValue?: number) => {
    const eng = engineRef.current;
    if (eng.sessionStartedAtMs !== null) {
      eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
      eng.sessionStartedAtMs = null;
    }
    eng.phase = 'done';
    eng.quickRestEndAtMs = null;
    eng.quickRestPausedMs = null;
    setPhase('done');
    setIsRunning(false);
    setQuickRestSec(null);
    if (finalSecValue !== undefined) {
      setCurrentSec(finalSecValue);
    }
    playFinishFanfare(soundRef.current);
    announce('Antrenman tamamlandı, harika iş');
  };

  // Başlat / Devam Et
  const startOrResumeTimer = () => {
    unlockAudio();
    const now = Date.now();
    const eng = engineRef.current;

    if (phase === 'idle' || phase === 'done') {
      setCompletedRounds(0);
      setExtraReps(0);
      setQuickRestSec(null);
      setSavedNotice(false);
      eng.sessionElapsedBeforePauseMs = 0;
      eng.sessionStartedAtMs = now;
      eng.quickRestEndAtMs = null;
      eng.quickRestPausedMs = null;
      eng.quickRestLastBeepSec = null;

      const isManualWork = mode === 'strength' || (mode === 'interval' && !fixedWorkEnabled);

      if (isManualWork || !prepEnabled) {
        enterWorkPhaseNow(now, mode, 1);
        setIsRunning(true);
        return;
      }

      eng.phase = 'prep';
      eng.currentRound = 1;
      eng.phaseEndAtMs = now + 5000;
      eng.phaseTotalSec = 5;
      eng.lastBeepSec = 5;
      setPhase('prep');
      setCurrentRound(1);
      setCurrentSec(5);
      setPhaseTotalSec(5);
      setIsRunning(true);
      playCountdownBeep(soundRef.current);
      announce('Hazırlan');
      return;
    }

    // Duraklatmadan devam et
    const cfg = configRef.current;
    if (isCountUpWorkPhase(cfg.mode, cfg.fixedWorkEnabled, eng.phase)) {
      eng.phaseStartAtMs = now - eng.pausedRemainderMs;
    } else {
      eng.phaseEndAtMs = now + Math.max(1000, eng.pausedRemainderMs);
    }
    if (eng.quickRestPausedMs !== null && eng.quickRestPausedMs > 0) {
      eng.quickRestEndAtMs = now + eng.quickRestPausedMs;
      eng.quickRestPausedMs = null;
    }
    eng.sessionStartedAtMs = now;
    setIsRunning(true);
  };

  const pauseTimer = () => {
    const now = Date.now();
    const eng = engineRef.current;
    const cfg = configRef.current;
    if (isCountUpWorkPhase(cfg.mode, cfg.fixedWorkEnabled, eng.phase)) {
      eng.pausedRemainderMs = Math.max(0, now - eng.phaseStartAtMs);
    } else {
      eng.pausedRemainderMs = Math.max(0, eng.phaseEndAtMs - now);
    }
    if (eng.quickRestEndAtMs !== null) {
      eng.quickRestPausedMs = Math.max(0, eng.quickRestEndAtMs - now);
      eng.quickRestEndAtMs = null;
    }
    if (eng.sessionStartedAtMs !== null) {
      eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
      eng.sessionStartedAtMs = null;
    }
    setIsRunning(false);
  };

  const resetTimer = () => {
    const { sec, total } = getIdleDisplayValues(mode, configRef.current);
    resetEngineIdle(sec, total);
  };

  // Duvar saati (Date.now) tabanlı saf 200ms zamanlayıcı döngüsü (drift ve StrictMode güvenli)
  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      const now = Date.now();
      const eng = engineRef.current;
      const cfg = configRef.current;

      // 1) İsteğe bağlı hareket arası hızlı mola sayacı
      if (eng.quickRestEndAtMs !== null) {
        const qRemMs = eng.quickRestEndAtMs - now;
        if (qRemMs <= 0) {
          eng.quickRestEndAtMs = null;
          eng.quickRestLastBeepSec = null;
          setQuickRestSec(null);
          playGoBeep(soundRef.current);
          if (soundRef.current && voiceRef.current) speakCue('Mola bitti, devam', true);
        } else {
          const qRemSec = Math.ceil(qRemMs / 1000);
          setQuickRestSec(qRemSec);
          if (qRemSec <= 3 && qRemSec >= 1 && eng.quickRestLastBeepSec !== qRemSec) {
            eng.quickRestLastBeepSec = qRemSec;
            playCountdownBeep(soundRef.current);
          }
        }
      }

      // 2) Yukarı sayan çalışma fazları (For Time, Strength Work, Serbest Tur + Dinlenme Work)
      if (isCountUpWorkPhase(cfg.mode, cfg.fixedWorkEnabled, eng.phase)) {
        const elapsedSec = Math.max(0, Math.floor((now - eng.phaseStartAtMs) / 1000));
        if (cfg.mode === 'for_time') {
          const cap = cfg.durationMin * 60;
          if (cap > 0 && elapsedSec >= cap) {
            if (eng.sessionStartedAtMs !== null) {
              eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
              eng.sessionStartedAtMs = null;
            }
            eng.phase = 'done';
            eng.quickRestEndAtMs = null;
            setPhase('done');
            setIsRunning(false);
            setQuickRestSec(null);
            setCurrentSec(cap);
            playFinishFanfare(soundRef.current);
            if (soundRef.current && voiceRef.current) speakCue('Süre doldu, harika iş', true);
            return;
          }
          const leftToCap = cap - elapsedSec;
          if (cap > 0 && leftToCap <= 3 && leftToCap >= 1 && eng.lastBeepSec !== leftToCap) {
            eng.lastBeepSec = leftToCap;
            playCountdownBeep(soundRef.current);
            if (soundRef.current && voiceRef.current) speakCue(String(leftToCap), true);
          }
        }
        setCurrentSec(elapsedSec);
        return;
      }

      // 3) Geri sayan fazlar (Prep, AMRAP, EMOM, Sabit Interval Work, Rest)
      const remMs = eng.phaseEndAtMs - now;

      if (remMs > 0) {
        const remSec = Math.ceil(remMs / 1000);
        setCurrentSec(remSec);
        if (remSec <= 3 && remSec >= 1 && eng.lastBeepSec !== remSec) {
          eng.lastBeepSec = remSec;
          playCountdownBeep(soundRef.current);
          if (soundRef.current && voiceRef.current) speakCue(String(remSec), true);
        }
        return;
      }

      // Faz süresi doldu — arka planda kalınmış olsa bile duvar saatine göre geçiş yap
      if (eng.phase === 'prep') {
        const nextTotal =
          cfg.mode === 'for_time'
            ? cfg.durationMin * 60
            : cfg.mode === 'amrap'
              ? cfg.durationMin * 60
              : cfg.mode === 'emom'
                ? cfg.emomIntervalSec
                : cfg.fixedWorkEnabled
                  ? cfg.workSec
                  : Math.max(1, cfg.restSec);

        eng.phase = 'work';
        eng.lastBeepSec = null;
        eng.phaseTotalSec = Math.max(1, nextTotal);
        setPhase('work');
        setPhaseTotalSec(eng.phaseTotalSec);

        if (isCountUpWorkPhase(cfg.mode, cfg.fixedWorkEnabled, 'work')) {
          eng.phaseStartAtMs = now;
          setCurrentSec(0);
        } else {
          eng.phaseEndAtMs = now + eng.phaseTotalSec * 1000;
          setCurrentSec(eng.phaseTotalSec);
        }

        playGoBeep(soundRef.current);
        if (soundRef.current && voiceRef.current) speakCue('Başla', true);
        return;
      }

      if (cfg.mode === 'amrap' && eng.phase === 'work') {
        if (eng.sessionStartedAtMs !== null) {
          eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
          eng.sessionStartedAtMs = null;
        }
        eng.phase = 'done';
        eng.quickRestEndAtMs = null;
        setPhase('done');
        setIsRunning(false);
        setQuickRestSec(null);
        setCurrentSec(0);
        playFinishFanfare(soundRef.current);
        if (soundRef.current && voiceRef.current) speakCue('Antrenman tamamlandı, harika iş', true);
        return;
      }

      if (cfg.mode === 'emom' && eng.phase === 'work') {
        const ivMs = Math.max(1, cfg.emomIntervalSec) * 1000;
        const missedIntervals = Math.max(1, Math.floor((now - eng.phaseEndAtMs) / ivMs) + 1);
        const nextRound = eng.currentRound + missedIntervals;

        if (nextRound > cfg.roundsTotal) {
          if (eng.sessionStartedAtMs !== null) {
            eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
            eng.sessionStartedAtMs = null;
          }
          eng.phase = 'done';
          eng.currentRound = cfg.roundsTotal;
          setCurrentRound(cfg.roundsTotal);
          setPhase('done');
          setIsRunning(false);
          setCurrentSec(0);
          playFinishFanfare(soundRef.current);
          if (soundRef.current && voiceRef.current) speakCue('Antrenman tamamlandı, harika iş', true);
          return;
        }

        eng.currentRound = nextRound;
        eng.phaseEndAtMs = eng.phaseEndAtMs + missedIntervals * ivMs;
        eng.phaseTotalSec = cfg.emomIntervalSec;
        eng.lastBeepSec = null;
        setCurrentRound(nextRound);
        setPhaseTotalSec(cfg.emomIntervalSec);
        setCurrentSec(Math.ceil((eng.phaseEndAtMs - now) / 1000));
        playGoBeep(soundRef.current);
        if (soundRef.current && voiceRef.current) speakCue(`${nextRound}. tur`, true);
        return;
      }

      if (cfg.mode === 'interval') {
        if (eng.phase === 'work') {
          if (eng.currentRound >= cfg.roundsTotal) {
            if (eng.sessionStartedAtMs !== null) {
              eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
              eng.sessionStartedAtMs = null;
            }
            eng.phase = 'done';
            setPhase('done');
            setIsRunning(false);
            setCurrentSec(0);
            playFinishFanfare(soundRef.current);
            if (soundRef.current && voiceRef.current) speakCue('Antrenman tamamlandı, harika iş', true);
            return;
          }

          // restSec === 0 ise boş 1 sn dinlenmeye girmeden sonraki tura geç
          if (cfg.restSec <= 0) {
            const nextRound = eng.currentRound + 1;
            eng.currentRound = nextRound;
            eng.phase = 'work';
            eng.phaseTotalSec = Math.max(1, cfg.workSec);
            eng.phaseEndAtMs = now + eng.phaseTotalSec * 1000;
            eng.lastBeepSec = null;
            setCurrentRound(nextRound);
            setPhaseTotalSec(eng.phaseTotalSec);
            setCurrentSec(eng.phaseTotalSec);
            playGoBeep(soundRef.current);
            if (soundRef.current && voiceRef.current) speakCue(`${nextRound}. tur`, true);
            return;
          }

          eng.phase = 'rest';
          eng.phaseTotalSec = cfg.restSec;
          eng.phaseEndAtMs = now + cfg.restSec * 1000;
          eng.lastBeepSec = null;
          setPhase('rest');
          setPhaseTotalSec(cfg.restSec);
          setCurrentSec(cfg.restSec);
          playRestBeep(soundRef.current);
          if (soundRef.current && voiceRef.current) speakCue('Dinlen', true);
          return;
        }

        if (eng.phase === 'rest') {
          if (eng.currentRound >= cfg.roundsTotal) {
            if (eng.sessionStartedAtMs !== null) {
              eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
              eng.sessionStartedAtMs = null;
            }
            eng.phase = 'done';
            setPhase('done');
            setIsRunning(false);
            setCurrentSec(0);
            playFinishFanfare(soundRef.current);
            if (soundRef.current && voiceRef.current) speakCue('Antrenman tamamlandı, harika iş', true);
            return;
          }

          const nextRound = eng.currentRound + 1;
          eng.currentRound = nextRound;
          eng.phase = 'work';
          eng.lastBeepSec = null;
          setCurrentRound(nextRound);
          setPhase('work');

          if (cfg.fixedWorkEnabled) {
            eng.phaseTotalSec = Math.max(1, cfg.workSec);
            eng.phaseEndAtMs = now + eng.phaseTotalSec * 1000;
            setPhaseTotalSec(eng.phaseTotalSec);
            setCurrentSec(eng.phaseTotalSec);
          } else {
            eng.phaseStartAtMs = now;
            eng.phaseTotalSec = Math.max(1, cfg.restSec);
            setPhaseTotalSec(eng.phaseTotalSec);
            setCurrentSec(0);
          }

          playGoBeep(soundRef.current);
          if (soundRef.current && voiceRef.current) speakCue(`${nextRound}. tur başla`, true);
          return;
        }
      }

      if (cfg.mode === 'strength' && eng.phase === 'rest') {
        if (eng.currentRound >= cfg.roundsTotal) {
          if (eng.sessionStartedAtMs !== null) {
            eng.sessionElapsedBeforePauseMs += Math.max(0, now - eng.sessionStartedAtMs);
            eng.sessionStartedAtMs = null;
          }
          eng.phase = 'done';
          setPhase('done');
          setIsRunning(false);
          setCurrentSec(0);
          playFinishFanfare(soundRef.current);
          if (soundRef.current && voiceRef.current) speakCue('Tüm setler tamamlandı, harika iş', true);
          return;
        }

        const nextRound = eng.currentRound + 1;
        eng.currentRound = nextRound;
        eng.phase = 'work';
        eng.phaseStartAtMs = now;
        eng.phaseTotalSec = Math.max(1, cfg.strengthRestSec);
        eng.lastBeepSec = null;
        setCurrentRound(nextRound);
        setPhase('work');
        setCurrentSec(0);
        setPhaseTotalSec(eng.phaseTotalSec);
        playGoBeep(soundRef.current);
        if (soundRef.current && voiceRef.current) speakCue(`${nextRound}. set başla`, true);
      }
    };

    const timer = window.setInterval(tick, 200);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  // Kuvvet veya Serbest Tur + Dinlenme modunda seti/turu bitirip dinlenmeyi başlat
  const completeManualRoundOrSet = () => {
    unlockAudio();
    const now = Date.now();
    const eng = engineRef.current;
    const cfg = configRef.current;

    setCompletedRounds((c) => c + 1);
    if (eng.currentRound >= cfg.roundsTotal) {
      finishSessionNow(now, 0);
      return;
    }

    const targetRestSec = cfg.mode === 'strength' ? cfg.strengthRestSec : cfg.restSec;
    if (targetRestSec <= 0) {
      enterWorkPhaseNow(now, cfg.mode, eng.currentRound + 1);
      setIsRunning(true);
      return;
    }

    eng.phase = 'rest';
    eng.phaseTotalSec = targetRestSec;
    eng.phaseEndAtMs = now + targetRestSec * 1000;
    eng.lastBeepSec = null;
    setPhase('rest');
    setCurrentSec(targetRestSec);
    setPhaseTotalSec(targetRestSec);
    setIsRunning(true);
    playRestBeep(soundRef.current);
    announce('Dinlen');
  };

  // Dinlenme fazına +15 sn ekle
  const addRestSeconds = (delta: number) => {
    const now = Date.now();
    const eng = engineRef.current;
    if (eng.phase !== 'rest') return;

    if (isRunning) {
      const nextEnd = Math.max(now + 1000, eng.phaseEndAtMs + delta * 1000);
      eng.phaseEndAtMs = nextEnd;
      const nextRemSec = Math.ceil((nextEnd - now) / 1000);
      eng.phaseTotalSec = Math.max(eng.phaseTotalSec, nextRemSec);
      eng.lastBeepSec = null;
      setCurrentSec(nextRemSec);
      setPhaseTotalSec(eng.phaseTotalSec);
    } else {
      const nextPaused = Math.max(1000, eng.pausedRemainderMs + delta * 1000);
      eng.pausedRemainderMs = nextPaused;
      const nextRemSec = Math.ceil(nextPaused / 1000);
      eng.phaseTotalSec = Math.max(eng.phaseTotalSec, nextRemSec);
      setCurrentSec(nextRemSec);
      setPhaseTotalSec(eng.phaseTotalSec);
    }
  };

  const skipRestPhase = () => {
    if (phase !== 'rest') return;
    unlockAudio();
    const now = Date.now();
    const eng = engineRef.current;
    const cfg = configRef.current;

    if (eng.currentRound >= cfg.roundsTotal) {
      finishSessionNow(now, 0);
      return;
    }

    enterWorkPhaseNow(now, cfg.mode, eng.currentRound + 1);
    setIsRunning(true);
  };

  const finishForTimeNow = () => {
    const now = Date.now();
    const eng = engineRef.current;
    const elapsedSec = isRunning
      ? Math.max(0, Math.floor((now - eng.phaseStartAtMs) / 1000))
      : currentSec;
    finishSessionNow(now, elapsedSec);
  };

  const startQuickRest = (sec: number) => {
    unlockAudio();
    const now = Date.now();
    engineRef.current.quickRestEndAtMs = now + sec * 1000;
    engineRef.current.quickRestPausedMs = null;
    engineRef.current.quickRestLastBeepSec = null;
    setQuickRestSec(sec);
    playRestBeep(soundRef.current);
  };

  const clearQuickRest = () => {
    engineRef.current.quickRestEndAtMs = null;
    engineRef.current.quickRestPausedMs = null;
    engineRef.current.quickRestLastBeepSec = null;
    setQuickRestSec(null);
  };

  const handleQuickLog = () => {
    const formatMap: Record<TimerMode, WodFormat> = {
      for_time: 'for_time',
      amrap: 'amrap',
      emom: 'emom',
      interval: fixedWorkEnabled ? 'tabata' : 'rounds_with_rest',
      strength: 'strength',
    };

    const eng = engineRef.current;
    const activeElapsedMs =
      eng.sessionElapsedBeforePauseMs +
      (eng.sessionStartedAtMs !== null ? Math.max(0, Date.now() - eng.sessionStartedAtMs) : 0);
    const measuredDurationSec = Math.max(1, Math.round(activeElapsedMs / 1000));

    let scoreText = formatSeconds(currentSec);
    let loggedDurationSec = measuredDurationSec;

    if (mode === 'for_time') {
      loggedDurationSec = Math.max(1, currentSec);
      scoreText = formatSeconds(currentSec);
    } else if (mode === 'amrap') {
      loggedDurationSec = durationMin * 60;
      scoreText = `${completedRounds} Tur${extraReps > 0 ? ` + ${extraReps} Tekrar` : ''} (${durationMin} dk)`;
    } else if (mode === 'strength') {
      scoreText = `${Math.max(completedRounds, currentRound)}/${roundsTotal} Set tamamlandı`;
    } else if (mode === 'emom') {
      loggedDurationSec = roundsTotal * emomIntervalSec;
      scoreText = `${currentRound}/${roundsTotal} Tur tamamlandı`;
    } else {
      scoreText = `${Math.max(completedRounds, currentRound)}/${roundsTotal} Tur tamamlandı`;
    }

    const saved = onSaveQuickLog({
      workoutId: preset?.sourceWorkoutId ?? `timer-${Date.now()}`,
      workoutTitle: title,
      date: new Date().toISOString(),
      level: preferences.level,
      format: preset?.format ?? formatMap[mode],
      score: scoreText,
      durationSec: loggedDurationSec,
      rxStatus:
        preferences.level === 'expert'
          ? 'rx_plus'
          : preferences.level === 'experienced'
            ? 'rx'
            : 'scaled',
      rpe: 8,
    });
    if (saved === false) {
      setQuickLogError('Cihaza kaydedilemedi (depolama dolu olabilir) — Günlükten tekrar dene.');
      return;
    }
    setQuickLogError(null);
    setSavedNotice(true);
  };

  const progressRatio = (() => {
    if (phase === 'idle') return 0;
    if (phase === 'done') return 100;
    if (mode === 'for_time' && phase === 'work') {
      return Math.min(100, (currentSec / Math.max(1, durationMin * 60)) * 100);
    }
    if ((mode === 'strength' || (mode === 'interval' && !fixedWorkEnabled)) && phase === 'work') {
      return (currentRound / Math.max(1, roundsTotal)) * 100;
    }
    return Math.min(100, ((phaseTotalSec - currentSec) / Math.max(1, phaseTotalSec)) * 100);
  })();

  const isManualWorkMode = mode === 'strength' || (mode === 'interval' && !fixedWorkEnabled);
  const manualRestSec = mode === 'strength' ? strengthRestSec : restSec;

  const phaseLabelText =
    phase === 'prep'
      ? 'HAZIRLAN'
      : phase === 'work'
        ? mode === 'strength'
          ? `SET ${currentRound} / ${roundsTotal} · ÇALIŞ`
          : mode === 'interval' && !fixedWorkEnabled
            ? `TUR ${currentRound} / ${roundsTotal} · SERBEST ÇALIŞMA`
            : 'ÇALIŞ'
        : phase === 'rest'
          ? 'DİNLEN'
          : phase === 'done'
            ? 'ANTRENMAN TAMAMLANDI'
            : 'BAŞLAMAYA HAZIR';

  return (
    <section className={isFullscreen ? 'timer-fullscreen' : undefined}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Akıllı Box Zamanlayıcısı</h1>
          <p className="page-subtitle">
            For Time, AMRAP, EMOM, Tabata/Interval ve set arası dinlenmeli Kuvvet sayacı. Duvar
            saati hassasiyeti ve sesli 3-2-1 uyarılarıyla ekrana bakmadan antrenman yap.
          </p>
        </div>
        <div className="chip-row">
          <div className="tag">
            {preferences.soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            {preferences.soundEnabled ? 'Bip Sesleri Aktif' : 'Sessiz Mod'}
          </div>
          {wakeLock.active && (
            <div className="tag tag-work" title="Antrenman süresince ekranın kapanması engelleniyor">
              <Sun size={13} /> Ekran Açık
            </div>
          )}
          <button
            type="button"
            className={`chip ${voiceEnabled ? 'active' : ''}`}
            onClick={() => {
              unlockAudio();
              const next = !voiceEnabled;
              setVoiceEnabled(next);
              if (next && preferences.soundEnabled) {
                speakCue('Sesli anons aktif', true);
              }
            }}
            aria-pressed={voiceEnabled}
            title="Türkçe sesli koç anonslarını aç veya kapat"
          >
            {voiceEnabled ? (
              <Mic size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            ) : (
              <MicOff size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            )}
            Sesli Anons {voiceEnabled ? 'Açık' : 'Kapalı'}
          </button>
          <button
            type="button"
            className={`chip ${isFullscreen ? 'active' : ''}`}
            onClick={() => setIsFullscreen((v) => !v)}
            aria-pressed={isFullscreen}
            title="Tam ekran salon duvar saati modu"
          >
            {isFullscreen ? (
              <Minimize2 size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            ) : (
              <Maximize2 size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            )}
            {isFullscreen ? 'Tam Ekrandan Çık' : 'Tam Ekran Box Modu'}
          </button>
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

          <div className={`timer-phase-label ${phase}`} aria-live="polite" role="status">
            {phaseLabelText}
          </div>

          <div className={`timer-digits ${phase}`} id="timer-display" aria-live="off">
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
                onClick={clearQuickRest}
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
                onClick={startOrResumeTimer}
              >
                <Play size={18} /> {phase === 'idle' || phase === 'done' ? 'Başlat' : 'Devam Et'}
              </button>
            ) : (
              <button
                id="btn-timer-pause"
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={pauseTimer}
              >
                <Pause size={18} /> Duraklat
              </button>
            )}

            {isManualWorkMode && phase === 'work' && isRunning && (
              <button
                type="button"
                className="btn btn-rest btn-lg"
                onClick={completeManualRoundOrSet}
              >
                <Coffee size={18} />{' '}
                {mode === 'strength' ? 'Seti Bitir' : 'Turu Bitirdim'}
                {currentRound < roundsTotal && manualRestSec > 0
                  ? ` → ${formatRestReadable(manualRestSec)} Dinlen`
                  : currentRound >= roundsTotal
                    ? ' → Tamamla'
                    : ' → Sonraki Tur'}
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
                        onClick={() => startQuickRest(sec)}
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
            <div className="row" style={{ marginTop: 18, justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              {savedNotice ? (
                <span className="tag tag-work">Antrenman günlüğüne kaydedildi!</span>
              ) : (
                <button type="button" className="btn btn-primary" onClick={handleQuickLog}>
                  <BookmarkCheck size={16} /> Bu Sonucu Günlüğe Kaydet
                </button>
              )}
              {quickLogError && (
                <span className="tag tag-danger" role="alert">
                  {quickLogError}
                </span>
              )}
              {onLaunchMobility && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onLaunchMobility(DEFAULT_COOLDOWN_ROUTINE_ID)}
                >
                  <Wind size={16} style={{ color: 'var(--rest)' }} /> 8 dk Soğuma Akışına Geç
                </button>
              )}
            </div>
          )}
        </div>

        {/* Sağ: Yüklü WOD Hareket Özeti (Üstte) + Ayar Paneli */}
        <aside className="stack">
          {preset?.movementSummary && preset.movementSummary.length > 0 && (
            <div className="surface" style={{ padding: 18 }}>
              <div className="row-between" style={{ marginBottom: 10 }}>
                <span
                  className="field-label"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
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
                      if (phase === 'idle') {
                        setPhaseTotalSec(val * 60);
                        if (mode === 'amrap') {
                          setCurrentSec(val * 60);
                        }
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
                        setFixedWorkEnabled(true);
                        setWorkSec(20);
                        setRestSec(10);
                        setRoundsTotal(8);
                        if (phase === 'idle') {
                          setCurrentSec(20);
                          setPhaseTotalSec(20);
                        }
                      }}
                    >
                      Klasik Tabata (20/10 × 8)
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setFixedWorkEnabled(true);
                        setWorkSec(40);
                        setRestSec(20);
                        setRoundsTotal(10);
                        if (phase === 'idle') {
                          setCurrentSec(40);
                          setPhaseTotalSec(40);
                        }
                      }}
                    >
                      40/20 × 10
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${!fixedWorkEnabled ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => {
                        setFixedWorkEnabled(false);
                        if (phase === 'idle') {
                          setCurrentSec(0);
                          setPhaseTotalSec(Math.max(1, restSec));
                        }
                      }}
                    >
                      Serbest Tur + Dinlenme
                    </button>
                  </div>

                  <div className="grid-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="iv-work">
                        {fixedWorkEnabled ? 'Çalışma (sn)' : 'Çalışma Modu'}
                      </label>
                      {fixedWorkEnabled ? (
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
                            if (phase === 'idle') {
                              setCurrentSec(v);
                              setPhaseTotalSec(v);
                            }
                          }}
                        />
                      ) : (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ height: 42, justifyContent: 'center' }}
                          onClick={() => {
                            setFixedWorkEnabled(true);
                            if (phase === 'idle') {
                              setCurrentSec(workSec);
                              setPhaseTotalSec(workSec);
                            }
                          }}
                        >
                          Serbest (Sabit Süreye Geç)
                        </button>
                      )}
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="iv-rest">
                        Dinlenme (sn)
                      </label>
                      <input
                        id="iv-rest"
                        type="number"
                        min={0}
                        max={600}
                        className="input font-mono"
                        value={restSec}
                        onChange={(e) => setRestSec(Math.max(0, Number(e.target.value) || 0))}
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
                      onChange={(e) => {
                        const v = Math.max(15, Number(e.target.value) || 60);
                        setStrengthRestSec(v);
                        if (phase === 'idle') {
                          setPhaseTotalSec(v);
                        }
                      }}
                    />
                  </div>
                </div>
              )}

              {!isManualWorkMode && (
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
        </aside>
      </div>
    </section>
  );
};
