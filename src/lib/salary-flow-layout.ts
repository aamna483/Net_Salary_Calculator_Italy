import { breakdownColors } from "@/lib/design-tokens";
import type { SalaryBreakdown } from "@/lib/salary-calculator";

export type FlowNodeId =
  | "ral"
  | "inps"
  | "imponibile"
  | "irpef"
  | "local"
  | "benefits"
  | "net";

export type FlowNode = {
  id: FlowNodeId;
  label: string;
  shortLabel: string;
  value: number;
  color: string;
  x: number;
  y: number;
  height: number;
};

export type FlowLink = {
  id: string;
  from: FlowNodeId;
  to: FlowNodeId;
  value: number;
  color: string;
  shortLabel: string;
  sourceY: number;
  sourceHeight: number;
  targetY: number;
  targetHeight: number;
  labelX: number;
  labelY: number;
};

export type SalaryFlowLayout = {
  nodes: FlowNode[];
  links: FlowLink[];
  width: number;
  height: number;
  ral: number;
  scaleMax: number;
};

const W = 1040;
const H = 480;
const PAD_TOP = 64;
const FLOW_H = 300;
const MIN_SLICE = 12;
const BAR_W = 40;

function scale(value: number, scaleMax: number): number {
  if (scaleMax <= 0 || value <= 0) return 0;
  return Math.max(MIN_SLICE, (value / scaleMax) * FLOW_H);
}

function scaleExact(value: number, scaleMax: number): number {
  if (scaleMax <= 0 || value <= 0) return 0;
  return (value / scaleMax) * FLOW_H;
}

/** Build ribbon path between two vertical spans (Sankey link). */
export function ribbonPath(
  x0: number,
  y0: number,
  h0: number,
  x1: number,
  y1: number,
  h1: number,
  bend = 0.42
): string {
  const cx0 = x0 + (x1 - x0) * bend;
  const cx1 = x1 - (x1 - x0) * bend;
  return [
    `M ${x0} ${y0}`,
    `C ${cx0} ${y0}, ${cx1} ${y1}, ${x1} ${y1}`,
    `L ${x1} ${y1 + h1}`,
    `C ${cx1} ${y1 + h1}, ${cx0} ${y0 + h0}, ${x0} ${y0 + h0}`,
    "Z",
  ].join(" ");
}

function linkLabelPosition(
  x0: number,
  y0: number,
  h0: number,
  x1: number,
  y1: number,
  h1: number
): { labelX: number; labelY: number } {
  const labelX = x0 + BAR_W + (x1 - (x0 + BAR_W)) * 0.5;
  const labelY = (y0 + h0 / 2 + y1 + h1 / 2) / 2;
  return { labelX, labelY };
}

function makeLink(
  id: string,
  from: FlowNodeId,
  to: FlowNodeId,
  value: number,
  color: string,
  shortLabel: string,
  xFrom: number,
  xTo: number,
  sourceY: number,
  sourceHeight: number,
  targetY: number,
  targetHeight: number
): FlowLink {
  const { labelX, labelY } = linkLabelPosition(
    xFrom,
    sourceY,
    sourceHeight,
    xTo,
    targetY,
    targetHeight
  );
  return {
    id,
    from,
    to,
    value,
    color,
    shortLabel,
    sourceY,
    sourceHeight,
    targetY,
    targetHeight,
    labelX,
    labelY,
  };
}

export { BAR_W };

export function buildSalaryFlowLayout(breakdown: SalaryBreakdown): SalaryFlowLayout {
  const { ral, inps, imponibile, irpefNetta, regionalTax, municipalTax, totalBenefits, netAnnual } =
    breakdown;
  const localTax = regionalTax + municipalTax;
  const netBeforeBenefits = Math.max(0, netAnnual - totalBenefits);
  const scaleMax = Math.max(ral, netAnnual, imponibile, 1);

  const hInps = scaleExact(inps, scaleMax);
  const hImp = scaleExact(imponibile, scaleMax);
  const hIrpef = scaleExact(irpefNetta, scaleMax);
  const hLocal = scaleExact(localTax, scaleMax);
  const hNetBase = scaleExact(netBeforeBenefits, scaleMax);
  const hBenefits = scaleExact(totalBenefits, scaleMax);
  const hNet = scale(netAnnual, scaleMax);
  const hRal = scale(ral, scaleMax);

  const xRal = 72;
  const xInps = 318;
  const xMid = 418;
  const xTax = 658;
  const xNet = 888;
  const barGap = 8;

  const yImp = PAD_TOP + hInps;
  const yIrpef = yImp;
  const yLocal = yImp + hIrpef + barGap;
  const yNet = yImp + hIrpef + hLocal + barGap * 2;
  const yBenefits = yNet + hNetBase + barGap;

  const nodes: FlowNode[] = [
    {
      id: "ral",
      label: "RAL lorda",
      shortLabel: "RAL",
      value: ral,
      color: "#5b9fd4",
      x: xRal,
      y: PAD_TOP,
      height: hRal,
    },
    {
      id: "inps",
      label: "Contributi INPS",
      shortLabel: "INPS",
      value: inps,
      color: breakdownColors.inps,
      x: xInps,
      y: PAD_TOP,
      height: Math.max(hInps, MIN_SLICE),
    },
    {
      id: "imponibile",
      label: "Imponibile IRPEF",
      shortLabel: "Imponibile",
      value: imponibile,
      color: "#7eb8e8",
      x: xMid,
      y: yImp,
      height: Math.max(hImp, MIN_SLICE),
    },
    {
      id: "irpef",
      label: "IRPEF netta",
      shortLabel: "IRPEF",
      value: irpefNetta,
      color: "#e85d8f",
      x: xTax,
      y: yIrpef,
      height: Math.max(hIrpef, MIN_SLICE),
    },
    {
      id: "local",
      label: "Addizionali",
      shortLabel: "Addizionali",
      value: localTax,
      color: breakdownColors.local,
      x: xTax,
      y: yLocal,
      height: Math.max(hLocal, MIN_SLICE),
    },
    {
      id: "net",
      label: "Retribuzione netta",
      shortLabel: "Retribuzione",
      value: netAnnual,
      color: breakdownColors.net,
      x: xNet,
      y: yNet,
      height: hNet,
    },
  ];

  if (totalBenefits > 0) {
    nodes.push({
      id: "benefits",
      label: "Benefici fiscali",
      shortLabel: "Benefici",
      value: totalBenefits,
      color: breakdownColors.benefit,
      x: xTax,
      y: yBenefits,
      height: Math.max(hBenefits, MIN_SLICE),
    });
  }

  const links: FlowLink[] = [
    makeLink(
      "ral-inps",
      "ral",
      "inps",
      inps,
      breakdownColors.inps,
      "INPS",
      xRal,
      xInps,
      PAD_TOP,
      hInps,
      PAD_TOP,
      hInps
    ),
    makeLink(
      "ral-imponibile",
      "ral",
      "imponibile",
      imponibile,
      "#5ec4b0",
      "Imponibile",
      xRal,
      xMid,
      yImp,
      hImp,
      yImp,
      hImp
    ),
    makeLink(
      "imponibile-irpef",
      "imponibile",
      "irpef",
      irpefNetta,
      "#e85d8f",
      "IRPEF",
      xMid,
      xTax,
      yIrpef,
      hIrpef,
      yIrpef,
      hIrpef
    ),
    makeLink(
      "imponibile-local",
      "imponibile",
      "local",
      localTax,
      breakdownColors.local,
      "Addizionali",
      xMid,
      xTax,
      yLocal,
      hLocal,
      yLocal,
      hLocal
    ),
    makeLink(
      "imponibile-net",
      "imponibile",
      "net",
      netBeforeBenefits,
      breakdownColors.net,
      "Retribuzione",
      xMid,
      xNet,
      yNet,
      hNetBase,
      yNet,
      hNetBase
    ),
  ];

  if (totalBenefits > 0) {
    links.push(
      makeLink(
        "benefits-net",
        "benefits",
        "net",
        totalBenefits,
        breakdownColors.benefit,
        "Benefici",
        xTax,
        xNet,
        yBenefits,
        hBenefits,
        yNet + hNetBase,
        hBenefits
      )
    );
  }

  return { nodes, links, width: W, height: H, ral, scaleMax };
}
