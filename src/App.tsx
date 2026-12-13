import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { MOVEMENTS } from './data/movements';
import { WORKOUTS } from './data/workouts';
import { classifyMovementVideoOrigin } from './config/media';
import { storageRepository } from './storage/repository';
import type {
  CoachVideoOverride,
  CustomWod,
  MobilityProgress,
  Movement,
  PersonalBiometricEntry,
  PersonalRecord,
  ProgramProgress,
  TimerPresetPayload,
  UserPreferences,
  WorkoutLogEntry,
} from './types/training';
import {
  MobileBottomNav,
  MobileHeader,
  Sidebar,
  TopContextBar,
} from './components/Navigation';
import type { NavTab } from './components/Navigation';
import { WorkoutsView } from './components/WorkoutsView';

const BUILTIN_PROGRAMS_COUNT = 2;
const BUILTIN_MOBILITY_COUNT = 6;

const LazyProgramsView = lazy(async () => {
  const [{ ProgramsView }, { TRAINING_PROGRAMS }] = await Promise.all([
    import('./components/ProgramsView'),
    import('./data/programs'),
  ]);
  return {
    default: (
      props: Omit<React.ComponentProps<typeof ProgramsView>, 'programs'>
    ) => <ProgramsView {...props} programs={TRAINING_PROGRAMS} />,
  };
});

const LazyMovementsView = lazy(() =>
  import('./components/MovementsView').then((m) => ({ default: m.MovementsView }))
);

const LazyMovementDetailModal = lazy(() =>
  import('./components/MovementsView').then((m) => ({
    default: m.MovementDetailModal,
  }))
);

const LazyMobilityView = lazy(async () => {
  const [{ MobilityView }, { MOBILITY_ROUTINES }] = await Promise.all([
    import('./components/MobilityView'),
    import('./data/mobility'),
  ]);
  return {
    default: (
      props: Omit<React.ComponentProps<typeof MobilityView>, 'routines'>
    ) => <MobilityView {...props} routines={MOBILITY_ROUTINES} />,
  };
});

const LazyTimerView = lazy(() =>
  import('./components/TimerView').then((m) => ({ default: m.TimerView }))
);

const LazyBuilderView = lazy(() =>
  import('./components/BuilderView').then((m) => ({ default: m.BuilderView }))
);

const LazyCoachStudioView = lazy(() =>
  import('./components/CoachStudioView').then((m) => ({
    default: m.CoachStudioView,
  }))
);

const LazyToolsView = lazy(() =>
  import('./components/ToolsView').then((m) => ({ default: m.ToolsView }))
);

const LazyLogbookView = lazy(() =>
  import('./components/LogbookView').then((m) => ({ default: m.LogbookView }))
);

const LazySettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);

function ViewLoadingFallback() {
  return (
    <div
      className="surface"
      role="status"
      aria-live="polite"
      style={{
        padding: '32px 20px',
        textAlign: 'center',
        color: 'var(--text-secondary)',
      }}
    >
      Modül yükleniyor…
    </div>
  );
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('workouts');

  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    storageRepository.getPreferences()
  );
  const [logs, setLogs] = useState<WorkoutLogEntry[]>(() => storageRepository.getLogs());
  const [personalRecords, setPersonalRecords] = useState<Record<string, PersonalRecord>>(() =>
    storageRepository.getPersonalRecords()
  );
  const [customWods, setCustomWods] = useState<CustomWod[]>(() =>
    storageRepository.getCustomWods()
  );
  const [coachVideos, setCoachVideos] = useState<Record<string, CoachVideoOverride>>(() =>
    storageRepository.getCoachVideos()
  );
  const [customMovements, setCustomMovements] = useState<Movement[]>(() =>
    storageRepository.getCustomMovements()
  );
  const [programProgress, setProgramProgress] = useState<ProgramProgress>(() =>
    storageRepository.getProgramProgress()
  );
  const [mobilityProgress, setMobilityProgress] = useState<MobilityProgress>(() =>
    storageRepository.getMobilityProgress()
  );
  const [personalBiometrics, setPersonalBiometrics] = useState<PersonalBiometricEntry[]>(() =>
    storageRepository.getPersonalBiometrics()
  );

  const [timerPreset, setTimerPreset] = useState<TimerPresetPayload | null>(null);
  const [timerPresetKey, setTimerPresetKey] = useState<number>(0);
  const [initialMobilityRoutineId, setInitialMobilityRoutineId] = useState<string | null>(null);
  const [mobilityLaunchKey, setMobilityLaunchKey] = useState<number>(0);
  const [inspectedMovement, setInspectedMovement] = useState<Movement | null>(null);
  const [swUpdateReg, setSwUpdateReg] = useState<ServiceWorkerRegistration | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);

  // Telefon geri tuşu (History API / popstate) için uygulama içi gezinme yığını
  const tabHistoryRef = useRef<NavTab[]>(['workouts']);
  const activeTabRef = useRef<NavTab>(activeTab);
  const inspectedMovementRef = useRef<Movement | null>(inspectedMovement);

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => {
    inspectedMovementRef.current = inspectedMovement;
    if (inspectedMovement) {
      window.history.pushState({ hcNav: true }, '');
    }
  }, [inspectedMovement]);

  useEffect(() => {
    window.history.replaceState({ hcRoot: true }, '');
    const handlePopState = () => {
      // 1) Alt bileşenlerde açık modal / detay / bottom sheet / tam ekran varsa önce onu kapat
      const backEvent = new CustomEvent('hybridcamp-back', { cancelable: true });
      window.dispatchEvent(backEvent);
      if (backEvent.defaultPrevented) {
        if (activeTabRef.current !== 'workouts' || inspectedMovementRef.current) {
          window.history.pushState({ hcNav: true }, '');
        }
        return;
      }

      // 2) Hareket detay modalı açıksa onu kapat
      if (inspectedMovementRef.current) {
        setInspectedMovement(null);
        if (activeTabRef.current !== 'workouts') {
          window.history.pushState({ hcNav: true }, '');
        }
        return;
      }

      // 3) Sekme geçmişinde bir üst sekmeye dön
      if (tabHistoryRef.current.length > 1) {
        tabHistoryRef.current.pop();
        const prevTab = tabHistoryRef.current[tabHistoryRef.current.length - 1] ?? 'workouts';
        setInitialMobilityRoutineId(null);
        setActiveTab(prevTab);
        window.scrollTo({ top: 0 });
        if (prevTab !== 'workouts') {
          window.history.pushState({ hcNav: true, tab: prevTab }, '');
        }
        return;
      }

      // 4) Ana sekme dışında kalındıysa önce WOD ana ekranına dön
      if (activeTabRef.current !== 'workouts') {
        tabHistoryRef.current = ['workouts'];
        setInitialMobilityRoutineId(null);
        setActiveTab('workouts');
        window.scrollTo({ top: 0 });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Yerleşik 40 hareket + Hoca Stüdyosu / CSV-JSON ile eklenen özel hareketler
  const allMovements = useMemo<Movement[]>(() => {
    const byId = new Map<string, Movement>();
    for (const m of MOVEMENTS) byId.set(m.id, m);
    for (const cm of customMovements) byId.set(cm.id, { ...cm, isCustom: true });
    return Array.from(byId.values());
  }, [customMovements]);

  const movementMap = useMemo<Record<string, Movement>>(
    () => Object.fromEntries(allMovements.map((m) => [m.id, m])),
    [allMovements]
  );

  const videosLinkedCount = useMemo(() => {
    return allMovements.filter(
      (m) =>
        classifyMovementVideoOrigin({
          movementId: m.id,
          overrideUrl: coachVideos[m.id]?.videoUrl,
          overrideCoachNote: coachVideos[m.id]?.coachNote,
          defaultMediaUrl: m.media.videoUrl,
          mediaBaseUrl: preferences.mediaBaseUrl,
        }) === 'coach_approved'
    ).length;
  }, [allMovements, coachVideos, preferences.mediaBaseUrl]);

  // Temayı HTML kök elementine uygula
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', preferences.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', preferences.theme === 'dark' ? '#0E1012' : '#F4F2EC');
    }
  }, [preferences.theme]);

  // Service Worker yeni sürüm ve depolama kota olaylarını dinle
  useEffect(() => {
    const handleSwUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{ registration?: ServiceWorkerRegistration }>;
      if (customEvent.detail?.registration) {
        setSwUpdateReg(customEvent.detail.registration);
      }
    };
    const handleStorageError = (event: Event) => {
      const customEvent = event as CustomEvent<{ message?: string }>;
      setStorageError(
        customEvent.detail?.message ??
          'Depolama alanı yazılamadı. Lütfen yedek alıp eski kayıtları kontrol edin.'
      );
    };

    window.addEventListener('hybridcamp-sw-update', handleSwUpdate);
    window.addEventListener('hybridcamp-storage-error', handleStorageError);
    return () => {
      window.removeEventListener('hybridcamp-sw-update', handleSwUpdate);
      window.removeEventListener('hybridcamp-storage-error', handleStorageError);
    };
  }, []);

  const pushTabToHistory = (nextTab: NavTab) => {
    const stack = tabHistoryRef.current;
    if (stack[stack.length - 1] !== nextTab) {
      stack.push(nextTab);
      if (stack.length > 25) stack.shift();
      window.history.pushState({ hcNav: true, tab: nextTab }, '');
    }
  };

  const handleChangeTab = (nextTab: NavTab) => {
    setInitialMobilityRoutineId(null);
    pushTabToHistory(nextTab);
    setActiveTab(nextTab);
    window.scrollTo({ top: 0 });
  };

  const handleApplySwUpdate = () => {
    if (swUpdateReg?.waiting) {
      swUpdateReg.waiting.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  };

  const handleUpdatePreferences = (patch: Partial<UserPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...patch };
      storageRepository.savePreferences(next);
      return next;
    });
  };

  const handleSaveLog = (entry: Omit<WorkoutLogEntry, 'id'>): boolean => {
    const fullEntry: WorkoutLogEntry = {
      ...entry,
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    const nextWithoutFlag = [fullEntry, ...logs].map(({ persistFailed: _pf, ...rest }) => rest);
    const saved = storageRepository.saveLogs(nextWithoutFlag);
    if (saved) {
      setLogs(nextWithoutFlag);
      return true;
    }
    setLogs([{ ...fullEntry, persistFailed: true }, ...logs]);
    return false;
  };

  const handleRetryPersistLogs = (): boolean => {
    const cleaned = logs.map(({ persistFailed: _pf, ...rest }) => rest);
    const saved = storageRepository.saveLogs(cleaned);
    if (saved) {
      setLogs(cleaned);
    }
    return saved;
  };

  const handleDeleteLog = (id: string) => {
    setLogs((prev) => {
      const next = prev.filter((item) => item.id !== id);
      storageRepository.saveLogs(next);
      return next;
    });
  };

  const handleSavePersonalRecord = (movementId: string, oneRepMaxKg: number, note?: string) => {
    const now = new Date().toISOString();
    setPersonalRecords((prev) => {
      const existing = prev[movementId];
      const baseHistory = existing?.history
        ? [...existing.history]
        : existing && existing.oneRepMaxKg > 0
          ? [{ kg: existing.oneRepMaxKg, date: existing.updatedAt }]
          : [];
      const nextHistory = [...baseHistory, { kg: oneRepMaxKg, date: now }].slice(-50);
      const next: Record<string, PersonalRecord> = {
        ...prev,
        [movementId]: {
          movementId,
          oneRepMaxKg,
          updatedAt: now,
          note,
          history: nextHistory,
        },
      };
      storageRepository.savePersonalRecords(next);
      return next;
    });
  };

  const handleSaveCustomWod = (wod: CustomWod) => {
    setCustomWods((prev) => {
      const next = [wod, ...prev];
      storageRepository.saveCustomWods(next);
      return next;
    });
  };

  const handleDeleteCustomWod = (id: string) => {
    setCustomWods((prev) => {
      const next = prev.filter((w) => w.id !== id);
      storageRepository.saveCustomWods(next);
      return next;
    });
  };

  const handleSaveCoachVideo = (movementId: string, override: CoachVideoOverride | null) => {
    setCoachVideos((prev) => {
      const next = { ...prev };
      if (!override) {
        delete next[movementId];
      } else {
        next[movementId] = override;
      }
      storageRepository.saveCoachVideos(next);
      return next;
    });
  };

  const handleAddCustomMovement = (movement: Movement) => {
    const tagged: Movement = { ...movement, isCustom: true };
    setCustomMovements((prev) => {
      const filtered = prev.filter((m) => m.id !== tagged.id);
      const next = [tagged, ...filtered];
      storageRepository.saveCustomMovements(next);
      return next;
    });
  };

  const handleDeleteCustomMovement = (id: string) => {
    setCustomMovements((prev) => {
      const next = prev.filter((m) => m.id !== id);
      storageRepository.saveCustomMovements(next);
      return next;
    });
  };

  const handleBulkImport = (
    newMovements: Movement[],
    videoOverrides: Record<string, CoachVideoOverride>
  ) => {
    if (newMovements.length > 0) {
      setCustomMovements((prev) => {
        const byId = new Map<string, Movement>();
        for (const m of prev) byId.set(m.id, m);
        for (const nm of newMovements) byId.set(nm.id, { ...nm, isCustom: true });
        const next = Array.from(byId.values());
        storageRepository.saveCustomMovements(next);
        return next;
      });
    }
    if (Object.keys(videoOverrides).length > 0) {
      setCoachVideos((prev) => {
        const next = { ...prev, ...videoOverrides };
        storageRepository.saveCoachVideos(next);
        return next;
      });
    }
  };

  const handleToggleDayComplete = (dayId: string) => {
    setProgramProgress((prev) => {
      const nextDays = { ...(prev.completedDayIds ?? {}) };
      if (nextDays[dayId]) {
        delete nextDays[dayId];
      } else {
        nextDays[dayId] = new Date().toISOString();
      }
      const next = { completedDayIds: nextDays };
      storageRepository.saveProgramProgress(next);
      return next;
    });
  };

  const handleResetProgramProgress = (_programId: string, dayIds: string[]) => {
    setProgramProgress((prev) => {
      const nextDays = { ...(prev.completedDayIds ?? {}) };
      for (const id of dayIds) delete nextDays[id];
      const next = { completedDayIds: nextDays };
      storageRepository.saveProgramProgress(next);
      return next;
    });
  };

  const handleCompleteMobilityRoutine = (routineId: string) => {
    setMobilityProgress((prev) => {
      const next: MobilityProgress = {
        completedRoutineCounts: {
          ...prev.completedRoutineCounts,
          [routineId]: (prev.completedRoutineCounts[routineId] ?? 0) + 1,
        },
        lastCompletedAt: {
          ...(prev.lastCompletedAt ?? {}),
          [routineId]: new Date().toISOString(),
        },
      };
      storageRepository.saveMobilityProgress(next);
      return next;
    });
  };

  const handleLaunchTimer = (payload: TimerPresetPayload) => {
    setTimerPreset({ ...payload });
    setTimerPresetKey((k) => k + 1);
    pushTabToHistory('timer');
    setActiveTab('timer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchMobility = (routineId?: string) => {
    setInitialMobilityRoutineId(routineId ?? null);
    setMobilityLaunchKey((k) => k + 1);
    pushTabToHistory('mobility');
    setActiveTab('mobility');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSavePersonalBiometric = (entry: PersonalBiometricEntry) => {
    setPersonalBiometrics((prev) => {
      const next = [entry, ...prev];
      storageRepository.savePersonalBiometrics(next);
      return next;
    });
  };

  const handleDeletePersonalBiometric = (id: string) => {
    setPersonalBiometrics((prev) => {
      const next = prev.filter((item) => item.id !== id);
      storageRepository.savePersonalBiometrics(next);
      return next;
    });
  };

  const handleClearPersonalBiometrics = () => {
    setPersonalBiometrics([]);
    storageRepository.clearPersonalBiometrics();
  };

  const handleReloadFromStorage = () => {
    setPreferences(storageRepository.getPreferences());
    setLogs(storageRepository.getLogs());
    setPersonalRecords(storageRepository.getPersonalRecords());
    setCustomWods(storageRepository.getCustomWods());
    setCoachVideos(storageRepository.getCoachVideos());
    setCustomMovements(storageRepository.getCustomMovements());
    setProgramProgress(storageRepository.getProgramProgress());
    setMobilityProgress(storageRepository.getMobilityProgress());
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        preferences={preferences}
        onUpdatePreferences={handleUpdatePreferences}
        counts={{
          workouts: WORKOUTS.length + customWods.length,
          programs: BUILTIN_PROGRAMS_COUNT,
          movements: allMovements.length,
          mobility: BUILTIN_MOBILITY_COUNT,
          videosLinked: videosLinkedCount,
          logs: logs.length,
        }}
      />

      <div className="main-area">
        <MobileHeader
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
          activeTab={activeTab}
          onOpenSettings={() => handleChangeTab('settings')}
        />

        <TopContextBar
          activeTab={activeTab}
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
        />

        {storageError && (
          <div
            className="sw-update-banner"
            role="alert"
            style={swUpdateReg ? { transform: 'translateX(-50%) translateY(-68px)' } : undefined}
          >
            <span>{storageError}</span>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => setStorageError(null)}
            >
              Kapat
            </button>
          </div>
        )}

        {swUpdateReg && (
          <div className="sw-update-banner" role="status" aria-live="polite">
            <span>Yeni HYBRID CAMP sürümü hazır.</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={handleApplySwUpdate}
              >
                Yenile
              </button>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setSwUpdateReg(null)}
              >
                Sonra
              </button>
            </div>
          </div>
        )}

        <main className="page-content">
          {activeTab === 'workouts' && (
            <WorkoutsView
              movementMap={movementMap}
              preferences={preferences}
              customWods={customWods}
              personalRecords={personalRecords}
              onLaunchTimer={handleLaunchTimer}
              onLaunchMobility={handleLaunchMobility}
              onInspectMovement={(m) => setInspectedMovement(m)}
              onSaveLog={handleSaveLog}
              onGoToBuilder={() => handleChangeTab('builder')}
            />
          )}

          <Suspense fallback={<ViewLoadingFallback />}>
            {activeTab === 'programs' && (
              <LazyProgramsView
                movementMap={movementMap}
                preferences={preferences}
                personalRecords={personalRecords}
                progress={programProgress}
                onToggleDayComplete={handleToggleDayComplete}
                onResetProgramProgress={handleResetProgramProgress}
                onLaunchTimer={handleLaunchTimer}
                onLaunchMobility={handleLaunchMobility}
                onInspectMovement={(m) => setInspectedMovement(m)}
              />
            )}

            {activeTab === 'movements' && (
              <LazyMovementsView
                allMovements={allMovements}
                movementMap={movementMap}
                preferences={preferences}
                coachVideos={coachVideos}
                onSaveCoachVideo={handleSaveCoachVideo}
                selectedMovement={inspectedMovement}
                onSelectMovement={setInspectedMovement}
              />
            )}

            {activeTab === 'mobility' && (
              <LazyMobilityView
                key={mobilityLaunchKey}
                movementMap={movementMap}
                progress={mobilityProgress}
                soundEnabled={preferences.soundEnabled}
                initialRoutineId={initialMobilityRoutineId}
                onCompleteRoutine={handleCompleteMobilityRoutine}
                onInspectMovement={(m) => setInspectedMovement(m)}
              />
            )}

            {activeTab === 'timer' && (
              <LazyTimerView
                key={timerPresetKey}
                preset={timerPreset}
                preferences={preferences}
                onSaveQuickLog={handleSaveLog}
                onLaunchMobility={handleLaunchMobility}
              />
            )}

            {activeTab === 'builder' && (
              <LazyBuilderView
                allMovements={allMovements}
                movementMap={movementMap}
                preferences={preferences}
                customWods={customWods}
                onSaveCustomWod={handleSaveCustomWod}
                onDeleteCustomWod={handleDeleteCustomWod}
                onLaunchTimer={handleLaunchTimer}
              />
            )}

            {activeTab === 'studio' && (
              <LazyCoachStudioView
                allMovements={allMovements}
                customMovements={customMovements}
                coachVideos={coachVideos}
                mediaBaseUrl={preferences.mediaBaseUrl ?? ''}
                onSaveMediaBaseUrl={(baseUrl) =>
                  handleUpdatePreferences({ mediaBaseUrl: baseUrl || undefined })
                }
                onSaveCoachVideo={handleSaveCoachVideo}
                onBulkImport={handleBulkImport}
                onAddCustomMovement={handleAddCustomMovement}
                onDeleteCustomMovement={handleDeleteCustomMovement}
                onInspectMovement={(m) => setInspectedMovement(m)}
              />
            )}

            {activeTab === 'tools' && (
              <LazyToolsView
                allMovements={allMovements}
                preferences={preferences}
                personalRecords={personalRecords}
                onSavePersonalRecord={handleSavePersonalRecord}
              />
            )}

            {activeTab === 'logbook' && (
              <LazyLogbookView
                allMovements={allMovements}
                preferences={preferences}
                logs={logs}
                personalRecords={personalRecords}
                onSavePersonalRecord={handleSavePersonalRecord}
                onDeleteLog={handleDeleteLog}
                onAddManualLog={handleSaveLog}
                onRetryPersistLogs={handleRetryPersistLogs}
                onImportComplete={handleReloadFromStorage}
              />
            )}

            {activeTab === 'settings' && (
              <LazySettingsView
                preferences={preferences}
                onUpdatePreferences={handleUpdatePreferences}
                biometrics={personalBiometrics}
                onSaveBiometric={handleSavePersonalBiometric}
                onDeleteBiometric={handleDeletePersonalBiometric}
                onClearBiometrics={handleClearPersonalBiometrics}
                recentLogs={logs}
              />
            )}
          </Suspense>
        </main>
      </div>

      <MobileBottomNav activeTab={activeTab} onChangeTab={handleChangeTab} />

      {/* Herhangi bir sekmeden hareket detayına tıklandığında açılır */}
      {activeTab !== 'movements' && inspectedMovement && (
        <Suspense fallback={null}>
          <LazyMovementDetailModal
            key={inspectedMovement.id}
            movement={inspectedMovement}
            movementMap={movementMap}
            preferences={preferences}
            coachVideos={coachVideos}
            onSaveCoachVideo={handleSaveCoachVideo}
            onSelectMovement={(m) => setInspectedMovement(m)}
            onClose={() => setInspectedMovement(null)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
