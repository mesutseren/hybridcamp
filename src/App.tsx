import { useEffect, useMemo, useState } from 'react';
import { MOVEMENTS } from './data/movements';
import { WORKOUTS } from './data/workouts';
import { TRAINING_PROGRAMS } from './data/programs';
import { MOBILITY_ROUTINES } from './data/mobility';
import { storageRepository } from './storage/repository';
import type {
  CoachVideoOverride,
  CustomWod,
  MobilityProgress,
  Movement,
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
import { ProgramsView } from './components/ProgramsView';
import { MovementDetailModal, MovementsView } from './components/MovementsView';
import { MobilityView } from './components/MobilityView';
import { TimerView } from './components/TimerView';
import { BuilderView } from './components/BuilderView';
import { CoachStudioView } from './components/CoachStudioView';
import { ToolsView } from './components/ToolsView';
import { LogbookView } from './components/LogbookView';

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

  const [timerPreset, setTimerPreset] = useState<TimerPresetPayload | null>(null);
  const [inspectedMovement, setInspectedMovement] = useState<Movement | null>(null);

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
    return allMovements.filter((m) => Boolean(coachVideos[m.id]?.videoUrl || m.media.videoUrl)).length;
  }, [allMovements, coachVideos]);

  // Temayı HTML kök elementine uygula
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', preferences.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', preferences.theme === 'dark' ? '#0E1012' : '#F4F2EC');
    }
  }, [preferences.theme]);

  const handleUpdatePreferences = (patch: Partial<UserPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...patch };
      storageRepository.savePreferences(next);
      return next;
    });
  };

  const handleSaveLog = (entry: Omit<WorkoutLogEntry, 'id'>) => {
    const fullEntry: WorkoutLogEntry = {
      ...entry,
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setLogs((prev) => {
      const next = [fullEntry, ...prev];
      storageRepository.saveLogs(next);
      return next;
    });
  };

  const handleDeleteLog = (id: string) => {
    setLogs((prev) => {
      const next = prev.filter((item) => item.id !== id);
      storageRepository.saveLogs(next);
      return next;
    });
  };

  const handleSavePersonalRecord = (movementId: string, oneRepMaxKg: number, note?: string) => {
    setPersonalRecords((prev) => {
      const next: Record<string, PersonalRecord> = {
        ...prev,
        [movementId]: {
          movementId,
          oneRepMaxKg,
          updatedAt: new Date().toISOString(),
          note,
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
      const nextDays = { ...prev.completedDayIds };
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
      const nextDays = { ...prev.completedDayIds };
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
    setActiveTab('timer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        onChangeTab={setActiveTab}
        preferences={preferences}
        onUpdatePreferences={handleUpdatePreferences}
        counts={{
          workouts: WORKOUTS.length + customWods.length,
          programs: TRAINING_PROGRAMS.length,
          movements: allMovements.length,
          mobility: MOBILITY_ROUTINES.length,
          videosLinked: videosLinkedCount,
          logs: logs.length,
        }}
      />

      <div className="main-area">
        <MobileHeader
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
        />

        <TopContextBar
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
        />

        <main className="page-content">
          {activeTab === 'workouts' && (
            <WorkoutsView
              movementMap={movementMap}
              preferences={preferences}
              customWods={customWods}
              personalRecords={personalRecords}
              onLaunchTimer={handleLaunchTimer}
              onInspectMovement={(m) => setInspectedMovement(m)}
              onSaveLog={handleSaveLog}
              onGoToBuilder={() => setActiveTab('builder')}
            />
          )}

          {activeTab === 'programs' && (
            <ProgramsView
              programs={TRAINING_PROGRAMS}
              movementMap={movementMap}
              preferences={preferences}
              personalRecords={personalRecords}
              progress={programProgress}
              onToggleDayComplete={handleToggleDayComplete}
              onResetProgramProgress={handleResetProgramProgress}
              onLaunchTimer={handleLaunchTimer}
              onInspectMovement={(m) => setInspectedMovement(m)}
            />
          )}

          {activeTab === 'movements' && (
            <MovementsView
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
            <MobilityView
              routines={MOBILITY_ROUTINES}
              movementMap={movementMap}
              progress={mobilityProgress}
              soundEnabled={preferences.soundEnabled}
              onCompleteRoutine={handleCompleteMobilityRoutine}
              onInspectMovement={(m) => setInspectedMovement(m)}
            />
          )}

          {activeTab === 'timer' && (
            <TimerView
              preset={timerPreset}
              preferences={preferences}
              onSaveQuickLog={handleSaveLog}
            />
          )}

          {activeTab === 'builder' && (
            <BuilderView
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
            <CoachStudioView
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
            <ToolsView
              allMovements={allMovements}
              preferences={preferences}
              onSavePersonalRecord={handleSavePersonalRecord}
            />
          )}

          {activeTab === 'logbook' && (
            <LogbookView
              allMovements={allMovements}
              preferences={preferences}
              logs={logs}
              personalRecords={personalRecords}
              onSavePersonalRecord={handleSavePersonalRecord}
              onDeleteLog={handleDeleteLog}
              onAddManualLog={handleSaveLog}
              onImportComplete={handleReloadFromStorage}
            />
          )}
        </main>
      </div>

      <MobileBottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      {/* Herhangi bir sekmeden hareket detayına tıklandığında açılır */}
      {activeTab !== 'movements' && inspectedMovement && (
        <MovementDetailModal
          movement={inspectedMovement}
          movementMap={movementMap}
          preferences={preferences}
          coachVideos={coachVideos}
          onSaveCoachVideo={handleSaveCoachVideo}
          onSelectMovement={(m) => setInspectedMovement(m)}
          onClose={() => setInspectedMovement(null)}
        />
      )}
    </div>
  );
}

export default App;
