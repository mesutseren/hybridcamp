import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ArrowRightLeft,
  Video,
  Trash2,
  ShieldCheck,
  SlidersHorizontal,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { MOVEMENTS, MOVEMENT_MAP } from '../data/movements';
import {
  buildYouTubeSearchUrl,
  classifyMovementVideoOrigin,
  isSafeVideoUrl,
} from '../config/media';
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
  SensitivityTag,
  UserPreferences,
} from '../types/training';
import { formatRestReadable, formatWeightValue } from '../utils/units';
import { MovementAnimation } from './MovementAnimation';

const LEVELS: Level[] = ['beginner', 'intermediate', 'experienced', 'expert'];

const CARDIO_ONLY_MOVEMENT_IDS = new Set([
  'rowing',
  'running',
  'assault-bike',
  'air-bike',
  'double-under',
]);

function getUnweightedLabel(movementId: string): string {
  return CARDIO_ONLY_MOVEMENT_IDS.has(movementId) ? 'Kardiyo / Süre' : 'Vücut Ağırlığı';
}

const SENSITIVITY_OPTIONS: { id: SensitivityTag; label: string }[] = [
  { id: 'knee_friendly', label: 'Diz Dostu' },
  { id: 'shoulder_friendly', label: 'Omuz Dostu' },
  { id: 'back_friendly', label: 'Bel Dostu' },
];

interface MovementDetailModalProps {
  movement: Movement;
  movementMap?: Record<string, Movement>;
  preferences: UserPreferences;
  coachVideos: Record<string, CoachVideoOverride>;
  onSaveCoachVideo: (movementId: string, override: CoachVideoOverride | null) => void;
  onSelectMovement: (movement: Movement) => void;
  onClose: () => void;
}

export const MovementDetailModal: React.FC<MovementDetailModalProps> = ({
  movement,
  movementMap,
  preferences,
  coachVideos,
  onSaveCoachVideo,
  onSelectMovement,
  onClose,
}) => {
  const existingOverride = coachVideos[movement.id];
  const [prevMovementId, setPrevMovementId] = useState(movement.id);
  const [showVideoForm, setShowVideoForm] = useState(false);
  const [videoInput, setVideoInput] = useState(existingOverride?.videoUrl ?? '');
  const [coachNoteInput, setCoachNoteInput] = useState(existingOverride?.coachNote ?? '');
  const [videoUrlError, setVideoUrlError] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Alternatif harekete geçildiğinde form ve taslak değerlerini render sırasında sıfırla
  if (prevMovementId !== movement.id) {
    setPrevMovementId(movement.id);
    setVideoInput(existingOverride?.videoUrl ?? '');
    setCoachNoteInput(existingOverride?.coachNote ?? '');
    setShowVideoForm(false);
    setVideoUrlError(null);
  }

  // Modal erişilebilirliği: Escape ile kapatma, gövde scroll kilidi ve ilk odak
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = videoInput.trim();
    if (!cleaned) {
      onSaveCoachVideo(movement.id, null);
      setVideoUrlError(null);
      setShowVideoForm(false);
      return;
    }

    if (!isSafeVideoUrl(cleaned)) {
      setVideoUrlError('Geçerli bir https://, http:// veya /videos/... video bağlantısı girin.');
      return;
    }

    onSaveCoachVideo(movement.id, {
      videoUrl: cleaned,
      coachNote: coachNoteInput.trim() || undefined,
      updatedAt: new Date().toISOString(),
    });
    setVideoUrlError(null);
    setShowVideoForm(false);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movement-modal-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="tag tag-accent">
                {MODALITY_META[movement.modality].code} · {MODALITY_META[movement.modality].label}
              </span>
              {movement.equipment.map((eq) => (
                <span key={eq} className="tag">
                  {EQUIPMENT_LABELS[eq]}
                </span>
              ))}
            </div>
            <h2
              id="movement-modal-title"
              style={{ fontSize: '2rem', fontWeight: 800, textTransform: 'uppercase' }}
            >
              {movement.name}
            </h2>
            <div className="muted">{movement.turkishSubtitle}</div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Kapat"
          >
            <X size={18} />
          </button>
        </div>

        <div className="movement-detail-grid">
          {/* Sol Sütun: Animasyon / Hoca Videosu + Kaslar + Video Ekleme */}
          <div className="stack">
            <MovementAnimation
              media={movement.media}
              movementId={movement.id}
              mediaBaseUrl={preferences.mediaBaseUrl}
              coachOverride={existingOverride}
              movementName={movement.name}
              autoPlay
            />

            <div className="surface-elevated" style={{ padding: 14 }}>
              <div className="row-between" style={{ marginBottom: 8, flexWrap: 'wrap' }}>
                <span className="field-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Video size={14} /> Hoca Videosu Slotu
                </span>
                <div className="row" style={{ gap: 6 }}>
                  <a
                    href={buildYouTubeSearchUrl(movement.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ textDecoration: 'none' }}
                  >
                    <ExternalLink size={12} /> YouTube’da Ara
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setVideoInput(existingOverride?.videoUrl ?? '');
                      setCoachNoteInput(existingOverride?.coachNote ?? '');
                      setVideoUrlError(null);
                      setShowVideoForm((v) => !v);
                    }}
                  >
                    {existingOverride ? 'Düzenle' : 'Video Ekle'}
                  </button>
                </div>
              </div>

              {!showVideoForm ? (
                <p className="text-xs muted" style={{ margin: 0 }}>
                  {existingOverride
                    ? `Kayıtlı video aktif.${existingOverride.coachNote ? ` Not: ${existingOverride.coachNote}` : ''}`
                    : 'Şu an temsili animasyon gösteriliyor. Hocadan MP4 veya YouTube linki aldığında buraya ekleyerek doğrudan video oynatabilirsin.'}
                </p>
              ) : (
                <form className="stack-sm" onSubmit={handleSaveVideo} style={{ marginTop: 10 }}>
                  <input
                    type="text"
                    className="input"
                    placeholder="https://youtube.com/watch?v=... veya /videos/hareket.mp4"
                    aria-label="Hoca videosu bağlantısı"
                    value={videoInput}
                    onChange={(e) => {
                      setVideoInput(e.target.value);
                      if (videoUrlError) setVideoUrlError(null);
                    }}
                  />
                  <input
                    type="text"
                    className="input"
                    placeholder="Opsiyonel hoca notu (örn. 45° yan açı)"
                    aria-label="Hoca notu"
                    value={coachNoteInput}
                    onChange={(e) => setCoachNoteInput(e.target.value)}
                  />
                  {videoUrlError && (
                    <div
                      className="text-xs"
                      role="alert"
                      style={{
                        color: 'var(--danger)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <AlertCircle size={13} /> {videoUrlError}
                    </div>
                  )}
                  <div className="row" style={{ gap: 8 }}>
                    <button type="submit" className="btn btn-primary btn-sm">
                      Kaydet
                    </button>
                    {existingOverride && (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          onSaveCoachVideo(movement.id, null);
                          setVideoInput('');
                          setCoachNoteInput('');
                          setVideoUrlError(null);
                          setShowVideoForm(false);
                        }}
                      >
                        <Trash2 size={13} /> Kaldır
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>

            <div className="surface-elevated" style={{ padding: 14 }}>
              <div className="field-label" style={{ marginBottom: 8 }}>
                Hedef Kas Grupları
              </div>
              <div className="chip-row" style={{ marginBottom: 8 }}>
                {movement.primaryMuscles.map((m) => (
                  <span key={m} className="tag tag-accent">
                    {m}
                  </span>
                ))}
              </div>
              {movement.secondaryMuscles.length > 0 && (
                <div className="chip-row">
                  {movement.secondaryMuscles.map((m) => (
                    <span key={m} className="tag">
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sağ Sütun: Adım Adım Yapılış, İpuçları, Hatalar, 4 Seviye Tablosu, Alternatifler */}
          <div className="stack">
            <p style={{ margin: 0 }}>{movement.summary}</p>

            {/* Adım Adım Yapılış */}
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 10, textTransform: 'uppercase' }}>
                Adım Adım Yapılış
              </h3>
              <div className="stack-sm">
                {movement.steps.map((step) => (
                  <div
                    key={step.phase}
                    className="surface-elevated"
                    style={{ padding: '10px 13px' }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 3 }}>
                      {step.phase}
                    </div>
                    <div className="text-sm muted">{step.instruction}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Koç İpuçları ve Sık Hatalar */}
            <div className="grid-2">
              <div className="surface-elevated" style={{ padding: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    color: 'var(--work)',
                    marginBottom: 8,
                  }}
                >
                  <CheckCircle2 size={15} /> Koç İpuçları
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {movement.cues.map((cue) => (
                    <li key={cue} style={{ marginBottom: 4 }}>
                      {cue}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-elevated" style={{ padding: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    color: 'var(--gold)',
                    marginBottom: 8,
                  }}
                >
                  <AlertTriangle size={15} /> Sık Hatalar & Düzeltme
                </div>
                <div className="stack-sm">
                  {movement.commonFaults.map((item) => (
                    <div key={item.fault} className="text-xs">
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        • {item.fault}
                      </div>
                      <div className="muted">→ {item.fix}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Seviyeli Ölçekleme Tablosu */}
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 10, textTransform: 'uppercase' }}>
                4 Seviye Ölçekleme · Set · Ağırlık · Dinlenme
              </h3>
              <div className="surface-elevated" style={{ overflowX: 'auto' }}>
                <table className="scaling-table">
                  <thead>
                    <tr>
                      <th>Seviye</th>
                      <th>Varyasyon</th>
                      <th>Set / Tekrar</th>
                      <th>Önerilen Ağırlık</th>
                      <th>Dinlenme</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LEVELS.map((lvl) => {
                      const guide = movement.levelGuide[lvl];
                      const isCurrent = preferences.level === lvl;
                      const weightVal = guide.suggestedWeightKg
                        ? formatWeightValue(
                            preferences.gender === 'male'
                              ? guide.suggestedWeightKg.male
                              : guide.suggestedWeightKg.female,
                            preferences.unit
                          )
                        : getUnweightedLabel(movement.id);
                      return (
                        <tr key={lvl} className={isCurrent ? 'current-level' : ''}>
                          <td>
                            <div style={{ fontWeight: 700 }}>{LEVEL_META[lvl].label}</div>
                            {isCurrent && (
                              <span className="text-xs" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                                Seçili Seviye
                              </span>
                            )}
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>{guide.variationName}</div>
                            <div className="text-xs muted">{guide.notes}</div>
                          </td>
                          <td className="font-mono text-xs">
                            <div>{guide.recommendedSets}</div>
                            <div>{guide.repRange}</div>
                          </td>
                          <td className="font-mono text-xs" style={{ color: 'var(--gold)' }}>
                            {weightVal}
                          </td>
                          <td className="font-mono text-xs" style={{ color: 'var(--rest)' }}>
                            {formatRestReadable(guide.recommendedRestSec)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Alternatif Hareketler */}
            {movement.substitutions.length > 0 && (
              <div>
                <h3
                  style={{
                    fontSize: '1.05rem',
                    marginBottom: 8,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <ArrowRightLeft size={15} /> Ekipman / Hassasiyet Alternatifleri
                </h3>
                <div className="stack-sm">
                  {movement.substitutions.map((sub, idx) => {
                    const alt = sub.alternativeMovementId
                      ? (movementMap ?? MOVEMENT_MAP)[sub.alternativeMovementId]
                      : undefined;
                    return (
                      <div
                        key={`${sub.reason}-${sub.alternativeMovementId ?? idx}`}
                        className="surface-elevated row-between"
                        style={{ padding: '10px 13px', flexWrap: 'wrap', gap: 8 }}
                      >
                        <div>
                          <div className="text-xs" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                            {sub.reason}
                          </div>
                          <div className="text-sm">{sub.note}</div>
                        </div>
                        {alt && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => onSelectMovement(alt)}
                          >
                            {alt.name} İncele
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface MovementsViewProps {
  allMovements?: Movement[];
  movementMap?: Record<string, Movement>;
  preferences: UserPreferences;
  coachVideos: Record<string, CoachVideoOverride>;
  onSaveCoachVideo: (movementId: string, override: CoachVideoOverride | null) => void;
  selectedMovement: Movement | null;
  onSelectMovement: (movement: Movement | null) => void;
}

export const MovementsView: React.FC<MovementsViewProps> = ({
  allMovements = MOVEMENTS,
  movementMap = MOVEMENT_MAP,
  preferences,
  coachVideos,
  onSaveCoachVideo,
  selectedMovement,
  onSelectMovement,
}) => {
  const [query, setQuery] = useState('');
  const [modalityFilter, setModalityFilter] = useState<Modality | 'all'>('all');
  const [equipmentFilter, setEquipmentFilter] = useState<EquipmentId | 'all'>('all');
  const [sensitivityFilter, setSensitivityFilter] = useState<SensitivityTag | 'all'>('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilterCount =
    (modalityFilter !== 'all' ? 1 : 0) +
    (equipmentFilter !== 'all' ? 1 : 0) +
    (sensitivityFilter !== 'all' ? 1 : 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return allMovements.filter((m) => {
      if (modalityFilter !== 'all' && m.modality !== modalityFilter) return false;
      if (equipmentFilter !== 'all' && !m.equipment.includes(equipmentFilter)) return false;
      if (sensitivityFilter !== 'all' && !m.sensitivitySafe.includes(sensitivityFilter)) return false;
      if (!q) return true;
      return (
        m.name.toLocaleLowerCase('tr-TR').includes(q) ||
        m.turkishSubtitle.toLocaleLowerCase('tr-TR').includes(q) ||
        m.primaryMuscles.some((mus) => mus.toLocaleLowerCase('tr-TR').includes(q)) ||
        m.summary.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [allMovements, query, modalityFilter, equipmentFilter, sensitivityFilter]);

  return (
    <section>
      <div className="page-header" style={{ marginBottom: 14 }}>
        <div>
          <h1 className="page-title">Hareket Kütüphanesi</h1>
          <p className="page-subtitle">
            4 seviyeli ölçekleme, yapılış adımları ve video / temsili çizim rehberi.
          </p>
        </div>
        <div className="tag">
          {filtered.length} / {allMovements.length} hareket · {LEVEL_META[preferences.level].label}
        </div>
      </div>

      {/* Arama ve Açılır Filtre Paneli (390px mobilde ilk hareket kartı ilk ekranda görünür) */}
      <div className="filter-bar" style={{ marginBottom: filtersOpen || activeFilterCount > 0 ? 10 : 16 }}>
        <div className="search-wrap" style={{ flex: 1 }}>
          <Search size={16} />
          <input
            id="movement-search"
            type="text"
            className="input"
            placeholder="Hareket, Türkçe ad veya kas grubu ara (örn. Squat, Barfiks)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <button
          type="button"
          className={`btn btn-sm ${filtersOpen || activeFilterCount > 0 ? 'btn-primary' : 'btn-secondary'}`}
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((v) => !v)}
        >
          <SlidersHorizontal size={15} />
          Filtreler{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setModalityFilter('all');
              setEquipmentFilter('all');
              setSensitivityFilter('all');
            }}
          >
            Temizle
          </button>
        )}
      </div>

      {activeFilterCount > 0 && !filtersOpen && (
        <div className="chip-row" style={{ marginBottom: 14 }}>
          {modalityFilter !== 'all' && (
            <span className="tag tag-accent">
              {MODALITY_META[modalityFilter].code} · {MODALITY_META[modalityFilter].label}
            </span>
          )}
          {equipmentFilter !== 'all' && (
            <span className="tag">Ekipman: {EQUIPMENT_LABELS[equipmentFilter]}</span>
          )}
          {sensitivityFilter !== 'all' && (
            <span className="tag tag-work">
              {SENSITIVITY_OPTIONS.find((s) => s.id === sensitivityFilter)?.label}
            </span>
          )}
        </div>
      )}

      {filtersOpen && (
        <div className="surface stack" style={{ padding: 14, marginBottom: 16, gap: 12 }}>
          <div className="row" style={{ flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <select
              className="select"
              style={{ width: 'auto', minWidth: 185 }}
              value={equipmentFilter}
              onChange={(e) => setEquipmentFilter(e.target.value as EquipmentId | 'all')}
              aria-label="Ekipman filtresi"
            >
              <option value="all">Tüm Ekipmanlar</option>
              {(Object.keys(EQUIPMENT_LABELS) as EquipmentId[]).map((eq) => (
                <option key={eq} value={eq}>
                  {EQUIPMENT_LABELS[eq]}
                </option>
              ))}
            </select>

            <div className="chip-row">
              <button
                type="button"
                className={`chip ${modalityFilter === 'all' ? 'active' : ''}`}
                onClick={() => setModalityFilter('all')}
              >
                Tüm Kategoriler
              </button>
              {(Object.keys(MODALITY_META) as Modality[]).map((mod) => (
                <button
                  key={mod}
                  type="button"
                  className={`chip ${modalityFilter === mod ? 'active' : ''}`}
                  onClick={() => setModalityFilter(mod)}
                >
                  {MODALITY_META[mod].code} · {MODALITY_META[mod].label}
                </button>
              ))}
            </div>
          </div>

          <div className="chip-row">
            <span className="text-xs muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <ShieldCheck size={14} /> Hassasiyet:
            </span>
            {SENSITIVITY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`chip ${sensitivityFilter === opt.id ? 'active' : ''}`}
                onClick={() =>
                  setSensitivityFilter((prev) => (prev === opt.id ? 'all' : opt.id))
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="surface empty-state">
          <p>Seçilen filtrelere uygun hareket bulunamadı.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setQuery('');
              setModalityFilter('all');
              setEquipmentFilter('all');
              setSensitivityFilter('all');
            }}
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="movement-grid">
          {filtered.map((movement) => {
            const guide = movement.levelGuide[preferences.level];
            const videoOrigin = classifyMovementVideoOrigin({
              movementId: movement.id,
              overrideUrl: coachVideos[movement.id]?.videoUrl,
              overrideCoachNote: coachVideos[movement.id]?.coachNote,
              defaultMediaUrl: movement.media.videoUrl,
              mediaBaseUrl: preferences.mediaBaseUrl,
            });
            const suggestedWeight = guide.suggestedWeightKg
              ? formatWeightValue(
                  preferences.gender === 'male'
                    ? guide.suggestedWeightKg.male
                    : guide.suggestedWeightKg.female,
                  preferences.unit
                )
              : getUnweightedLabel(movement.id);

            return (
              <article
                key={movement.id}
                className="surface movement-card"
                role="button"
                tabIndex={0}
                aria-label={`${movement.name} — ${movement.turkishSubtitle} detayını aç`}
                onClick={() => onSelectMovement(movement)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectMovement(movement);
                  }
                }}
              >
                <div className="movement-card-stage">
                  <div style={{ position: 'absolute', top: 10, left: 10 }}>
                    <span className="tag tag-accent">{MODALITY_META[movement.modality].code}</span>
                  </div>
                  <div style={{ position: 'absolute', top: 10, right: 10 }}>
                    {videoOrigin === 'coach_approved' ? (
                      <span className="tag tag-work">
                        <Video size={11} /> Hoca Onaylı
                      </span>
                    ) : videoOrigin === 'sample_demo' ? (
                      <span className="tag tag-gold">
                        <Video size={11} /> Örnek Video
                      </span>
                    ) : (
                      <span className="tag">Temsili Çizim</span>
                    )}
                  </div>
                  <div style={{ width: 150, height: 145 }}>
                    <MovementAnimation
                      media={movement.media}
                      compact
                      autoPlay={false}
                      movementName={movement.name}
                    />
                  </div>
                </div>

                <div className="movement-card-body">
                  <div>
                    <h2 className="movement-card-name">{movement.name}</h2>
                    <div className="movement-card-sub">{movement.turkishSubtitle}</div>
                  </div>

                  <div className="text-xs muted" style={{ lineHeight: 1.45 }}>
                    <strong>{LEVEL_META[preferences.level].label}:</strong> {guide.variationName}
                  </div>

                  <div className="exercise-specs" style={{ marginTop: 'auto', paddingTop: 6 }}>
                    <span className="spec-pill">{guide.repRange}</span>
                    <span className="spec-pill weight">{suggestedWeight}</span>
                    <span className="spec-pill rest">
                      <Clock size={11} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                      {formatRestReadable(guide.recommendedRestSec)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedMovement && (
        <MovementDetailModal
          key={selectedMovement.id}
          movement={selectedMovement}
          movementMap={movementMap}
          preferences={preferences}
          coachVideos={coachVideos}
          onSaveCoachVideo={onSaveCoachVideo}
          onSelectMovement={(m) => onSelectMovement(m)}
          onClose={() => onSelectMovement(null)}
        />
      )}
    </section>
  );
};
