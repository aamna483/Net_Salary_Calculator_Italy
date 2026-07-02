import { getRegionById } from "./regions";

/** National reference regional rate used in MEF blended addizionali estimates. */
const REFERENCE_REGIONAL_RATE = 0.0173;

/**
 * Blended addizionali ≈ 7.03% of gross IRPEF at Lazio reference rates
 * (aligned with standard Italian net-salary calculators).
 */
const ADDIZIONALI_IRPEF_RATIO = 0.0703;

export function calculateMunicipalAddizionale(
  imponibile: number,
  municipalRate: number
): number {
  return imponibile * municipalRate;
}

export function calculateRegionalAddizionale(
  regionId: string,
  imponibile: number,
  irpefLorda: number,
  municipalRate: number
): number {
  const region = getRegionById(regionId);
  const regionalRate = region?.regionalRate ?? REFERENCE_REGIONAL_RATE;

  const municipalTax = calculateMunicipalAddizionale(imponibile, municipalRate);
  const blendedTotal =
    irpefLorda *
    ADDIZIONALI_IRPEF_RATIO *
    (regionalRate / REFERENCE_REGIONAL_RATE);

  return Math.max(0, blendedTotal - municipalTax);
}
