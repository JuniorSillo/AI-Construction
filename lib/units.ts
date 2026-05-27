"use client";

export type UnitSystem = "metric" | "imperial";

export interface UnitConfig {
  system: UnitSystem;
  length: string;
  area: string;
  lengthFull: string;
  areaFull: string;
  currency: string;
  currencySymbol: string;
}

export const UNIT_CONFIGS: Record<UnitSystem, UnitConfig> = {
  metric: {
    system: "metric",
    length: "m",
    area: "m²",
    lengthFull: "meters",
    areaFull: "square meters",
    currency: "ZAR",
    currencySymbol: "R",
  },
  imperial: {
    system: "imperial",
    length: "ft",
    area: "ft²",
    lengthFull: "feet",
    areaFull: "square feet",
    currency: "ZAR",
    currencySymbol: "R",
  },
};

// Conversion factors (base unit is metric)
const M_TO_FT = 3.28084;
const SQM_TO_SQFT = 10.7639;

export function convertLength(
  value: number,
  from: UnitSystem,
  to: UnitSystem
): number {
  if (from === to) return value;
  if (from === "metric" && to === "imperial") {
    return value * M_TO_FT;
  }
  return value / M_TO_FT;
}

export function convertArea(
  value: number,
  from: UnitSystem,
  to: UnitSystem
): number {
  if (from === to) return value;
  if (from === "metric" && to === "imperial") {
    return value * SQM_TO_SQFT;
  }
  return value / SQM_TO_SQFT;
}

export function formatLength(
  value: number,
  system: UnitSystem,
  decimals: number = 1
): string {
  const converted = system === "imperial" ? value * M_TO_FT : value;
  return `${converted.toFixed(decimals)} ${UNIT_CONFIGS[system].length}`;
}

export function formatArea(
  value: number,
  system: UnitSystem,
  decimals: number = 1
): string {
  const converted = system === "imperial" ? value * SQM_TO_SQFT : value;
  return `${converted.toFixed(decimals)} ${UNIT_CONFIGS[system].area}`;
}

export function formatDimensions(
  width: number,
  height: number,
  system: UnitSystem
): string {
  const w = system === "imperial" ? width * M_TO_FT : width;
  const h = system === "imperial" ? height * M_TO_FT : height;
  return `${w.toFixed(1)} × ${h.toFixed(1)} ${UNIT_CONFIGS[system].length}`;
}

// Cost per area conversion (assuming base costs are in $/m²)
export function convertCostPerArea(costPerSqm: number, to: UnitSystem): number {
  if (to === "metric") return costPerSqm;
  // Convert $/m² to $/ft² (divide by conversion factor)
  return costPerSqm / SQM_TO_SQFT;
}

export function formatCostPerArea(
  costPerSqm: number,
  system: UnitSystem
): string {
  const cost = convertCostPerArea(costPerSqm, system);
  return `$${cost.toFixed(0)}/${UNIT_CONFIGS[system].area}`;
}

// Get raw converted values
export function getAreaInSystem(sqm: number, system: UnitSystem): number {
  return system === "imperial" ? sqm * SQM_TO_SQFT : sqm;
}

export function getLengthInSystem(meters: number, system: UnitSystem): number {
  return system === "imperial" ? meters * M_TO_FT : meters;
}
