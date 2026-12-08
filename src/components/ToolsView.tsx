import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Disc3,
  BookText,
  Search,
  Save,
  Gauge,
  ArrowRight,
  Trophy,
} from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { MOVEMENTS } from '../data/movements';
import type {
  GlossaryTerm,
  Movement,
  PersonalRecord,
  UserPreferences,
} from '../types/training';
import {
  MAX_PLATE_TARGET_KG,
  calculateOlympicPlates,
  estimateOneRepMax,
  formatSeconds,
  formatWeightValue,
  getPercentageTable,
  kgToLb,
  lbToKg,
} from '../utils/units';

interface ToolsViewProps {
  allMovements?: Movement[];
  preferences: UserPreferences;
  personalRecords?: Record<string, PersonalRecord>;
  onSavePersonalRecord: (movementId: string, oneRepMaxKg: number, note?: string) => void;
}

type ToolSubTab = '1rm' | 'plates' | 'pace' | 'glossary';

const GLOSSARY_CATEGORY_LABELS: Record<GlossaryTerm['category'], string> = {
  format: 'Format',
  scoring: 'Skorlama',
  technique: 'Teknik',
  equipment: 'Salon & Ekipman',
};

function clampInt(raw: string, min: number, max: number, fallback: number): number {
  const parsed = Number(raw);
  if (!raw.trim() || !Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.round(parsed)));
}

function formatLongDuration(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return formatSeconds(safe);
}

export const ToolsView: React.FC<ToolsViewProps> = ({
  allMovements = MOVEMENTS,
  preferences,
  personalRecords = {},
  onSavePersonalRecord,
}) => {
  const [subTab, setSubTab] = useState<ToolSubTab>('1rm');

  // 1RM hesaplayıcı state
  const [liftWeight, setLiftWeight] = useState(80);
  const [liftReps, setLiftReps] = useState(5);
  const [targetPrMovement, setTargetPrMovement] = useState('back-squat');
  const [prSavedNotice, setPrSavedNotice] = useState(false);

  // Plaka hesaplayıcı state
  const [barWeightKg, setBarWeightKg] = useState<20 | 15>(preferences.gender === 'female' ? 15 : 20);
  const [targetBarTotalKg, setTargetBarTotalKg] = useState(85);

  // Pace & Ergometre state (klavye düzenlemesini engellememek için string tutulur, hesap ve blur'da sıkıştırılır)
  const [runPaceMinInput, setRunPaceMinInput] = useState('4');
  const [runPaceSecInput, setRunPaceSecInput] = useState('45');
  const [rowSplitMinInput, setRowSplitMinInput] = useState('1');
  const [rowSplitSecInput, setRowSplitSecInput] = useState('55');
  const [bikeRpmInput, setBikeRpmInput] = useState('62');

  // Sözlük state
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCat, setGlossaryCat] = useState<GlossaryTerm['category'] | 'all'>('all');

  const estimated1RM = useMemo(
    () => estimateOneRepMax(liftWeight, liftReps),
    [liftWeight, liftReps]
  );
  const percentRows = useMemo(() => getPercentageTable(estimated1RM), [estimated1RM]);

  const plateResult = useMemo(
    () => calculateOlympicPlates(targetBarTotalKg, barWeightKg),
    [targetBarTotalKg, barWeightKg]
  );

  const trackableMovements = useMemo(
    () => allMovements.filter((m) => m.trackOneRepMax),
    [allMovements]
  );

  const savedPrItems = useMemo(() => {
    return trackableMovements
      .map((m) => ({ movement: m, pr: personalRecords[m.id] }))
      .filter((item): item is { movement: Movement; pr: PersonalRecord } => Boolean(item.pr));
  }, [trackableMovements, personalRecords]);

  const paceStats = useMemo(() => {
    const safeRunMin = clampInt(runPaceMinInput, 2, 12, 4);
    const safeRunSec = clampInt(runPaceSecInput, 0, 59, 0);
    const safeRowMin = clampInt(rowSplitMinInput, 1, 4, 1);
    const safeRowSec = clampInt(rowSplitSecInput, 0, 59, 0);
    const safeRpm = clampInt(bikeRpmInput, 30, 110, 62);

    const runSecPerKm = Math.max(120, safeRunMin * 60 + safeRunSec);
    const rowSecPer500 = Math.max(60, safeRowMin * 60 + safeRowSec);
    const pacePerMeter = rowSecPer500 / 500;
    const rowWatts = Math.round(2.8 / Math.pow(pacePerMeter, 3));
    const rowCalPerHour = Math.round(rowWatts * 4 * 0.8604 + 300);

    const bikeWatts = Math.round(0.0145 * Math.pow(safeRpm, 2.5));
    const bikeCalPerMin = (bikeWatts * 4 * 0.8604 + 300) / 60;

    return {
      run: {
        d400: formatLongDuration(runSecPerKm * 0.4),
        d800: formatLongDuration(runSecPerKm * 0.8),
        d1000: formatLongDuration(runSecPerKm),
        d5000: formatLongDuration(runSecPerKm * 5),
      },
      row: {
        d1000: formatLongDuration(rowSecPer500 * 2),
        d2000: formatLongDuration(rowSecPer500 * 4),
        d5000: formatLongDuration(rowSecPer500 * 10),
        watts: rowWatts,
        calPerHour: rowCalPerHour,
      },
      bike: {
        watts: bikeWatts,
        calPerMin: bikeCalPerMin.toFixed(1),
        cal10: formatLongDuration((10 / bikeCalPerMin) * 60),
        cal20: formatLongDuration((20 / bikeCalPerMin) * 60),
        cal50: formatLongDuration((50 / bikeCalPerMin) * 60),
      },
    };
  }, [runPaceMinInput, runPaceSecInput, rowSplitMinInput, rowSplitSecInput, bikeRpmInput]);

  const handleOpenWeightInPlates = (displayWeight: number) => {
    const kgWeight = preferences.unit === 'lb' ? lbToKg(displayWeight) : displayWeight;
    const clampedKg = Math.min(MAX_PLATE_TARGET_KG, Math.max(0, Math.round(kgWeight * 2) / 2));
    setTargetBarTotalKg(clampedKg);
    setSubTab('plates');
  };

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLocaleLowerCase('tr-TR');
    return GLOSSARY_TERMS.filter((t) => {
      if (glossaryCat !== 'all' && t.category !== glossaryCat) return false;
      if (!q) return true;
      return (
        t.term.toLocaleLowerCase('tr-TR').includes(q) ||
        t.turkishTitle.toLocaleLowerCase('tr-TR').includes(q) ||
        t.shortDefinition.toLocaleLowerCase('tr-TR').includes(q) ||
        t.detailedExplanation.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [glossaryQuery, glossaryCat]);

  const handleSaveAsPr = () => {
    if (estimated1RM <= 0) return;
    const kgVal = preferences.unit === 'lb' ? lbToKg(estimated1RM) : estimated1RM;
    onSavePersonalRecord(
      targetPrMovement,
      kgVal,
      `${liftWeight} ${preferences.unit} × ${liftReps} tekrar hesabı`
    );
    setPrSavedNotice(true);
    setTimeout(() => setPrSavedNotice(false), 2600);
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Antrenman Araçları & Sözlük</h1>
          <p className="page-subtitle">
            1RM yüzde tablosu, renkli olimpik bar plaka hesaplayıcısı ve fonksiyonel antrenman
            terimler sözlüğü — spor salonunda saniyeler içinde elinin altında.
          </p>
        </div>
      </div>

      <div className="chip-row" style={{ marginBottom: 22 }}>
        <button
          id="tool-tab-1rm"
          type="button"
          className={`chip ${subTab === '1rm' ? 'active' : ''}`}
          onClick={() => setSubTab('1rm')}
        >
          <Calculator size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          1RM & Yüzde Hesaplayıcı
        </button>
        <button
          id="tool-tab-plates"
          type="button"
          className={`chip ${subTab === 'plates' ? 'active' : ''}`}
          onClick={() => setSubTab('plates')}
        >
          <Disc3 size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Bar Plaka Hesaplayıcı
        </button>
        <button
          id="tool-tab-pace"
          type="button"
          className={`chip ${subTab === 'pace' ? 'active' : ''}`}
          onClick={() => setSubTab('pace')}
        >
          <Gauge size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Pace & Ergometre
        </button>
        <button
          id="tool-tab-glossary"
          type="button"
          className={`chip ${subTab === 'glossary' ? 'active' : ''}`}
          onClick={() => setSubTab('glossary')}
        >
          <BookText size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Box Terimler Sözlüğü ({GLOSSARY_TERMS.length})
        </button>
      </div>

      {/* 1) 1RM HESAPLAYICI */}
      {subTab === '1rm' && (
        <div className="grid-2">
          <div className="surface" style={{ padding: 22 }}>
            <h2 style={{ fontSize: '1.35rem', textTransform: 'uppercase', marginBottom: 14 }}>
              1 Tekrar Maksimum (1RM) Tahmini
            </h2>

            <div className="stack">
              {savedPrItems.length > 0 && (
                <div className="field-group">
                  <label className="field-label" htmlFor="load-saved-pr">
                    <Trophy size={12} style={{ verticalAlign: 'middle', marginRight: 5, color: 'var(--gold)' }} />
                    Kayıtlı PR’dan Hızlı Yükle
                  </label>
                  <select
                    id="load-saved-pr"
                    className="select"
                    value=""
                    onChange={(e) => {
                      const movId = e.target.value;
                      if (!movId) return;
                      const pr = personalRecords[movId];
                      if (!pr) return;
                      setTargetPrMovement(movId);
                      setLiftReps(1);
                      setLiftWeight(
                        preferences.unit === 'lb' ? kgToLb(pr.oneRepMaxKg) : pr.oneRepMaxKg
                      );
                    }}
                  >
                    <option value="">Kayıtlı bir 1RM seç...</option>
                    {savedPrItems.map(({ movement, pr }) => (
                      <option key={movement.id} value={movement.id}>
                        {movement.name} — {formatWeightValue(pr.oneRepMaxKg, preferences.unit)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="calc-weight">
                    Kaldırılan Ağırlık ({preferences.unit})
                  </label>
                  <input
                    id="calc-weight"
                    type="number"
                    min={5}
                    step={2.5}
                    className="input font-mono"
                    value={liftWeight}
                    onChange={(e) => setLiftWeight(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="calc-reps">
                    Yapılan Tekrar (1–15)
                  </label>
                  <input
                    id="calc-reps"
                    type="number"
                    min={1}
                    max={15}
                    className="input font-mono"
                    value={liftReps}
                    onChange={(e) =>
                      setLiftReps(Math.min(15, Math.max(1, Number(e.target.value) || 1)))
                    }
                  />
                </div>
              </div>

              <div className="surface-elevated" style={{ padding: 18, textAlign: 'center' }}>
                <div className="stat-label">Tahmini 1RM</div>
                <div
                  className="font-mono"
                  style={{ fontSize: '2.6rem', fontWeight: 700, color: 'var(--accent)', margin: '4px 0' }}
                >
                  {estimated1RM} {preferences.unit}
                </div>
                <div className="text-xs muted">
                  Karşılığı:{' '}
                  {preferences.unit === 'kg'
                    ? `${kgToLb(estimated1RM)} lb`
                    : `${lbToKg(estimated1RM)} kg`}
                </div>
              </div>

              <hr className="divider" />

              <div className="field-group">
                <label className="field-label" htmlFor="pr-movement-select">
                  Bu Değeri Kişisel Rekor (PR) Olarak Kaydet
                </label>
                <div className="row">
                  <select
                    id="pr-movement-select"
                    className="select"
                    value={targetPrMovement}
                    onChange={(e) => setTargetPrMovement(e.target.value)}
                  >
                    {trackableMovements.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.turkishSubtitle})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSaveAsPr}
                    style={{ flexShrink: 0 }}
                  >
                    <Save size={15} /> Kaydet
                  </button>
                </div>
                {prSavedNotice && (
                  <span className="text-xs" style={{ color: 'var(--work)', fontWeight: 600 }}>
                    PR kaydedildi! Antrenmanlardaki %1RM ağırlıkları artık buna göre hesaplanacak.
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="surface" style={{ padding: 22 }}>
            <h2 style={{ fontSize: '1.35rem', textTransform: 'uppercase', marginBottom: 14 }}>
              Antrenman Yüzde Tablosu
            </h2>
            <table className="scaling-table">
              <thead>
                <tr>
                  <th>Yüzde</th>
                  <th>Hedef Yük</th>
                  <th>Çalışma Bölgesi</th>
                  <th style={{ textAlign: 'right' }}>Plaka</th>
                </tr>
              </thead>
              <tbody>
                {percentRows.map((row) => (
                  <tr key={row.percent}>
                    <td className="font-mono" style={{ fontWeight: 700 }}>
                      %{row.percent}
                    </td>
                    <td className="font-mono" style={{ color: 'var(--gold)', fontWeight: 700 }}>
                      {row.weight} {preferences.unit}
                    </td>
                    <td className="muted">{row.repZone}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ whiteSpace: 'nowrap' }}
                        onClick={() => handleOpenWeightInPlates(row.weight)}
                      >
                        Plakaları Gör <ArrowRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2) GÖRSEL OLİMPİK BAR PLAKA HESAPLAYICI */}
      {subTab === 'plates' && (
        <div className="surface" style={{ padding: 22 }}>
          <div className="grid-2" style={{ marginBottom: 20 }}>
            <div className="field-group">
              <label className="field-label">Olimpik Bar Tipi</label>
              <div className="segmented cols-2">
                <button
                  type="button"
                  className={`segmented-btn ${barWeightKg === 20 ? 'active accent' : ''}`}
                  onClick={() => setBarWeightKg(20)}
                >
                  20 kg (Erkek / 45 lb)
                </button>
                <button
                  type="button"
                  className={`segmented-btn ${barWeightKg === 15 ? 'active accent' : ''}`}
                  onClick={() => setBarWeightKg(15)}
                >
                  15 kg (Kadın / 35 lb)
                </button>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="plate-total-kg">
                Hedef Toplam Ağırlık (kg · maks {MAX_PLATE_TARGET_KG} kg)
                {preferences.unit === 'lb' ? ` · ≈ ${kgToLb(targetBarTotalKg)} lb` : ''} — Hızlı Seçim
              </label>
              <div className="row">
                <input
                  id="plate-total-kg"
                  type="number"
                  min={0}
                  max={MAX_PLATE_TARGET_KG}
                  step={2.5}
                  className="input font-mono"
                  value={targetBarTotalKg}
                  onChange={(e) =>
                    setTargetBarTotalKg(
                      Math.min(MAX_PLATE_TARGET_KG, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                />
                {[42.5, 60, 80, 100, 120].map((presetKg) => (
                  <button
                    key={presetKg}
                    type="button"
                    className="btn btn-secondary btn-sm font-mono"
                    onClick={() => setTargetBarTotalKg(presetKg)}
                  >
                    {preferences.unit === 'lb' ? `${kgToLb(presetKg)} lb` : presetKg}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Görsel Bar Çizimi */}
          <div className="barbell-visual">
            <div className="bar-sleeve left">
              {plateResult.platesPerSide.map((p, idx) => (
                <div
                  key={`l-${idx}`}
                  className="plate-disc"
                  style={{
                    height: `${Math.round(p.heightRatio * 116)}px`,
                    background: p.color,
                    color: p.textColor,
                  }}
                >
                  {p.label}
                </div>
              ))}
            </div>
            <div className="bar-collar" />
            <div className="bar-shaft" />
            <div className="bar-collar" />
            <div className="bar-sleeve">
              {plateResult.platesPerSide.map((p, idx) => (
                <div
                  key={`r-${idx}`}
                  className="plate-disc"
                  style={{
                    height: `${Math.round(p.heightRatio * 116)}px`,
                    background: p.color,
                    color: p.textColor,
                  }}
                >
                  {p.label}
                </div>
              ))}
            </div>
          </div>

          <div className="stats-strip" style={{ marginTop: 18, marginBottom: 0 }}>
            <div className="surface-elevated stat-tile">
              <div className="stat-label">Bar Üstü Toplam</div>
              <div className="stat-value font-mono">
                {formatWeightValue(plateResult.achievableTotalKg, preferences.unit)}
              </div>
              <div className="text-xs muted">
                ({plateResult.achievableTotalKg} kg / {kgToLb(plateResult.achievableTotalKg)} lb)
              </div>
            </div>
            <div className="surface-elevated stat-tile">
              <div className="stat-label">Her Bir Yana Takılacak</div>
              <div className="stat-value font-mono" style={{ color: 'var(--accent)' }}>
                {formatWeightValue(plateResult.perSideWeightKg, preferences.unit)}
              </div>
              <div className="text-xs muted">
                {plateResult.platesPerSide.length > 0
                  ? `${plateResult.platesPerSide.map((p) => `${p.weightKg}kg`).join(' + ')}${
                      preferences.unit === 'lb' ? ` (${plateResult.perSideWeightKg} kg)` : ''
                    }`
                  : 'Sadece Boş Bar'}
              </div>
            </div>
            <div className="surface-elevated stat-tile">
              <div className="stat-label">Bar Ağırlığı</div>
              <div className="stat-value font-mono">
                {formatWeightValue(barWeightKg, preferences.unit)}
              </div>
              <div className="text-xs muted">
                {plateResult.remainderKg > 0
                  ? `Not: ${formatWeightValue(plateResult.remainderKg, preferences.unit)} en küçük plakanın altında kaldı.`
                  : preferences.unit === 'lb'
                    ? `${barWeightKg} kg olimpik bar · Tam plaka eşleşmesi`
                    : 'Tam plaka eşleşmesi'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3) PACE & ERGOMETRE HESAPLAYICI */}
      {subTab === 'pace' && (
        <div className="stack">
          <div className="grid-2">
            {/* Koşu Pace */}
            <div className="surface" style={{ padding: 20 }}>
              <h2 style={{ fontSize: '1.25rem', textTransform: 'uppercase', marginBottom: 12 }}>
                Koşu Pace (dk:sn / km)
              </h2>
              <div className="grid-2" style={{ marginBottom: 16 }}>
                <div className="field-group">
                  <label className="field-label" htmlFor="run-pace-min">
                    Dakika
                  </label>
                  <input
                    id="run-pace-min"
                    type="number"
                    min={2}
                    max={12}
                    className="input font-mono"
                    value={runPaceMinInput}
                    onChange={(e) => setRunPaceMinInput(e.target.value)}
                    onBlur={() => setRunPaceMinInput(String(clampInt(runPaceMinInput, 2, 12, 4)))}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="run-pace-sec">
                    Saniye (0–59)
                  </label>
                  <input
                    id="run-pace-sec"
                    type="number"
                    min={0}
                    max={59}
                    className="input font-mono"
                    value={runPaceSecInput}
                    onChange={(e) => setRunPaceSecInput(e.target.value)}
                    onBlur={() => setRunPaceSecInput(String(clampInt(runPaceSecInput, 0, 59, 0)))}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: 10 }}>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">400 m (Helen / Tur)</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--accent)' }}>
                    {paceStats.run.d400}
                  </div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">800 m</div>
                  <div className="stat-value font-mono">{paceStats.run.d800}</div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">1 km</div>
                  <div className="stat-value font-mono">{paceStats.run.d1000}</div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">5 km</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--gold)' }}>
                    {paceStats.run.d5000}
                  </div>
                </div>
              </div>
            </div>

            {/* Kürek 500m Split */}
            <div className="surface" style={{ padding: 20 }}>
              <h2 style={{ fontSize: '1.25rem', textTransform: 'uppercase', marginBottom: 12 }}>
                Kürek Ergometresi (500 m Split)
              </h2>
              <div className="grid-2" style={{ marginBottom: 16 }}>
                <div className="field-group">
                  <label className="field-label" htmlFor="row-split-min">
                    Dakika
                  </label>
                  <input
                    id="row-split-min"
                    type="number"
                    min={1}
                    max={4}
                    className="input font-mono"
                    value={rowSplitMinInput}
                    onChange={(e) => setRowSplitMinInput(e.target.value)}
                    onBlur={() => setRowSplitMinInput(String(clampInt(rowSplitMinInput, 1, 4, 1)))}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="row-split-sec">
                    Saniye (0–59)
                  </label>
                  <input
                    id="row-split-sec"
                    type="number"
                    min={0}
                    max={59}
                    className="input font-mono"
                    value={rowSplitSecInput}
                    onChange={(e) => setRowSplitSecInput(e.target.value)}
                    onBlur={() => setRowSplitSecInput(String(clampInt(rowSplitSecInput, 0, 59, 0)))}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: 10 }}>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">Tahmini Güç (Concept2)</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--accent)' }}>
                    {paceStats.row.watts} W
                  </div>
                  <div className="text-xs muted">{paceStats.row.calPerHour} cal/saat</div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">1000 m</div>
                  <div className="stat-value font-mono">{paceStats.row.d1000}</div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">2000 m Testi</div>
                  <div className="stat-value font-mono" style={{ color: 'var(--gold)' }}>
                    {paceStats.row.d2000}
                  </div>
                </div>
                <div className="surface-elevated stat-tile">
                  <div className="stat-label">5000 m</div>
                  <div className="stat-value font-mono">{paceStats.row.d5000}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Air Bike RPM / Watt */}
          <div className="surface" style={{ padding: 20 }}>
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', textTransform: 'uppercase' }}>
                  Air Bike (RPM → Watt & Kalori Süresi)
                </h2>
                <div className="text-xs muted">
                  Hedef kadansa göre tahmini güç çıkışı ve 10 / 20 / 50 kalori bitiş süreleri.
                </div>
              </div>

              <div className="row" style={{ gap: 10 }}>
                <label className="field-label" htmlFor="bike-rpm-input" style={{ margin: 0 }}>
                  RPM:
                </label>
                <input
                  id="bike-rpm-input"
                  type="number"
                  min={30}
                  max={110}
                  className="input font-mono"
                  style={{ width: 92 }}
                  value={bikeRpmInput}
                  onChange={(e) => setBikeRpmInput(e.target.value)}
                  onBlur={() => setBikeRpmInput(String(clampInt(bikeRpmInput, 30, 110, 62)))}
                />
                {[50, 60, 70, 80].map((presetRpm) => (
                  <button
                    key={presetRpm}
                    type="button"
                    className={`btn btn-sm font-mono ${
                      clampInt(bikeRpmInput, 30, 110, 62) === presetRpm
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                    onClick={() => setBikeRpmInput(String(presetRpm))}
                  >
                    {presetRpm}
                  </button>
                ))}
              </div>
            </div>

            <div className="stats-strip" style={{ marginBottom: 0 }}>
              <div className="surface-elevated stat-tile">
                <div className="stat-label">Tahmini Güç</div>
                <div className="stat-value font-mono" style={{ color: 'var(--accent)' }}>
                  {paceStats.bike.watts} W
                </div>
                <div className="text-xs muted">≈ {paceStats.bike.calPerMin} cal/dk</div>
              </div>
              <div className="surface-elevated stat-tile">
                <div className="stat-label">10 Kalori</div>
                <div className="stat-value font-mono">{paceStats.bike.cal10}</div>
              </div>
              <div className="surface-elevated stat-tile">
                <div className="stat-label">20 Kalori</div>
                <div className="stat-value font-mono" style={{ color: 'var(--gold)' }}>
                  {paceStats.bike.cal20}
                </div>
              </div>
              <div className="surface-elevated stat-tile">
                <div className="stat-label">50 Kalori</div>
                <div className="stat-value font-mono">{paceStats.bike.cal50}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4) BOX TERİMLER SÖZLÜĞÜ */}
      {subTab === 'glossary' && (
        <div>
          <div className="filter-bar">
            <div className="search-wrap">
              <Search size={16} />
              <input
                type="text"
                className="input"
                placeholder="Terim ara (örn. AMRAP, Rx, EMOM, Hook Grip, Kipping)..."
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
              />
            </div>

            <div className="chip-row">
              {[
                { id: 'all', label: 'Tümü' },
                { id: 'format', label: 'Formatlar' },
                { id: 'scoring', label: 'Skorlama' },
                { id: 'technique', label: 'Teknik' },
                { id: 'equipment', label: 'Salon & Ekipman' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip ${glossaryCat === cat.id ? 'active' : ''}`}
                  onClick={() => setGlossaryCat(cat.id as GlossaryTerm['category'] | 'all')}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="card-grid">
            {filteredGlossary.map((item) => (
              <article key={item.id} className="surface" style={{ padding: 18 }}>
                <div className="row-between" style={{ marginBottom: 6 }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent)' }}>
                    {item.term}
                  </h3>
                  <span className="tag">{GLOSSARY_CATEGORY_LABELS[item.category]}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>
                  {item.turkishTitle}
                </div>
                <p className="text-sm muted" style={{ margin: '0 0 8px' }}>
                  {item.detailedExplanation}
                </p>
                {item.example && (
                  <div
                    className="surface-elevated text-xs"
                    style={{ padding: '7px 10px', color: 'var(--text-primary)' }}
                  >
                    <strong>Örnek:</strong> {item.example}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
