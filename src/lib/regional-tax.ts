import { getRegionById } from "./regions";

/** National reference regional rate used in MEF blended addizionali estimates. */
const REFERENCE_REGIONAL_RATE = 0.0173;

/**
 * Addizionali (regionale + comunale) are levied on the taxable income
 * (imponibile), so they scale linearly with it — not with the progressive gross
 * IRPEF. Basing the estimate on gross IRPEF overstates the charge at high
 * incomes, where the average IRPEF rate climbs well above the first bracket.
 *
 * Standard Italian net-salary calculators instead apply a blended effective rate
 * on the imponibile. Calibrated to the Lazio reference (regionalRate 1.73%):
 * ≈ 1.624% of imponibile.
 */
const ADDIZIONALI_IMPONIBILE_RATE = 0.01623669;

export function calculateMunicipalAddizionale(
  imponibile: number,
  municipalRate: number
): number {
  return imponibile * municipalRate;
}

export function calculateRegionalAddizionale(
  regionId: string,
  imponibile: number,
  municipalRate: number
): number {
  const region = getRegionById(regionId);
  const regionalRate = region?.regionalRate ?? REFERENCE_REGIONAL_RATE;

  const municipalTax = calculateMunicipalAddizionale(imponibile, municipalRate);
  const blendedTotal =
    imponibile *
    ADDIZIONALI_IMPONIBILE_RATE *
    (regionalRate / REFERENCE_REGIONAL_RATE);

  return Math.max(0, blendedTotal - municipalTax);
}
