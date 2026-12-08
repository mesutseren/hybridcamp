import type { GenderPreset, WeightUnit } from '../types/training';

const KG_TO_LB = 2.2046226218;

export function kgToLb(kg: number): number {
  return Math.round(kg * KG_TO_LB);
}

export function lbToKg(lb: number): number {
  return Math.round((lb / KG_TO_LB) * 2) / 2;
}

export function formatWeightValue(kg: number, unit: WeightUnit): string {
  if (unit === 'lb') {
    return `${kgToLb(kg)} lb`;
  }
  const rounded = Math.round(kg * 2) / 2;
  return `${rounded} kg`;
}

export function formatPrescriptionWeight(
  weightKg:
    | {
        male?: number;
        female?: number;
        percent1RM?: number;
        label?: string;
      }
    | undefined,
  gender: GenderPreset,
  unit: WeightUnit,
  userOneRepMaxKg?: number
): string {
  if (!weightKg) return 'Vücut Ağırlığı';

  if (weightKg.percent1RM) {
    if (userOneRepMaxKg && userOneRepMaxKg > 0) {
      const targetKg = Math.round(((userOneRepMaxKg * weightKg.percent1RM) / 100) * 2) / 2;
      return `%${weightKg.percent1RM} 1RM (${formatWeightValue(targetKg, unit)})`;
    }
    return `%${weightKg.percent1RM} 1RM`;
  }

  const primary = gender === 'male' ? weightKg.male : weightKg.female;
  if (primary && primary > 0) {
    const suffix = weightKg.label ? ` ${weightKg.label}` : '';
    return `${formatWeightValue(primary, unit)}${suffix}`;
  }

  if (weightKg.male && weightKg.female) {
    return `${formatWeightValue(weightKg.male, unit)} / ${formatWeightValue(weightKg.female, unit)}`;
  }

  return weightKg.label ?? 'Vücut Ağırlığı';
}

export function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatRestReadable(seconds: number): string {
  if (seconds <= 0) return 'Dinlenmesiz';
  if (seconds < 60) return `${seconds} sn`;
  const mins = Math.floor(seconds / 60);
  const rem = seconds % 60;
  if (rem === 0) return `${mins} dk`;
  return `${mins} dk ${rem} sn`;
}

/** Epley ve Brzycki formüllerinin ortalamasıyla güvenli 1RM tahmini */
export function estimateOneRepMax(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0;
  if (reps === 1) return Math.round(weight * 2) / 2;
  const clampedReps = Math.min(reps, 15);
  const epley = weight * (1 + clampedReps / 30);
  const brzycki = weight * (36 / (37 - clampedReps));
  const avg = (epley + brzycki) / 2;
  return Math.round(avg * 2) / 2;
}

export function getPercentageTable(oneRepMax: number): { percent: number; weight: number; repZone: string }[] {
  const rows = [
    { percent: 100, repZone: '1 tekrar (Maksimum)' },
    { percent: 95, repZone: '2 tekrar' },
    { percent: 90, repZone: '3–4 tekrar' },
    { percent: 85, repZone: '5–6 tekrar' },
    { percent: 80, repZone: '7–8 tekrar' },
    { percent: 75, repZone: '8–10 tekrar' },
    { percent: 70, repZone: '10–12 tekrar' },
    { percent: 65, repZone: '12–15 tekrar (Metcon)' },
    { percent: 60, repZone: 'Teknik / Hız' },
    { percent: 50, repZone: 'Isınma / Akış' },
  ];
  return rows.map((r) => ({
    ...r,
    weight: Math.round(((oneRepMax * r.percent) / 100) * 2) / 2,
  }));
}

export interface PlateSpec {
  weightKg: number;
  color: string;
  textColor: string;
  heightRatio: number;
  label: string;
}

export const OLYMPIC_PLATES_KG: PlateSpec[] = [
  { weightKg: 25, color: '#DC2626', textColor: '#FFFFFF', heightRatio: 1.0, label: '25' },
  { weightKg: 20, color: '#2563EB', textColor: '#FFFFFF', heightRatio: 0.98, label: '20' },
  { weightKg: 15, color: '#EAB308', textColor: '#111315', heightRatio: 0.92, label: '15' },
  { weightKg: 10, color: '#16A34A', textColor: '#FFFFFF', heightRatio: 0.86, label: '10' },
  { weightKg: 5, color: '#E5E7EB', textColor: '#111315', heightRatio: 0.72, label: '5' },
  { weightKg: 2.5, color: '#52525B', textColor: '#FFFFFF', heightRatio: 0.62, label: '2.5' },
  { weightKg: 1.25, color: '#71717A', textColor: '#FFFFFF', heightRatio: 0.52, label: '1.25' },
];

export interface PlateCalculationResult {
  barWeightKg: number;
  requestedTotalKg: number;
  achievableTotalKg: number;
  perSideWeightKg: number;
  platesPerSide: PlateSpec[];
  remainderKg: number;
}

export const MAX_PLATE_TARGET_KG = 500;

export function calculateOlympicPlates(targetTotalKg: number, barWeightKg: number): PlateCalculationResult {
  const safeTargetKg = Math.min(
    MAX_PLATE_TARGET_KG,
    Math.max(0, Number.isFinite(targetTotalKg) ? targetTotalKg : 0)
  );

  if (safeTargetKg <= barWeightKg) {
    return {
      barWeightKg,
      requestedTotalKg: safeTargetKg,
      achievableTotalKg: barWeightKg,
      perSideWeightKg: 0,
      platesPerSide: [],
      remainderKg: 0,
    };
  }

  let remainingPerSide = (safeTargetKg - barWeightKg) / 2;
  const platesPerSide: PlateSpec[] = [];

  for (const plate of OLYMPIC_PLATES_KG) {
    while (remainingPerSide >= plate.weightKg - 0.001) {
      platesPerSide.push(plate);
      remainingPerSide = Math.round((remainingPerSide - plate.weightKg) * 100) / 100;
    }
  }

  const loadedPerSide = platesPerSide.reduce((sum, p) => sum + p.weightKg, 0);
  const achievableTotalKg = Math.round((barWeightKg + loadedPerSide * 2) * 100) / 100;

  return {
    barWeightKg,
    requestedTotalKg: safeTargetKg,
    achievableTotalKg,
    perSideWeightKg: loadedPerSide,
    platesPerSide,
    remainderKg: Math.round(remainingPerSide * 2 * 100) / 100,
  };
}
