import {
  Bonus100Mode,
  ContractType,
  DEFAULT_MUNICIPAL_RATE,
  INPS_RATE_APPRENTICESHIP,
  INPS_RATE_STANDARD,
  IRPEF_BRACKETS,
} from "./constants";
import {
  calculateMunicipalAddizionale,
  calculateRegionalAddizionale,
} from "./regional-tax";
import { getRegionById } from "./regions";

export interface SalaryInput {
  ral: number;
  contractType: ContractType;
  regionId: string;
  monthlyPayments?: number;
  municipalRate?: number;
  inpsRate?: number;
  bonus100Mode?: Bonus100Mode;
  hasSpouse?: boolean;
  /** Dependent children aged 21+ (under-21 are covered by Assegno Unico, no IRPEF detrazione). */
  dependentChildren?: number;
  /** Subset of dependentChildren (21+) with a certified disability (art. 12 maggiorazione). */
  disabledChildren?: number;
  welfareBenefit?: number;
}

export interface SalaryBreakdown {
  ral: number;
  inps: number;
  inpsRate: number;
  imponibile: number;
  irpefLorda: number;
  detrazioneLavoro: number;
  detrazioniFamiliari: number;
  cuneoDeduction: number;
  cuneoExempt: number;
  irpefNetta: number;
  regionalTax: number;
  municipalTax: number;
  bonus100: number;
  welfareBenefit: number;
  totalDeductions: number;
  totalBenefits: number;
  grossMonthly: number;
  netAnnual: number;
  netMonthly: number;
  monthlyPayments: number;
  regionName: string;
}

function getDefaultInpsRate(contractType: ContractType): number {
  return contractType === "apprenticeship"
    ? INPS_RATE_APPRENTICESHIP
    : INPS_RATE_STANDARD;
}

function calculateIrpefLorda(imponibile: number): number {
  let remaining = imponibile;
  let tax = 0;
  let prevLimit = 0;

  for (const bracket of IRPEF_BRACKETS) {
    const taxable = Math.min(remaining, bracket.limit - prevLimit);
    if (taxable <= 0) break;
    tax += taxable * bracket.rate;
    remaining -= taxable;
    prevLimit = bracket.limit;
  }

  return Math.max(0, tax);
}

function calculateDetrazioneLavoroBonus(imponibile: number): number {
  if (imponibile > 25000 && imponibile <= 35000) return 65;
  return 0;
}

function calculateDetrazioneLavoro(imponibile: number): number {
  let base = 0;

  if (imponibile <= 15000) {
    base = 1955;
  } else if (imponibile <= 28000) {
    base = 1910 + (1190 * (28000 - imponibile)) / 13000;
  } else if (imponibile <= 50000) {
    base = (1910 * (50000 - imponibile)) / 22000;
  }

  return base + calculateDetrazioneLavoroBonus(imponibile);
}

/** Base theoretical detrazione per dependent child 21+ (art. 12 TUIR). */
const CHILD_DEDUCTION_BASE = 950;
/** Extra theoretical amount per disabled dependent child (art. 12 maggiorazione). */
const CHILD_DISABLED_EXTRA = 400;
const CHILD_INCOME_THRESHOLD_BASE = 95_000;
const CHILD_INCOME_THRESHOLD_STEP = 15_000;

/**
 * Coniuge a carico (art. 12 c.1 lett. a TUIR).
 * Tapers from €800 (reddito → 0) to €690 at €15.000, flat €690 up to €40.000,
 * then linearly to €0 at €80.000.
 */
function calculateSpouseDeduction(reddito: number): number {
  if (reddito <= 0) return 800;
  if (reddito <= 15_000) {
    return 800 - (110 * reddito) / 15_000;
  }
  if (reddito <= 40_000) return 690;
  if (reddito >= 80_000) return 0;

  return (690 * (80_000 - reddito)) / 40_000;
}

/**
 * Figli a carico 21+ (art. 12 c.1 lett. c TUIR).
 *
 * Since the Assegno Unico Universale (March 2022), children UNDER 21 no longer
 * grant an IRPEF detrazione (they are covered by the Assegno Unico), so only
 * children aged 21+ are considered here.
 *
 * Statutory formula: the theoretical amount (€950 per child, +€400 per disabled
 * child) is tapered by (threshold − reddito) / threshold, where the €95.000
 * threshold is raised by €15.000 for each child beyond the first.
 */
function calculateChildrenDeduction(
  reddito: number,
  childCount: number,
  disabledCount: number
): number {
  const children = Math.max(0, Math.floor(childCount));
  if (children === 0) return 0;

  const disabled = Math.max(0, Math.min(children, Math.floor(disabledCount)));
  const normal = children - disabled;

  const threshold =
    CHILD_INCOME_THRESHOLD_BASE + CHILD_INCOME_THRESHOLD_STEP * (children - 1);

  const theoretical =
    normal * CHILD_DEDUCTION_BASE +
    disabled * (CHILD_DEDUCTION_BASE + CHILD_DISABLED_EXTRA);

  if (reddito <= 0) return theoretical;
  if (reddito >= threshold) return 0;

  return (theoretical * (threshold - reddito)) / threshold;
}

function calculateDetrazioniFamiliari(
  imponibile: number,
  hasSpouse: boolean,
  dependentChildren: number,
  disabledChildren: number
): number {
  const children = Math.max(0, Math.min(10, Math.floor(dependentChildren)));
  let total = 0;

  if (hasSpouse) {
    total += calculateSpouseDeduction(imponibile);
  }

  total += calculateChildrenDeduction(imponibile, children, disabledChildren);

  return total;
}

function calculateCuneoFiscale(imponibile: number): {
  deduction: number;
  exempt: number;
} {
  if (imponibile <= 8500) {
    return { deduction: 0, exempt: imponibile * 0.071 };
  }
  if (imponibile <= 15000) {
    return { deduction: 0, exempt: imponibile * 0.053 };
  }
  if (imponibile <= 20000) {
    return { deduction: 0, exempt: imponibile * 0.048 };
  }
  if (imponibile <= 32000) {
    return { deduction: 1000, exempt: 0 };
  }
  if (imponibile <= 40000) {
    return { deduction: (1000 * (40000 - imponibile)) / 8000, exempt: 0 };
  }
  return { deduction: 0, exempt: 0 };
}

function calculateBonus100(
  imponibile: number,
  irpefLorda: number,
  detrazione: number,
  mode: Bonus100Mode
): number {
  if (mode === "no") return 0;

  if (mode === "yes") {
    if (imponibile <= 28000) return 1200;
    return 0;
  }

  if (imponibile <= 15000) return 1200;
  if (imponibile <= 28000) {
    const surplus = detrazione - irpefLorda;
    return Math.max(0, Math.min(1200, surplus));
  }
  return 0;
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateNetSalary(input: SalaryInput): SalaryBreakdown {
  const {
    ral,
    contractType,
    regionId,
    monthlyPayments = 12,
    municipalRate = DEFAULT_MUNICIPAL_RATE,
    inpsRate = getDefaultInpsRate(contractType),
    bonus100Mode = "auto",
    hasSpouse = false,
    dependentChildren = 0,
    disabledChildren = 0,
    welfareBenefit = 0,
  } = input;

  const familyChildren = Math.max(
    0,
    Math.min(10, Math.floor(dependentChildren))
  );
  const familyDisabledChildren = Math.max(
    0,
    Math.min(familyChildren, Math.floor(disabledChildren))
  );

  const region = getRegionById(regionId);
  const regionName = region?.name ?? "Italy (average)";

  const safeInpsRate = Math.min(Math.max(inpsRate, 0), 0.15);
  const inps = roundCurrency(ral * safeInpsRate);
  const imponibile = roundCurrency(ral - inps);
  const irpefLorda = roundCurrency(calculateIrpefLorda(imponibile));
  const detrazioneLavoro = roundCurrency(calculateDetrazioneLavoro(imponibile));
  const detrazioniFamiliari = roundCurrency(
    calculateDetrazioniFamiliari(
      imponibile,
      hasSpouse,
      familyChildren,
      familyDisabledChildren
    )
  );
  const { deduction: cuneoDeduction, exempt: cuneoExempt } =
    calculateCuneoFiscale(imponibile);

  const irpefNetta = roundCurrency(
    Math.max(0, irpefLorda - detrazioneLavoro - cuneoDeduction - detrazioniFamiliari)
  );

  const municipalTax = roundCurrency(
    calculateMunicipalAddizionale(imponibile, municipalRate)
  );
  const regionalTax = roundCurrency(
    calculateRegionalAddizionale(regionId, imponibile, municipalRate)
  );

  const bonus100 = roundCurrency(
    calculateBonus100(imponibile, irpefLorda, detrazioneLavoro, bonus100Mode)
  );

  const totalTaxes = roundCurrency(inps + irpefNetta + regionalTax + municipalTax);
  const totalBenefits = roundCurrency(cuneoExempt + bonus100 + welfareBenefit);
  const netAnnual = roundCurrency(ral - totalTaxes + totalBenefits);
  const netMonthly =
    monthlyPayments > 0 ? roundCurrency(netAnnual / monthlyPayments) : 0;
  const grossMonthly =
    monthlyPayments > 0 ? roundCurrency(ral / monthlyPayments) : 0;

  return {
    ral,
    inps,
    inpsRate: safeInpsRate,
    imponibile,
    irpefLorda,
    detrazioneLavoro,
    detrazioniFamiliari,
    cuneoDeduction: roundCurrency(cuneoDeduction),
    cuneoExempt: roundCurrency(cuneoExempt),
    irpefNetta,
    regionalTax,
    municipalTax,
    bonus100,
    welfareBenefit,
    totalDeductions: roundCurrency(totalTaxes - totalBenefits),
    totalBenefits,
    grossMonthly,
    netAnnual,
    netMonthly,
    monthlyPayments,
    regionName,
  };
}

export function validateSalaryInput(input: Partial<SalaryInput>): string | null {
  if (!input.ral || input.ral <= 0) {
    return "Inserisci una retribuzione annua lorda (RAL) valida.";
  }
  if (input.ral > 500000) {
    return "La RAL supera l'importo massimo supportato (€500.000).";
  }
  if (!input.regionId) {
    return "Seleziona la regione di residenza.";
  }
  if (!input.contractType) {
    return "Seleziona un tipo di contratto.";
  }
  if (input.inpsRate !== undefined && (input.inpsRate < 0 || input.inpsRate > 0.15)) {
    return "L'aliquota INPS deve essere tra 0% e 15%.";
  }
  if (
    input.municipalRate !== undefined &&
    (input.municipalRate < 0 || input.municipalRate > 0.05)
  ) {
    return "L'addizionale comunale deve essere tra 0% e 5%.";
  }
  return null;
}

export { getDefaultInpsRate };
