import type { UnitData } from '../types/curriculum';
import { UNIT_SUMMARIES } from './unitSummaries';

const unitCache = new Map<string, UnitData>();

const UNIT_IMPORTERS: Record<string, () => Promise<UnitData>> = {
  'unit-01': () => import('./units/unit01').then((m) => m.unit01),
  'unit-02': () => import('./units/unit02').then((m) => m.unit02),
  'unit-03': () => import('./units/unit03').then((m) => m.unit03),
  'unit-04': () => import('./units/unit04').then((m) => m.unit04),
  'unit-05': () => import('./units/unit05').then((m) => m.unit05),
  'unit-06': () => import('./units/unit06').then((m) => m.unit06),
  'unit-07': () => import('./units/unit07').then((m) => m.unit07),
  'unit-08': () => import('./units/unit08').then((m) => m.unit08),
  'unit-09': () => import('./units/unit09').then((m) => m.unit09),
  'unit-10': () => import('./units/unit10').then((m) => m.unit10),
};

export function getCachedUnit(unitId: string): UnitData | undefined {
  return unitCache.get(unitId);
}

export async function loadUnit(unitId: string): Promise<UnitData> {
  const cached = unitCache.get(unitId);
  if (cached) return cached;
  const loader = UNIT_IMPORTERS[unitId] || UNIT_IMPORTERS['unit-01'];
  const unit = await loader();
  unitCache.set(unit.id, unit);
  return unit;
}

export async function loadAllUnits(): Promise<UnitData[]> {
  return Promise.all(UNIT_SUMMARIES.map((s) => loadUnit(s.id)));
}
