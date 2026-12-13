import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileJson,
  FileSpreadsheet,
  Film,
  Pencil,
  PlayCircle,
  PlusCircle,
  Save,
  Search,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import {
  EQUIPMENT_LABELS,
  LEVEL_META,
  MODALITY_META,
} from '../types/training';
import type {
  CoachVideoOverride,
  EquipmentId,
  Level,
  Modality,
  Movement,
  MovementLevelGuide,
} from '../types/training';
import {
  ANIMATION_ARCHETYPE_OPTIONS,
  generateCsvTemplate,
  generateJsonTemplate,
  getAnimationPhasesForKey,
  inferAnimationKey,
  isSafeVideoUrl,
  parseBulkImport,
  slugifyMovementId,
} from '../utils/csvImport';
import {
  buildYouTubeSearchUrl,
  classifyMovementVideoOrigin,
  normalizeBaseUrl,
  SAMPLE_YOUTUBE_DEMOS,
} from '../config/media';
import { MovementAnimation } from './MovementAnimation';

export interface CoachStudioViewProps {
  allMovements: Movement[];
  customMovements: Movement[];
  coachVideos: Record<string, CoachVideoOverride>;
  mediaBaseUrl?: string;
  onSaveMediaBaseUrl?: (baseUrl: string) => void;
  onSaveCoachVideo: (movementId: string, override: CoachVideoOverride | null) => void;
  onBulkImport: (newMovements: Movement[], videoOverrides: Record<string, CoachVideoOverride>) => void;
  onAddCustomMovement: (movement: Movement) => void;
  onDeleteCustomMovement: (id: string) => void;
  onInspectMovement: (movement: Movement) => void;
}

type StudioTab = 'videos' | 'import' | 'create';
type VideoFilter = 'all' | 'approved' | 'sample' | 'drawing';

const LEVELS: Level[] = ['beginner', 'intermediate', 'experienced', 'expert'];
const MODALITIES: Modality[] = ['weightlifting', 'gymnastics', 'monostructural'];
const ALL_EQUIPMENT: EquipmentId[] = [
  'bodyweight',
  'barbell',
  'dumbbell',
  'kettlebell',
  'pullup_bar',
  'box',
  'jump_rope',
  'wall_ball',
  'rower',
  'rings',
  'bike',
  'rope',
  'resistance_band',
];

interface QuickLevelFormState {
  variationName: string;
  maleKg: string;
  femaleKg: string;
  repRange: string;
  restSec: string;
}

function createInitialLevelForms(): Record<Level, QuickLevelFormState> {
  return {
    beginner: {
      variationName: '',
      maleKg: '',
      femaleKg: '',
      repRange: '10–12 tekrar',
      restSec: '90',
    },
    intermediate: {
      variationName: '',
      maleKg: '',
      femaleKg: '',
      repRange: '8–12 tekrar',
      restSec: '90',
    },
    experienced: {
      variationName: '',
      maleKg: '',
      femaleKg: '',
      repRange: '6–10 tekrar',
      restSec: '90',
    },
    expert: {
      variationName: '',
      maleKg: '',
      femaleKg: '',
      repRange: '5–8 tekrar',
      restSec: '120',
    },
  };
}

function escapeSemicolonCsvCell(value: string): string {
  let str = value;
  // Excel CSV formül enjeksiyonu koruması (=, +, -, @, tab, CR ile başlayan hücreler)
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[;"\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export const CoachStudioView: React.FC<CoachStudioViewProps> = ({
  allMovements,
  customMovements,
  coachVideos,
  mediaBaseUrl = '',
  onSaveMediaBaseUrl,
  onSaveCoachVideo,
  onBulkImport,
  onAddCustomMovement,
  onDeleteCustomMovement,
  onInspectMovement,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('videos');

  // --- Tab 1: Toplu Video Eşleştirme durumu ---
  const [prevMediaBaseUrl, setPrevMediaBaseUrl] = useState(mediaBaseUrl);
  const [baseUrlDraft, setBaseUrlDraft] = useState(mediaBaseUrl);
  const [baseUrlSaved, setBaseUrlSaved] = useState(false);
  const [baseUrlError, setBaseUrlError] = useState<string | null>(null);

  if (prevMediaBaseUrl !== mediaBaseUrl) {
    setPrevMediaBaseUrl(mediaBaseUrl);
    setBaseUrlDraft(mediaBaseUrl);
    setBaseUrlError(null);
  }
  const [videoSearch, setVideoSearch] = useState('');
  const [videoFilter, setVideoFilter] = useState<VideoFilter>('all');
  const [drafts, setDrafts] = useState<Record<string, { videoUrl: string; coachNote: string }>>({});
  const [savedVideoId, setSavedVideoId] = useState<string | null>(null);
  const [videoErrors, setVideoErrors] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // --- Tab 2: Toplu CSV / JSON Yükle durumu ---
  const [importText, setImportText] = useState('');
  const [importFileName, setImportFileName] = useState('yapistirilan-veri.csv');
  const [isDragging, setIsDragging] = useState(false);
  const [importSuccessBanner, setImportSuccessBanner] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // --- Tab 3: Yeni Hareket Ekle / Düzenle durumu ---
  const [editingMovementId, setEditingMovementId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newModality, setNewModality] = useState<Modality>('weightlifting');
  const [newDifficulty, setNewDifficulty] = useState<Level>('intermediate');
  const [newEquipment, setNewEquipment] = useState<EquipmentId[]>(['dumbbell']);
  const [newAnimKey, setNewAnimKey] = useState('db_snatch');
  const [animKeyManuallySet, setAnimKeyManuallySet] = useState(false);
  const [newMuscles, setNewMuscles] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newStep1, setNewStep1] = useState('');
  const [newStep2, setNewStep2] = useState('');
  const [newStep3, setNewStep3] = useState('');
  const [newCues, setNewCues] = useState('');
  const [newFault, setNewFault] = useState('');
  const [newFaultFix, setNewFaultFix] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newCoachNote, setNewCoachNote] = useState('');
  const [newTrack1RM, setNewTrack1RM] = useState(false);
  const [levelForms, setLevelForms] = useState<Record<Level, QuickLevelFormState>>(
    createInitialLevelForms
  );
  const [createFeedback, setCreateFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  // Yardımcı haritalar ve istatistikler
  const existingIdSet = useMemo(() => new Set(allMovements.map((m) => m.id)), [allMovements]);

  const movementMap = useMemo(() => {
    const map: Record<string, Movement> = {};
    for (const m of allMovements) {
      map[m.id] = m;
    }
    return map;
  }, [allMovements]);

  const normalizedMediaBaseUrl = normalizeBaseUrl(mediaBaseUrl);
  const hasCdnBaseUrl = Boolean(normalizedMediaBaseUrl);

  const videoStats = useMemo(() => {
    let coachApproved = 0;
    let sampleDemo = 0;
    let drawingOnly = 0;
    for (const m of allMovements) {
      const origin = classifyMovementVideoOrigin({
        movementId: m.id,
        overrideUrl: coachVideos[m.id]?.videoUrl,
        overrideCoachNote: coachVideos[m.id]?.coachNote,
        defaultMediaUrl: m.media.videoUrl,
        mediaBaseUrl: normalizedMediaBaseUrl,
      });
      if (origin === 'coach_approved') coachApproved += 1;
      else if (origin === 'sample_demo') sampleDemo += 1;
      else drawingOnly += 1;
    }
    const total = allMovements.length;
    const linked = coachApproved + sampleDemo;
    const pending = drawingOnly;
    const approvedPct = total > 0 ? Math.round((coachApproved / total) * 100) : 0;
    return { total, coachApproved, sampleDemo, drawingOnly, linked, pending, pct: approvedPct };
  }, [allMovements, coachVideos, normalizedMediaBaseUrl]);
  const editingMovement = useMemo(
    () =>
      editingMovementId
        ? customMovements.find((m) => m.id === editingMovementId) ?? null
        : null,
    [customMovements, editingMovementId]
  );

  const filteredMovementsForVideo = useMemo(() => {
    const q = videoSearch.trim().toLocaleLowerCase('tr-TR');
    return allMovements.filter((m) => {
      const origin = classifyMovementVideoOrigin({
        movementId: m.id,
        overrideUrl: coachVideos[m.id]?.videoUrl,
        overrideCoachNote: coachVideos[m.id]?.coachNote,
        defaultMediaUrl: m.media.videoUrl,
        mediaBaseUrl: normalizedMediaBaseUrl,
      });

      if (videoFilter === 'approved' && origin !== 'coach_approved') return false;
      if (videoFilter === 'sample' && origin !== 'sample_demo') return false;
      if (videoFilter === 'drawing' && origin !== 'drawing') return false;

      if (!q) return true;
      return (
        m.name.toLocaleLowerCase('tr-TR').includes(q) ||
        m.turkishSubtitle.toLocaleLowerCase('tr-TR').includes(q) ||
        m.id.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [allMovements, coachVideos, videoSearch, videoFilter, normalizedMediaBaseUrl]);

  const getRowDraft = (m: Movement): { videoUrl: string; coachNote: string } => {
    if (drafts[m.id]) return drafts[m.id];
    const override = coachVideos[m.id];
    return {
      videoUrl: override?.videoUrl ?? m.media.videoUrl ?? '',
      coachNote: override?.coachNote ?? m.media.coachNote ?? '',
    };
  };

  const updateRowDraft = (m: Movement, patch: Partial<{ videoUrl: string; coachNote: string }>) => {
    const current = getRowDraft(m);
    setDrafts((prev) => ({
      ...prev,
      [m.id]: { ...current, ...patch },
    }));
    if (videoErrors[m.id]) {
      setVideoErrors((prev) => {
        const next = { ...prev };
        delete next[m.id];
        return next;
      });
    }
  };

  const handleSaveRowVideo = (m: Movement) => {
    const draft = getRowDraft(m);
    const trimmedUrl = draft.videoUrl.trim();
    const trimmedNote = draft.coachNote.trim();

    if (!trimmedUrl) {
      onSaveCoachVideo(m.id, null);
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[m.id];
        return next;
      });
      setSavedVideoId(m.id);
      setTimeout(() => setSavedVideoId((cur) => (cur === m.id ? null : cur)), 2200);
      return;
    }

    if (!isSafeVideoUrl(trimmedUrl)) {
      setVideoErrors((prev) => ({
        ...prev,
        [m.id]: 'Geçerli bir https://, http:// veya /videos/... bağlantısı girin.',
      }));
      return;
    }

    onSaveCoachVideo(m.id, {
      videoUrl: trimmedUrl,
      coachNote: trimmedNote || undefined,
      updatedAt: new Date().toISOString(),
    });
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[m.id];
      return next;
    });
    setSavedVideoId(m.id);
    setTimeout(() => setSavedVideoId((cur) => (cur === m.id ? null : cur)), 2200);
  };

  const handleRemoveRowVideo = (m: Movement) => {
    onSaveCoachVideo(m.id, null);
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[m.id];
      return next;
    });
    setVideoErrors((prev) => {
      const next = { ...prev };
      delete next[m.id];
      return next;
    });
  };

  const handleCopyFilename = (movementId: string) => {
    const hint = `${movementId}.mp4`;
    navigator.clipboard?.writeText(hint).catch(() => {});
    setCopiedId(movementId);
    setTimeout(() => setCopiedId((cur) => (cur === movementId ? null : cur)), 1800);
  };

  const handleExportVideoJson = () => {
    const exportMap: Record<string, CoachVideoOverride> = {};
    for (const m of allMovements) {
      const override = coachVideos[m.id];
      if (override?.videoUrl?.trim()) {
        exportMap[m.id] = override;
      } else if (m.media.videoUrl?.trim()) {
        exportMap[m.id] = {
          videoUrl: m.media.videoUrl.trim(),
          coachNote: m.media.coachNote,
          updatedAt: new Date().toISOString(),
        };
      }
    }
    const payload = {
      app: 'HYBRID CAMP',
      exportedAt: new Date().toISOString(),
      videoCount: Object.keys(exportMap).length,
      videoOverrides: exportMap,
    };
    triggerFileDownload(
      `${JSON.stringify(payload, null, 2)}\n`,
      `hybrid-camp-videolar-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json;charset=utf-8'
    );
  };

  const handleExportPreFilledVideoCsv = () => {
    const header = 'id;name;video_url;coach_note';
    const rows = allMovements.map((m) => {
      const videoUrl = coachVideos[m.id]?.videoUrl?.trim() || m.media.videoUrl?.trim() || '';
      const coachNote = coachVideos[m.id]?.coachNote?.trim() || m.media.coachNote?.trim() || '';
      return [m.id, m.name, videoUrl, coachNote].map(escapeSemicolonCsvCell).join(';');
    });
    const csvContent = `\uFEFF${[header, ...rows].join('\r\n')}\r\n`;
    triggerFileDownload(
      csvContent,
      `hybrid-camp-video-sablonu-${new Date().toISOString().slice(0, 10)}.csv`,
      'text/csv;charset=utf-8'
    );
  };

  // --- Tab 2: Toplu Yükleme İşleyicileri ---
  const parsedImport = useMemo(() => {
    if (!importText.trim()) return null;
    return parseBulkImport(importText, importFileName, existingIdSet);
  }, [importText, importFileName, existingIdSet]);

  const handleReadFile = (file: File | undefined) => {
    if (!file) return;
    setImportSuccessBanner(null);
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setImportFileName(file.name);
      setImportText(content);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleDropFile = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleReadFile(file);
  };

  const handleConfirmBulkImport = () => {
    if (!parsedImport) return;
    const movCount = parsedImport.movements.length;
    const vidCount = Object.keys(parsedImport.videoOverrides).length;
    if (movCount === 0 && vidCount === 0) return;

    onBulkImport(parsedImport.movements, parsedImport.videoOverrides);
    setImportText('');
    setImportFileName('yapistirilan-veri.csv');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setImportSuccessBanner(
      `${movCount} yeni hareket ve ${vidCount} hoca videosu başarıyla uygulamaya aktarıldı!`
    );
  };

  // --- Tab 3: Manuel Hareket Ekleme İşleyicileri ---
  const computedSlug = useMemo(() => slugifyMovementId(newName), [newName]);

  const syncSmartAnimation = (nextModality: Modality, nextEquip: EquipmentId[], nextName: string) => {
    if (!animKeyManuallySet) {
      setNewAnimKey(inferAnimationKey(nextModality, nextEquip, nextName));
    }
  };

  const toggleEquipment = (eq: EquipmentId) => {
    setNewEquipment((prev) => {
      const exists = prev.includes(eq);
      const next = exists ? prev.filter((item) => item !== eq) : [...prev, eq];
      const safeNext: EquipmentId[] = next.length > 0 ? next : ['bodyweight'];
      syncSmartAnimation(newModality, safeNext, newName);
      return safeNext;
    });
  };

  const updateLevelForm = (level: Level, patch: Partial<QuickLevelFormState>) => {
    setLevelForms((prev) => ({
      ...prev,
      [level]: { ...prev[level], ...patch },
    }));
  };

  const resetCreateForm = () => {
    setEditingMovementId(null);
    setNewName('');
    setNewSubtitle('');
    setNewModality('weightlifting');
    setNewDifficulty('intermediate');
    setNewEquipment(['dumbbell']);
    setNewAnimKey('db_snatch');
    setAnimKeyManuallySet(false);
    setNewMuscles('');
    setNewSummary('');
    setNewStep1('');
    setNewStep2('');
    setNewStep3('');
    setNewCues('');
    setNewFault('');
    setNewFaultFix('');
    setNewVideoUrl('');
    setNewCoachNote('');
    setNewTrack1RM(false);
    setLevelForms(createInitialLevelForms());
  };

  const handleStartEditMovement = (cm: Movement) => {
    setActiveTab('create');
    setEditingMovementId(cm.id);
    setCreateFeedback(null);
    setNewName(cm.name);
    setNewSubtitle(cm.turkishSubtitle);
    setNewModality(cm.modality);
    setNewDifficulty(cm.difficultyBase);
    setNewEquipment(cm.equipment.length > 0 ? [...cm.equipment] : ['bodyweight']);
    setNewAnimKey(cm.media.animationKey);
    setAnimKeyManuallySet(true);
    setNewMuscles(cm.primaryMuscles.join(', '));
    setNewSummary(cm.summary);
    setNewStep1(cm.steps[0]?.instruction ?? '');
    setNewStep2(cm.steps[1]?.instruction ?? '');
    setNewStep3(cm.steps[2]?.instruction ?? '');
    setNewCues(cm.cues.join('\n'));
    setNewFault(cm.commonFaults[0]?.fault ?? '');
    setNewFaultFix(cm.commonFaults[0]?.fix ?? '');
    setNewVideoUrl(coachVideos[cm.id]?.videoUrl ?? cm.media.videoUrl ?? '');
    setNewCoachNote(coachVideos[cm.id]?.coachNote ?? cm.media.coachNote ?? '');
    setNewTrack1RM(Boolean(cm.trackOneRepMax));

    const toLevelState = (lvl: Level): QuickLevelFormState => {
      const g = cm.levelGuide[lvl];
      return {
        variationName: g.variationName ?? '',
        maleKg: g.suggestedWeightKg?.male ? String(g.suggestedWeightKg.male) : '',
        femaleKg: g.suggestedWeightKg?.female ? String(g.suggestedWeightKg.female) : '',
        repRange: g.repRange ?? '8–12 tekrar',
        restSec: String(g.recommendedRestSec ?? 90),
      };
    };

    setLevelForms({
      beginner: toLevelState('beginner'),
      intermediate: toLevelState('intermediate'),
      experienced: toLevelState('experienced'),
      expert: toLevelState('expert'),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateCustomMovement = (e: React.FormEvent) => {
    e.preventDefault();
    setCreateFeedback(null);

    const trimmedName = newName.trim();
    const trimmedSubtitle = newSubtitle.trim();
    if (!trimmedName) {
      setCreateFeedback({ type: 'err', text: 'Hareket adı zorunludur.' });
      return;
    }

    const trimmedVideo = newVideoUrl.trim();
    if (trimmedVideo && !isSafeVideoUrl(trimmedVideo)) {
      setCreateFeedback({
        type: 'err',
        text: 'Video bağlantısı geçersiz. https://, http:// veya /videos/... biçiminde girin.',
      });
      return;
    }

    const isEditing = Boolean(editingMovementId);
    const existingEdited = isEditing
      ? customMovements.find((m) => m.id === editingMovementId)
      : undefined;

    let finalId: string;
    if (editingMovementId) {
      finalId = editingMovementId;
    } else {
      const baseId = slugifyMovementId(trimmedName) || `ozel-hareket-${Date.now()}`;
      finalId = baseId;
      let suffix = 2;
      while (existingIdSet.has(finalId)) {
        finalId = `${baseId}-${suffix}`;
        suffix += 1;
      }
    }

    const muscles = newMuscles
      .split(/[,;|]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const steps = [
      { phase: '1. Kurulum', instruction: newStep1.trim() },
      { phase: '2. Uygulama', instruction: newStep2.trim() },
      { phase: '3. Bitiş', instruction: newStep3.trim() },
    ].filter((st) => st.instruction.length > 0);

    const cues = newCues
      .split(/\r?\n|\|/)
      .map((c) => c.trim())
      .filter(Boolean);

    const summaryText =
      newSummary.trim() ||
      `${trimmedName} — Hoca Stüdyosu ile eklenen fonksiyonel antrenman hareketi.`;

    const buildGuide = (lvl: Level): MovementLevelGuide => {
      const form = levelForms[lvl];
      const male = Number(form.maleKg.replace(',', '.'));
      const female = Number(form.femaleKg.replace(',', '.'));
      const hasMale = Number.isFinite(male) && male > 0;
      const hasFemale = Number.isFinite(female) && female > 0;
      const restVal = Number(form.restSec);

      return {
        variationName: form.variationName.trim() || `${LEVEL_META[lvl].label} ${trimmedName}`,
        suggestedWeightKg:
          hasMale || hasFemale
            ? {
                male: hasMale ? male : female,
                female: hasFemale ? female : Math.round(male * 0.7 * 2) / 2,
              }
            : undefined,
        repRange: form.repRange.trim() || '8–12 tekrar',
        recommendedSets: lvl === 'beginner' ? '3 set' : lvl === 'expert' ? '5 set' : '4 set',
        recommendedRestSec: Number.isFinite(restVal) && restVal >= 0 ? Math.round(restVal) : 90,
        notes: LEVEL_META[lvl].description,
      };
    };

    const created: Movement = {
      id: finalId,
      name: trimmedName,
      turkishSubtitle: trimmedSubtitle || `${trimmedName} (Özel Hareket)`,
      modality: newModality,
      difficultyBase: newDifficulty,
      equipment: newEquipment.length > 0 ? newEquipment : ['bodyweight'],
      primaryMuscles: muscles.length > 0 ? muscles : ['Tüm Vücut'],
      secondaryMuscles: existingEdited?.secondaryMuscles ?? [],
      sensitivitySafe: existingEdited?.sensitivitySafe ?? [],
      summary: summaryText,
      steps:
        steps.length > 0
          ? steps
          : [
              { phase: '1. Kurulum', instruction: 'Dengeli duruş al ve gövdeyi stabilize et.' },
              { phase: '2. Uygulama', instruction: summaryText },
              { phase: '3. Bitiş', instruction: 'Kontrollü biçimde başlangıç pozisyonuna dön.' },
            ],
      cues: cues.length > 0 ? cues : ['Nötr omurga ve tam hareket açıklığı koru'],
      commonFaults: newFault.trim()
        ? [
            {
              fault: newFault.trim(),
              fix: newFaultFix.trim() || 'Ağırlığı düşürüp kontrollü form ile tekrar et.',
            },
          ]
        : [
            {
              fault: 'Hız uğruna formun bozulması',
              fix: 'Tempoyu yavaşlatıp her tekrarda tam kilitlenmeyi hedefle.',
            },
          ],
      media: {
        animationKey: newAnimKey,
        animationPhases: getAnimationPhasesForKey(newAnimKey),
        coachNote: newCoachNote.trim() || undefined,
      },
      levelGuide: {
        beginner: buildGuide('beginner'),
        intermediate: buildGuide('intermediate'),
        experienced: buildGuide('experienced'),
        expert: buildGuide('expert'),
      },
      substitutions: existingEdited?.substitutions ?? [],
      trackOneRepMax: newTrack1RM,
      isCustom: true,
    };

    onAddCustomMovement(created);

    if (trimmedVideo) {
      onSaveCoachVideo(created.id, {
        videoUrl: trimmedVideo,
        coachNote: newCoachNote.trim() || undefined,
        updatedAt: new Date().toISOString(),
      });
    } else if (isEditing && coachVideos[created.id]) {
      onSaveCoachVideo(created.id, null);
    }

    resetCreateForm();
    setCreateFeedback({
      type: 'ok',
      text: isEditing
        ? `"${created.name}" (${created.id}) başarıyla güncellendi!`
        : `"${created.name}" (${created.id}) hareket kütüphanesine eklendi!`,
    });
  };

  const previewAnimationMedia = useMemo(
    () => ({
      animationKey: newAnimKey,
      animationPhases: getAnimationPhasesForKey(newAnimKey),
    }),
    [newAnimKey]
  );

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Hoca Stüdyosu</h1>
          <p className="page-subtitle">
            Kendi salonunun hareket videolarını topluca eşleştir, Excel (CSV) veya JSON şablonlarıyla
            tek seferde yüzlerce hareket ve video aktar ya da sıfırdan yeni fonksiyonel antrenman
            hareketleri oluştur.
          </p>
        </div>

        <div className="chip-row">
          {hasCdnBaseUrl ? (
            <>
              <span className="tag tag-work">
                <Cloud size={13} /> CDN Aktif · Hoca Onaylı: {videoStats.coachApproved}/{videoStats.total}
              </span>
              {videoStats.sampleDemo > 0 && (
                <span className="tag tag-gold">
                  <Video size={13} /> Örnek Video (Demo): {videoStats.sampleDemo}
                </span>
              )}
            </>
          ) : (
            <>
              <span className="tag tag-work">
                <Video size={13} /> Hoca Onaylı: {videoStats.coachApproved}/{videoStats.total}
              </span>
              <span className="tag tag-gold">
                <Video size={13} /> Örnek Video: {videoStats.sampleDemo}
              </span>
            </>
          )}
          <span className="tag tag-accent">
            <PlusCircle size={13} /> {customMovements.length} Özel Hareket
          </span>
        </div>
      </div>

      {/* Sekme Seçici */}
      <div className="chip-row" style={{ marginBottom: 22 }} role="tablist" aria-label="Hoca Stüdyosu Sekmeleri">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'videos'}
          className={`chip ${activeTab === 'videos' ? 'active' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}
          onClick={() => setActiveTab('videos')}
        >
          <Video size={15} />
          Toplu Video Eşleştirme
          <span className="font-mono text-xs" style={{ opacity: 0.8 }}>
            ({videoStats.linked}/{videoStats.total})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'import'}
          className={`chip ${activeTab === 'import' ? 'active' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}
          onClick={() => setActiveTab('import')}
        >
          <Upload size={15} />
          Toplu CSV / JSON Yükle
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'create'}
          className={`chip ${activeTab === 'create' ? 'active' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}
          onClick={() => setActiveTab('create')}
        >
          <PlusCircle size={15} />
          Yeni Hareket Ekle
          <span className="font-mono text-xs" style={{ opacity: 0.8 }}>
            ({customMovements.length})
          </span>
        </button>
      </div>

      {/* ===================================================================
          TAB 1: TOPLU VİDEO EŞLEŞTİRME
         =================================================================== */}
      {activeTab === 'videos' && (
        <div className="stack">
          {/* Özet Metrik Kartları */}
          <div className="stats-strip" style={{ marginBottom: 6 }}>
            <div className="surface stat-tile">
              <div className="stat-label">Toplam Hareket</div>
              <div className="stat-value font-mono">{videoStats.total}</div>
              <div className="text-xs muted" style={{ marginTop: 4 }}>
                Yerleşik + özel kütüphane
              </div>
            </div>

            {hasCdnBaseUrl ? (
              <>
                <div className="surface stat-tile">
                  <div className="stat-label">CDN Otomatik Eşleşme</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--work)' }}>
                    {videoStats.total}/{videoStats.total}
                  </div>
                  <div className="text-xs muted" style={{ marginTop: 4 }}>
                    Aktif (<code className="font-mono">&lt;id&gt;.mp4</code>) · Eksik dosyalar
                    temsili animasyona düşer
                  </div>
                </div>

                <div className="surface stat-tile">
                  <div className="stat-label">Özel Tekil URL Override</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--rest)' }}>
                    {videoStats.linked}
                  </div>
                  <div className="text-xs muted" style={{ marginTop: 4 }}>
                    Diğer {videoStats.pending} hareket CDN taban adresinden otomatik eşleşir
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="surface stat-tile">
                  <div className="stat-label">Hoca Onaylı Video</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--work)' }}>
                    {videoStats.coachApproved}
                  </div>
                  <div className="text-xs muted" style={{ marginTop: 4 }}>
                    %{videoStats.pct} gerçek hoca onaylı kayıt
                  </div>
                </div>

                <div className="surface stat-tile">
                  <div className="stat-label">Örnek Video (Demo)</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--gold)' }}>
                    {videoStats.sampleDemo}
                  </div>
                  <div className="text-xs muted" style={{ marginTop: 4 }}>
                    Hoca onay sayısına dahil edilmez · Kendi çekiminle değiştir
                  </div>
                </div>

                <div className="surface stat-tile">
                  <div className="stat-label">Temsili Çizim</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--text-secondary)' }}>
                    {videoStats.drawingOnly}
                  </div>
                  <div className="text-xs muted" style={{ marginTop: 4 }}>
                    Video eklenene kadar vektör çizim aktif
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Video Kapsama Çubuğu */}
          <div className="surface" style={{ padding: '12px 16px' }}>
            <div className="row-between" style={{ marginBottom: 6, flexWrap: 'wrap', gap: 6 }}>
              <span
                className="text-xs muted"
                style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}
              >
                {hasCdnBaseUrl
                  ? 'CDN Otomatik Eşleşme + Hoca Onay Durumu'
                  : 'Hoca Onaylı Video Tamamlama Oranı'}
              </span>
              <span className="font-mono text-xs" style={{ fontWeight: 700 }}>
                {`Hoca Onaylı: %${videoStats.pct} (${videoStats.coachApproved}/${videoStats.total}) · Örnek Demo: ${videoStats.sampleDemo}`}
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
                  width: `${hasCdnBaseUrl ? 100 : videoStats.pct}%`,
                  height: '100%',
                  background: 'var(--work)',
                  transition: 'width 0.25s ease',
                }}
              />
            </div>
          </div>

          {/* Cloudflare R2 / CDN Otomatik Taban Adresi */}
          {onSaveMediaBaseUrl && (
            <div className="surface" style={{ padding: '14px 16px' }}>
              <div className="row-between" style={{ marginBottom: 8, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Cloudflare R2 / CDN Otomatik Video Taban Adresi
                  </div>
                  <div className="text-xs muted">
                    Bucket adresini tek sefer girdiğinde tüm hareketler otomatik olarak{' '}
                    <code className="font-mono">&lt;adres&gt;/&lt;id&gt;.mp4</code> ile eşleşir; henüz
                    yüklenmeyen hareketler temsili animasyonla devam eder.
                  </div>
                </div>
                {Boolean(normalizeBaseUrl(mediaBaseUrl)) && (
                  <span className="tag tag-work">R2 / CDN Bağlı</span>
                )}
              </div>

              <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  style={{ flex: 1, minWidth: 220 }}
                  placeholder="https://medya.alanadin.com/videos veya /videos"
                  aria-label="Cloudflare R2 veya CDN video taban adresi"
                  value={baseUrlDraft}
                  onChange={(e) => {
                    setBaseUrlDraft(e.target.value);
                    setBaseUrlSaved(false);
                    if (baseUrlError) setBaseUrlError(null);
                  }}
                />
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    const raw = baseUrlDraft.trim();
                    if (!raw) {
                      setBaseUrlDraft('');
                      setBaseUrlError(null);
                      onSaveMediaBaseUrl('');
                      setBaseUrlSaved(true);
                      setTimeout(() => setBaseUrlSaved(false), 2600);
                      return;
                    }
                    const normalized = normalizeBaseUrl(raw);
                    if (!normalized) {
                      setBaseUrlSaved(false);
                      setBaseUrlError(
                        'Geçersiz taban adresi. Adres https://, http:// veya / ile başlamalıdır.'
                      );
                      return;
                    }
                    setBaseUrlError(null);
                    setBaseUrlDraft(normalized);
                    onSaveMediaBaseUrl(normalized);
                    setBaseUrlSaved(true);
                    setTimeout(() => setBaseUrlSaved(false), 2600);
                  }}
                >
                  <Save size={14} /> {baseUrlSaved ? 'Kaydedildi' : 'Taban Adresi Kaydet'}
                </button>
                {mediaBaseUrl && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setBaseUrlDraft('');
                      setBaseUrlError(null);
                      onSaveMediaBaseUrl('');
                    }}
                  >
                    Temizle
                  </button>
                )}
              </div>
              {baseUrlError && (
                <div
                  className="text-xs"
                  role="alert"
                  style={{
                    color: 'var(--danger)',
                    marginTop: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <AlertCircle size={13} /> {baseUrlError}
                </div>
              )}
            </div>
          )}

          {/* Örnek YouTube Demo Videoları + Arama + Filtre + JSON İndir */}
          <div className="surface" style={{ padding: '12px 16px' }}>
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                  Örnek YouTube Teknik Videoları & Hızlı Arama
                </div>
                <div className="text-xs muted">
                  12 temel hareket için doğrulanmış örnek YouTube demolarını tek tıkla yükleyip
                  önizleyebilir, her hareketin yanındaki <strong>YouTube’da Ara</strong> ile referans
                  video bulabilirsin.
                </div>
              </div>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    const now = new Date().toISOString();
                    const overrides: Record<string, CoachVideoOverride> = {};
                    for (const [id, demo] of Object.entries(SAMPLE_YOUTUBE_DEMOS)) {
                      if (!coachVideos[id]?.videoUrl) {
                        overrides[id] = {
                          videoUrl: demo.videoUrl,
                          coachNote: demo.coachNote,
                          updatedAt: now,
                        };
                      }
                    }
                    onBulkImport([], overrides);
                    setDrafts({});
                  }}
                >
                  <PlayCircle size={14} /> 12 Örnek YouTube Demosu Yükle
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    for (const [id, demo] of Object.entries(SAMPLE_YOUTUBE_DEMOS)) {
                      if (coachVideos[id]?.videoUrl === demo.videoUrl) {
                        onSaveCoachVideo(id, null);
                      }
                    }
                    setDrafts({});
                  }}
                >
                  Örnek Demoları Temizle
                </button>
              </div>
            </div>
          </div>

          <div className="filter-bar" style={{ marginBottom: 4 }}>
            <div className="search-wrap">
              <Search size={16} />
              <input
                type="search"
                className="input"
                placeholder="Hareket adı veya ID ara..."
                value={videoSearch}
                onChange={(e) => setVideoSearch(e.target.value)}
              />
            </div>

            <div className="chip-row">
              <button
                type="button"
                className={`chip ${videoFilter === 'all' ? 'active' : ''}`}
                onClick={() => setVideoFilter('all')}
              >
                Tümü ({videoStats.total})
              </button>
              <button
                type="button"
                className={`chip ${videoFilter === 'approved' ? 'active' : ''}`}
                onClick={() => setVideoFilter('approved')}
              >
                Hoca Onaylı ({videoStats.coachApproved})
              </button>
              <button
                type="button"
                className={`chip ${videoFilter === 'sample' ? 'active' : ''}`}
                onClick={() => setVideoFilter('sample')}
              >
                Örnek Video ({videoStats.sampleDemo})
              </button>
              <button
                type="button"
                className={`chip ${videoFilter === 'drawing' ? 'active' : ''}`}
                onClick={() => setVideoFilter('drawing')}
              >
                Temsili Çizim ({videoStats.drawingOnly})
              </button>
            </div>

            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleExportPreFilledVideoCsv}
              >
                <FileSpreadsheet size={14} /> Mevcut Hareketleri CSV Olarak İndir (Video Şablonu)
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleExportVideoJson}
              >
                <Download size={14} /> Video Listesini JSON İndir
              </button>
            </div>
          </div>

          {/* Hareket Video Eşleştirme Listesi */}
          {filteredMovementsForVideo.length === 0 ? (
            <div className="surface empty-state">
              <Film size={28} style={{ opacity: 0.45, marginBottom: 8 }} />
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Eşleşen hareket bulunamadı</div>
              <div className="text-sm muted">
                Arama metnini temizle veya filtreyi "Tümü" olarak değiştir.
              </div>
            </div>
          ) : (
            <div className="stack-sm">
              {filteredMovementsForVideo.map((m) => {
                const draft = getRowDraft(m);
                const hasOverride = Boolean(coachVideos[m.id]?.videoUrl?.trim());
                const hasAnyVideo = hasOverride || Boolean(m.media.videoUrl?.trim());
                const rowError = videoErrors[m.id];
                const isJustSaved = savedVideoId === m.id;
                const isCopied = copiedId === m.id;

                return (
                  <div
                    key={m.id}
                    className="surface"
                    style={{
                      padding: 16,
                      borderLeft: hasAnyVideo
                        ? '3px solid var(--work)'
                        : '3px solid var(--border-strong)',
                    }}
                  >
                    <div className="row-between" style={{ flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className="tag tag-accent">{MODALITY_META[m.modality].code}</span>
                        <strong style={{ fontSize: '1.05rem', textTransform: 'uppercase' }} className="font-display">
                          {m.name}
                        </strong>
                        <span className="text-sm muted">— {m.turkishSubtitle}</span>
                        {m.isCustom && <span className="tag tag-gold">Özel</span>}
                      </div>

                      <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                        <a
                          href={buildYouTubeSearchUrl(m.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          style={{ textDecoration: 'none' }}
                          title={`${m.name} için YouTube’da örnek video ara`}
                        >
                          <ExternalLink size={12} /> YouTube’da Ara
                        </a>

                        <button
                          type="button"
                          className="btn btn-secondary btn-sm font-mono"
                          style={{ fontSize: '0.74rem', padding: '4px 9px' }}
                          onClick={() => handleCopyFilename(m.id)}
                          title="Önerilen dosya adını kopyala"
                        >
                          {isCopied ? <Check size={12} /> : <Copy size={12} />}
                          {isCopied ? 'Kopyalandı' : `${m.id}.mp4`}
                        </button>

                        {(() => {
                          const rowOrigin = classifyMovementVideoOrigin({
                            movementId: m.id,
                            overrideUrl: coachVideos[m.id]?.videoUrl,
                            overrideCoachNote: coachVideos[m.id]?.coachNote,
                            defaultMediaUrl: m.media.videoUrl,
                            mediaBaseUrl: normalizedMediaBaseUrl,
                          });
                          if (rowOrigin === 'coach_approved') {
                            return hasAnyVideo ? (
                              <span className="tag tag-work">
                                <CheckCircle2 size={12} /> Hoca Onaylı Video
                              </span>
                            ) : (
                              <span className="tag tag-rest">
                                <Cloud size={12} /> Hoca Onaylı (CDN: {m.id}.mp4)
                              </span>
                            );
                          }
                          if (rowOrigin === 'sample_demo') {
                            return (
                              <span
                                className="tag tag-gold"
                                title={
                                  m.id === 'hang-power-clean'
                                    ? 'Örnek dosya (hang_squat_clean.mp4) — hareket eşleşmesini hoca onayıyla doğrulayın'
                                    : 'Örnek video (demo) — hoca onay sayısına dahil edilmez'
                                }
                              >
                                <Video size={12} />{' '}
                                {m.id === 'hang-power-clean'
                                  ? 'Örnek Video · Hoca Onayı Bekler'
                                  : 'Örnek Video (Demo)'}
                              </span>
                            );
                          }
                          return <span className="tag">Temsili Çizim</span>;
                        })()}

                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onInspectMovement(m)}
                        >
                          <Eye size={13} /> Önizle
                        </button>
                      </div>
                    </div>

                    <div className="studio-url-grid">
                      <input
                        type="text"
                        className="input"
                        style={{ padding: '8px 11px', fontSize: '0.85rem' }}
                        placeholder={`MP4 / YouTube URL veya /videos/${m.id}.mp4`}
                        aria-label={`${m.name} video bağlantısı`}
                        value={draft.videoUrl}
                        onChange={(e) => updateRowDraft(m, { videoUrl: e.target.value })}
                      />
                      <input
                        type="text"
                        className="input"
                        style={{ padding: '8px 11px', fontSize: '0.85rem' }}
                        placeholder="Hoca notu (örn. 45° yan açı, nefes vurgusu)"
                        aria-label={`${m.name} hoca notu`}
                        value={draft.coachNote}
                        onChange={(e) => updateRowDraft(m, { coachNote: e.target.value })}
                      />

                      <div className="row" style={{ gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => handleSaveRowVideo(m)}
                        >
                          {isJustSaved ? <Check size={13} /> : <Save size={13} />}
                          {isJustSaved ? 'Kaydedildi' : 'Kaydet'}
                        </button>

                        {hasOverride && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleRemoveRowVideo(m)}
                            title="Hoca videosunu kaldır"
                          >
                            <Trash2 size={13} /> Kaldır
                          </button>
                        )}
                      </div>
                    </div>

                    {rowError && (
                      <div
                        className="text-xs"
                        style={{
                          color: 'var(--danger)',
                          marginTop: 6,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        <AlertCircle size={13} /> {rowError}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================
          TAB 2: TOPLU CSV / JSON YÜKLE
         =================================================================== */}
      {activeTab === 'import' && (
        <div className="stack">
          {importSuccessBanner && (
            <div
              className="surface"
              style={{
                padding: '14px 18px',
                borderColor: 'var(--work)',
                background: 'var(--work-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div className="row" style={{ color: 'var(--work)', fontWeight: 700 }}>
                <CheckCircle2 size={18} />
                <span>{importSuccessBanner}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setImportSuccessBanner(null)}
                aria-label="Bildirimi kapat"
              >
                <X size={15} />
              </button>
            </div>
          )}

          {/* Şablon İndirme Kutusu */}
          <div className="surface" style={{ padding: 20 }}>
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 14 }}>
              <div style={{ maxWidth: 640 }}>
                <h2 style={{ fontSize: '1.3rem', textTransform: 'uppercase', marginBottom: 6 }}>
                  1. Hazır Şablonu İndir ve Doldur
                </h2>
                <p className="text-sm muted" style={{ margin: 0 }}>
                  Mevcut hareketlere sadece video bağlamak için <code className="font-mono">id</code> ve{' '}
                  <code className="font-mono">video_url</code> sütunlarını doldurmanız yeterlidir. Yeni
                  hareket ID’leri otomatik olarak kütüphaneye özel hareket olarak eklenir.
                </p>
              </div>

              <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleExportPreFilledVideoCsv}
                >
                  <FileSpreadsheet size={16} /> Mevcut Hareketleri CSV Olarak İndir (Video Şablonu)
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    triggerFileDownload(
                      generateCsvTemplate(allMovements),
                      'hybrid-camp-hareket-sablonu.csv',
                      'text/csv;charset=utf-8'
                    )
                  }
                >
                  <FileSpreadsheet size={16} /> Yeni Hareket CSV Şablonu
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    triggerFileDownload(
                      generateJsonTemplate(),
                      'hybrid-camp-hareket-sablonu.json',
                      'application/json;charset=utf-8'
                    )
                  }
                >
                  <FileJson size={16} /> JSON Şablonu İndir
                </button>
              </div>
            </div>
          </div>

          {/* Dosya Yükleme Alanı + Manuel Yapıştırma */}
          <div className="surface" style={{ padding: 20 }}>
            <h2 style={{ fontSize: '1.3rem', textTransform: 'uppercase', marginBottom: 12 }}>
              2. Dosya Yükle veya İçeriği Yapıştır
            </h2>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDropFile}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              style={{
                border: `2px dashed ${isDragging ? 'var(--accent)' : 'var(--border-strong)'}`,
                background: isDragging ? 'var(--accent-soft)' : 'var(--bg-input)',
                borderRadius: 12,
                padding: '28px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.16s ease',
                marginBottom: 16,
              }}
            >
              <Upload size={28} style={{ color: 'var(--accent)', marginBottom: 8 }} />
              <div style={{ fontWeight: 700, marginBottom: 4 }}>
                CSV veya JSON dosyanızı buraya sürükleyin ya da tıklayarak seçin
              </div>
              <div className="text-xs muted">
                Desteklenen formatlar: <span className="font-mono">.csv</span> (UTF-8 / Excel) ve{' '}
                <span className="font-mono">.json</span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json,text/csv,application/json"
                style={{ display: 'none' }}
                onChange={(e) => handleReadFile(e.target.files?.[0])}
              />
            </div>

            <div className="field-group">
              <div className="row-between">
                <label className="field-label" htmlFor="bulk-paste-input">
                  Veya CSV / JSON Metnini Doğrudan Yapıştırın{' '}
                  {importText.trim() ? (
                    <span className="tag" style={{ marginLeft: 6 }}>
                      {importFileName}
                    </span>
                  ) : null}
                </label>
                {importText.trim() && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setImportText('');
                      setImportFileName('yapistirilan-veri.csv');
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                  >
                    <X size={13} /> Temizle
                  </button>
                )}
              </div>
              <textarea
                id="bulk-paste-input"
                className="textarea font-mono"
                rows={6}
                style={{ fontSize: '0.8rem' }}
                placeholder="id,name,video_url,coach_note&#10;thruster,Thruster,https://example.com/thruster.mp4,Yan açı"
                value={importText}
                onChange={(e) => {
                  const val = e.target.value;
                  setImportText(val);
                  setImportSuccessBanner(null);
                  const trimmed = val.trim();
                  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
                    setImportFileName('yapistirilan-veri.json');
                  } else if (!importFileName.endsWith('.csv') && !importFileName.endsWith('.json')) {
                    setImportFileName('yapistirilan-veri.csv');
                  }
                }}
              />
            </div>
          </div>

          {/* Canlı Ayrıştırma Önizlemesi */}
          {parsedImport && (
            <div className="surface" style={{ padding: 20 }}>
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                <div>
                  <h2 style={{ fontSize: '1.3rem', textTransform: 'uppercase' }}>
                    3. Canlı Önizleme ve Onay
                  </h2>
                  <div className="text-xs muted" style={{ marginTop: 3 }}>
                    Dosya otomatik analiz edildi. Aktarmadan önce hareket ve video listesini kontrol
                    edebilirsin.
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={
                    parsedImport.movements.length === 0 &&
                    Object.keys(parsedImport.videoOverrides).length === 0
                  }
                  onClick={handleConfirmBulkImport}
                >
                  <CheckCircle2 size={16} /> Hepsini Uygulamaya Aktar
                </button>
              </div>

              <div className="stats-strip" style={{ marginBottom: 16 }}>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">Yeni / Özel Hareket</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--accent)' }}>
                    {parsedImport.movements.length}
                  </div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">Hoca Videosu Bağlantısı</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--work)' }}>
                    {Object.keys(parsedImport.videoOverrides).length}
                  </div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">Uyarı</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--gold)' }}>
                    {parsedImport.warnings.length}
                  </div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">Hata</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--danger)' }}>
                    {parsedImport.errors.length}
                  </div>
                </div>
              </div>

              {parsedImport.errors.length > 0 && (
                <div
                  className="surface-elevated"
                  style={{
                    padding: 14,
                    marginBottom: 14,
                    borderColor: 'rgba(239, 68, 68, 0.35)',
                    background: 'var(--danger-soft)',
                  }}
                >
                  <div
                    className="row"
                    style={{ color: 'var(--danger)', fontWeight: 700, marginBottom: 6 }}
                  >
                    <AlertCircle size={15} /> Hatalar ({parsedImport.errors.length})
                  </div>
                  <ul className="text-xs" style={{ margin: 0, paddingLeft: 18 }}>
                    {parsedImport.errors.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {parsedImport.warnings.length > 0 && (
                <div
                  className="surface-elevated"
                  style={{
                    padding: 14,
                    marginBottom: 14,
                    borderColor: 'rgba(234, 179, 8, 0.35)',
                    background: 'var(--gold-soft)',
                  }}
                >
                  <div
                    className="row"
                    style={{ color: 'var(--gold)', fontWeight: 700, marginBottom: 6 }}
                  >
                    <AlertTriangle size={15} /> Uyarılar ({parsedImport.warnings.length})
                  </div>
                  <ul className="text-xs" style={{ margin: 0, paddingLeft: 18 }}>
                    {parsedImport.warnings.map((warn, i) => (
                      <li key={i}>{warn}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Yeni Hareketler Önizleme Tablosu */}
              {parsedImport.movements.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div className="field-label" style={{ marginBottom: 8 }}>
                    Eklenecek Hareketler ({parsedImport.movements.length})
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="scaling-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Hareket</th>
                          <th>Modalite</th>
                          <th>Ekipman</th>
                          <th>Animasyon</th>
                          <th>Video</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parsedImport.movements.map((mov) => (
                          <tr key={mov.id}>
                            <td className="font-mono text-xs">{mov.id}</td>
                            <td>
                              <strong>{mov.name}</strong>
                              <div className="text-xs muted">{mov.turkishSubtitle}</div>
                            </td>
                            <td>
                              <span className="tag tag-accent">
                                {MODALITY_META[mov.modality].code}
                              </span>
                            </td>
                            <td className="text-xs">
                              {mov.equipment.map((eq) => EQUIPMENT_LABELS[eq]).join(', ')}
                            </td>
                            <td className="font-mono text-xs muted">{mov.media.animationKey}</td>
                            <td>
                              {parsedImport.videoOverrides[mov.id] ? (
                                <span className="tag tag-work">Var</span>
                              ) : (
                                <span className="tag">Temsili</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Video Eşleştirmeleri Önizleme Tablosu */}
              {Object.keys(parsedImport.videoOverrides).length > 0 && (
                <div>
                  <div className="field-label" style={{ marginBottom: 8 }}>
                    Eşleştirilecek Hoca Videoları ({Object.keys(parsedImport.videoOverrides).length})
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table className="scaling-table">
                      <thead>
                        <tr>
                          <th>Hareket ID</th>
                          <th>Durum</th>
                          <th>Video URL</th>
                          <th>Hoca Notu</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(parsedImport.videoOverrides).map(([movId, ov]) => {
                          const existing = movementMap[movId];
                          return (
                            <tr key={movId}>
                              <td className="font-mono text-xs">{movId}</td>
                              <td>
                                {existing ? (
                                  <span className="tag tag-work">{existing.name}</span>
                                ) : (
                                  <span className="tag tag-accent">Yeni Hareket</span>
                                )}
                              </td>
                              <td className="font-mono text-xs" style={{ wordBreak: 'break-all' }}>
                                {ov.videoUrl}
                              </td>
                              <td className="text-xs muted">{ov.coachNote || '—'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================
          TAB 3: YENİ HAREKET EKLE
         =================================================================== */}
      {activeTab === 'create' && (
        <div className="detail-layout">
          <form className="surface" style={{ padding: 22 }} onSubmit={handleCreateCustomMovement}>
            <div className="stack">
              {editingMovementId && (
                <div className="studio-edit-banner" role="status">
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <Pencil size={15} style={{ color: 'var(--gold)' }} />
                    <span className="text-sm">
                      Düzenleniyor:{' '}
                      <strong>{editingMovement?.name ?? editingMovementId}</strong>{' '}
                      <span className="font-mono text-xs muted">({editingMovementId})</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      resetCreateForm();
                      setCreateFeedback(null);
                    }}
                  >
                    <X size={14} /> İptal
                  </button>
                </div>
              )}

              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.35rem', textTransform: 'uppercase' }}>
                  {editingMovementId ? 'Özel Hareketi Düzenle' : 'Tekli Özel Hareket Oluştur'}
                </h2>
                {(editingMovementId || computedSlug) && (
                  <span className="tag font-mono text-xs">
                    ID: {editingMovementId ?? computedSlug}
                  </span>
                )}
              </div>

              {createFeedback && (
                <div
                  className="surface-elevated"
                  style={{
                    padding: '10px 14px',
                    background:
                      createFeedback.type === 'ok' ? 'var(--work-soft)' : 'var(--danger-soft)',
                    color: createFeedback.type === 'ok' ? 'var(--work)' : 'var(--danger)',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  {createFeedback.type === 'ok' ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <AlertCircle size={16} />
                  )}
                  {createFeedback.text}
                </div>
              )}

              {/* Temel Alanlar */}
              <div className="grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="cm-name">
                    Hareket Adı *
                  </label>
                  <input
                    id="cm-name"
                    type="text"
                    className="input"
                    required
                    placeholder="Örn: Bulgarian Split Squat"
                    value={newName}
                    onChange={(e) => {
                      const next = e.target.value;
                      setNewName(next);
                      syncSmartAnimation(newModality, newEquipment, next);
                    }}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="cm-subtitle">
                    Türkçe Alt Başlık *
                  </label>
                  <input
                    id="cm-subtitle"
                    type="text"
                    className="input"
                    required
                    placeholder="Örn: Tek Bacak Kutu Destekli Çömelme"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="cm-modality">
                    Modalite (W / G / M)
                  </label>
                  <select
                    id="cm-modality"
                    className="select"
                    value={newModality}
                    onChange={(e) => {
                      const next = e.target.value as Modality;
                      setNewModality(next);
                      syncSmartAnimation(next, newEquipment, newName);
                    }}
                  >
                    {MODALITIES.map((mod) => (
                      <option key={mod} value={mod}>
                        {MODALITY_META[mod].code} · {MODALITY_META[mod].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="cm-difficulty">
                    Temel Zorluk Seviyesi
                  </label>
                  <select
                    id="cm-difficulty"
                    className="select"
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value as Level)}
                  >
                    {LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {LEVEL_META[lvl].label} ({LEVEL_META[lvl].badge})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Ekipman Seçimi */}
              <div className="field-group">
                <span className="field-label">Gerekli Ekipmanlar</span>
                <div className="chip-row">
                  {ALL_EQUIPMENT.map((eq) => {
                    const checked = newEquipment.includes(eq);
                    return (
                      <label
                        key={eq}
                        className={`chip ${checked ? 'active' : ''}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEquipment(eq)}
                          style={{ accentColor: 'var(--accent)' }}
                        />
                        {EQUIPMENT_LABELS[eq]}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Animasyon Arketipi + Canlı Mini Önizleme */}
              <div
                className="surface-elevated"
                style={{
                  padding: 14,
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) 110px',
                  gap: 14,
                  alignItems: 'center',
                }}
              >
                <div className="field-group">
                  <label className="field-label" htmlFor="cm-anim">
                    Temsili Animasyon Arketipi (Video Yokken Gösterilir)
                  </label>
                  <select
                    id="cm-anim"
                    className="select"
                    value={newAnimKey}
                    onChange={(e) => {
                      setNewAnimKey(e.target.value);
                      setAnimKeyManuallySet(true);
                    }}
                  >
                    {ANIMATION_ARCHETYPE_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <label
                    className="row text-xs muted"
                    style={{ marginTop: 4, cursor: 'pointer', gap: 6 }}
                  >
                    <input
                      type="checkbox"
                      checked={newTrack1RM}
                      onChange={(e) => setNewTrack1RM(e.target.checked)}
                    />
                    Bu hareket için 1RM (Maksimum Tekrar) takibini aç
                  </label>
                </div>

                <div
                  style={{
                    width: 110,
                    height: 92,
                    borderRadius: 10,
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <MovementAnimation
                    media={previewAnimationMedia}
                    compact
                    movementName={newName || 'Önizleme'}
                  />
                </div>
              </div>

              {/* Kaslar ve Özet */}
              <div className="field-group">
                <label className="field-label" htmlFor="cm-muscles">
                  Hedef Kas Grupları (Virgülle Ayırın)
                </label>
                <input
                  id="cm-muscles"
                  type="text"
                  className="input"
                  placeholder="Örn: Quadriceps, Gluteus (Kalça), Core"
                  value={newMuscles}
                  onChange={(e) => setNewMuscles(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="cm-summary">
                  Hareket Özeti
                </label>
                <textarea
                  id="cm-summary"
                  className="textarea"
                  rows={2}
                  placeholder="Hareketin amacını ve kazandırdığı kapasiteyi 1–2 cümleyle özetle..."
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                />
              </div>

              {/* Adım Adım Yapılış */}
              <div className="field-group">
                <span className="field-label">Yapılış Adımları (3 Faz)</span>
                <div className="stack-sm">
                  <input
                    type="text"
                    className="input"
                    placeholder="1. Kurulum: Başlangıç duruşu ve tutuş..."
                    value={newStep1}
                    onChange={(e) => setNewStep1(e.target.value)}
                  />
                  <input
                    type="text"
                    className="input"
                    placeholder="2. Uygulama: Ana çalışma fazı ve hareket yolu..."
                    value={newStep2}
                    onChange={(e) => setNewStep2(e.target.value)}
                  />
                  <input
                    type="text"
                    className="input"
                    placeholder="3. Bitiş: Kilitlenme ve kontrollü dönüş..."
                    value={newStep3}
                    onChange={(e) => setNewStep3(e.target.value)}
                  />
                </div>
              </div>

              {/* İpuçları & Hata / Düzeltme */}
              <div className="grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="cm-cues">
                    Teknik İpuçları (Her Satıra Bir İpucu)
                  </label>
                  <textarea
                    id="cm-cues"
                    className="textarea"
                    rows={3}
                    placeholder={'Göğsü dik tut\nDizler parmak ucunu takip etsin\nDip noktada nefesini koru'}
                    value={newCues}
                    onChange={(e) => setNewCues(e.target.value)}
                  />
                </div>

                <div className="stack-sm">
                  <div className="field-group">
                    <label className="field-label" htmlFor="cm-fault">
                      Sık Yapılan Hata
                    </label>
                    <input
                      id="cm-fault"
                      type="text"
                      className="input"
                      placeholder="Örn: Ön topuğun yerden kalkması"
                      value={newFault}
                      onChange={(e) => setNewFault(e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="cm-fix">
                      Nasıl Düzeltilir?
                    </label>
                    <input
                      id="cm-fix"
                      type="text"
                      className="input"
                      placeholder="Örn: Adım mesafesini yarım ayak ileri al"
                      value={newFaultFix}
                      onChange={(e) => setNewFaultFix(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Video URL + Hoca Notu */}
              <div className="grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="cm-video">
                    Hoca Videosu URL (Opsiyonel MP4 / YouTube)
                  </label>
                  <input
                    id="cm-video"
                    type="text"
                    className="input"
                    placeholder="https://youtube.com/watch?v=... veya /videos/hareket.mp4"
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="cm-note">
                    Hoca Notu (Opsiyonel)
                  </label>
                  <input
                    id="cm-note"
                    type="text"
                    className="input"
                    placeholder="Örn: 45° yan açıdan çekilmiş demo"
                    value={newCoachNote}
                    onChange={(e) => setNewCoachNote(e.target.value)}
                  />
                </div>
              </div>

              <hr className="divider" />

              {/* 4 Seviye Hızlı Reçeteleri */}
              <div>
                <h3 style={{ fontSize: '1.15rem', textTransform: 'uppercase', marginBottom: 10 }}>
                  4 Seviye Hızlı Reçete Rehberi
                </h3>
                <div className="stack-sm">
                  {LEVELS.map((lvl) => {
                    const f = levelForms[lvl];
                    return (
                      <div key={lvl} className="surface-elevated" style={{ padding: 12 }}>
                        <div
                          className="row-between"
                          style={{ marginBottom: 8, flexWrap: 'wrap', gap: 6 }}
                        >
                          <strong className="text-sm">{LEVEL_META[lvl].label}</strong>
                          <span className="tag font-mono">{LEVEL_META[lvl].badge}</span>
                        </div>
                        <div className="studio-weights-grid">
                          <div className="field-group">
                            <label className="field-label">Varyasyon</label>
                            <input
                              type="text"
                              className="input"
                              style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                              placeholder={`${LEVEL_META[lvl].label} varyasyonu`}
                              value={f.variationName}
                              onChange={(e) =>
                                updateLevelForm(lvl, { variationName: e.target.value })
                              }
                            />
                          </div>
                          <div className="field-group">
                            <label className="field-label">Erkek (kg)</label>
                            <input
                              type="number"
                              min={0}
                              step={2.5}
                              className="input font-mono"
                              style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                              placeholder="VA"
                              value={f.maleKg}
                              onChange={(e) => updateLevelForm(lvl, { maleKg: e.target.value })}
                            />
                          </div>
                          <div className="field-group">
                            <label className="field-label">Kadın (kg)</label>
                            <input
                              type="number"
                              min={0}
                              step={2.5}
                              className="input font-mono"
                              style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                              placeholder="VA"
                              value={f.femaleKg}
                              onChange={(e) => updateLevelForm(lvl, { femaleKg: e.target.value })}
                            />
                          </div>
                          <div className="field-group">
                            <label className="field-label">Tekrar</label>
                            <input
                              type="text"
                              className="input font-mono"
                              style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                              value={f.repRange}
                              onChange={(e) => updateLevelForm(lvl, { repRange: e.target.value })}
                            />
                          </div>
                          <div className="field-group">
                            <label className="field-label">Dinl. (sn)</label>
                            <input
                              type="number"
                              min={0}
                              step={5}
                              className="input font-mono"
                              style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                              value={f.restSec}
                              onChange={(e) => updateLevelForm(lvl, { restSec: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="row-between" style={{ flexWrap: 'wrap', paddingTop: 4 }}>
                <span className="text-xs muted">
                  {editingMovementId
                    ? 'Kaydettiğinde mevcut özel hareket aynı ID ile güncellenir.'
                    : 'Eklenen hareket anında Hareket Kütüphanesi ve WOD Oluşturucu’da kullanılabilir.'}
                </span>
                <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                  {editingMovementId && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        resetCreateForm();
                        setCreateFeedback(null);
                      }}
                    >
                      <X size={15} /> İptal
                    </button>
                  )}
                  <button type="submit" className="btn btn-primary">
                    {editingMovementId ? (
                      <>
                        <Save size={16} /> Değişiklikleri Kaydet
                      </>
                    ) : (
                      <>
                        <PlusCircle size={16} /> Hareketi Kütüphaneye Ekle
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Sağ Sütun: Eklenen Özel Hareketler */}
          <aside className="stack">
            <div className="surface" style={{ padding: 18 }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: 12 }}>
                Özel Hareketlerim ({customMovements.length})
              </h2>

              {customMovements.length === 0 ? (
                <p className="text-sm muted" style={{ margin: 0 }}>
                  Henüz özel hareket eklemedin. Soldaki formdan veya "Toplu CSV / JSON Yükle"
                  sekmesinden salonuna özel hareketler ekleyebilirsin.
                </p>
              ) : (
                <div className="stack-sm">
                  {customMovements.map((cm) => {
                    const hasVideo = Boolean(
                      coachVideos[cm.id]?.videoUrl?.trim() || cm.media.videoUrl?.trim()
                    );
                    const isBeingEdited = editingMovementId === cm.id;
                    return (
                      <div
                        key={cm.id}
                        className="surface-elevated"
                        style={{
                          padding: 14,
                          borderColor: isBeingEdited ? 'var(--gold)' : undefined,
                        }}
                      >
                        <div className="row-between" style={{ marginBottom: 6, gap: 6 }}>
                          <span className="tag tag-accent">
                            {MODALITY_META[cm.modality].code} · {MODALITY_META[cm.modality].label}
                          </span>
                          {hasVideo ? (
                            <span className="tag tag-work">Video</span>
                          ) : (
                            <span className="tag">Animasyon</span>
                          )}
                        </div>
                        <div
                          className="font-display"
                          style={{ fontWeight: 800, fontSize: '1.15rem', textTransform: 'uppercase' }}
                        >
                          {cm.name}
                        </div>
                        <div className="text-xs muted" style={{ marginBottom: 4 }}>
                          {cm.turkishSubtitle}
                        </div>
                        <div className="font-mono text-xs muted" style={{ marginBottom: 10 }}>
                          ID: {cm.id}
                        </div>
                        <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => onInspectMovement(cm)}
                          >
                            <Eye size={13} /> Önizle
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleStartEditMovement(cm)}
                          >
                            <Pencil size={13} /> Düzenle
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              if (isBeingEdited) {
                                resetCreateForm();
                              }
                              onDeleteCustomMovement(cm.id);
                            }}
                          >
                            <Trash2 size={13} /> Sil
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};
