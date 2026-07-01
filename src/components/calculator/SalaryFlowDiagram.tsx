"use client";

import { useMemo, useState } from "react";
import { BAR_W, buildSalaryFlowLayout, ribbonPath } from "@/lib/salary-flow-layout";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { SalaryBreakdown } from "@/lib/salary-calculator";
import styles from "./SalaryFlowDiagram.module.css";

type SalaryFlowDiagramProps = {
  breakdown: SalaryBreakdown;
};

type HoverState = {
  id: string;
  label: string;
  value: number;
  pct: number;
  x: number;
  y: number;
} | null;

const PAD_TOP = 64;
const FLOW_H = 300;
const MIN_BAR = 12;
const MIN_LABEL_HEIGHT = 22;

export function SalaryFlowDiagram({ breakdown }: SalaryFlowDiagramProps) {
  const layout = useMemo(() => buildSalaryFlowLayout(breakdown), [breakdown]);
  const [hover, setHover] = useState<HoverState>(null);

  const nodeById = useMemo(
    () => new Map(layout.nodes.map((node) => [node.id, node])),
    [layout.nodes]
  );

  const showTip = (id: string, label: string, value: number, x: number, y: number) => {
    setHover({
      id,
      label,
      value,
      pct: layout.scaleMax > 0 ? value / layout.scaleMax : 0,
      x,
      y,
    });
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.canvas}>
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className={styles.svg}
          role="img"
          aria-label="Diagramma di flusso dal lordo al netto"
        >
          <defs>
            {layout.links.map((link) => (
              <linearGradient
                key={`grad-${link.id}`}
                id={`flow-grad-${link.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor={link.color} stopOpacity="0.78" />
                <stop offset="100%" stopColor={link.color} stopOpacity="0.95" />
              </linearGradient>
            ))}
          </defs>

          <rect
            x={0}
            y={PAD_TOP - 16}
            width={layout.width}
            height={FLOW_H + 32}
            rx={18}
            className={styles.flowBackdrop}
          />

          {layout.links.map((link, index) => {
            const from = nodeById.get(link.from);
            const to = nodeById.get(link.to);
            if (!from || !to) return null;

            const x0 = from.x + BAR_W;
            const x1 = to.x;
            const sourceHeight = Math.max(link.sourceHeight, 3);
            const targetHeight = Math.max(link.targetHeight, 3);
            const path = ribbonPath(
              x0,
              link.sourceY,
              sourceHeight,
              x1,
              link.targetY,
              targetHeight
            );
            const showLabel =
              link.value > 0 &&
              Math.max(link.sourceHeight, link.targetHeight) >= MIN_LABEL_HEIGHT;

            return (
              <g key={link.id}>
                <path
                  d={path}
                  fill={`url(#flow-grad-${link.id})`}
                  className={styles.link}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onMouseEnter={() =>
                    showTip(
                      link.id,
                      link.shortLabel,
                      link.value,
                      link.labelX,
                      link.labelY
                    )
                  }
                  onMouseLeave={() => setHover(null)}
                />
                {showLabel && (
                  <text
                    x={link.labelX}
                    y={link.labelY}
                    className={styles.linkLabel}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    pointerEvents="none"
                  >
                    {link.shortLabel}: {formatCurrency(link.value, { compact: true })}
                  </text>
                )}
              </g>
            );
          })}

          {layout.nodes.map((node, index) => {
            const barHeight = Math.max(node.height, MIN_BAR);
            const labelX =
              node.id === "ral"
                ? node.x - 14
                : node.id === "net"
                  ? node.x + BAR_W + 14
                  : node.x + BAR_W / 2;
            const labelAnchor =
              node.id === "ral" ? "end" : node.id === "net" ? "start" : "middle";

            return (
              <g
                key={node.id}
                className={styles.nodeGroup}
                style={{ animationDelay: `${index * 0.04}s` }}
                onMouseEnter={() => showTip(node.id, node.label, node.value, node.x, node.y)}
                onMouseLeave={() => setHover(null)}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={BAR_W}
                  height={barHeight}
                  rx={9}
                  fill={node.color}
                  className={styles.nodeBar}
                />
                <text
                  x={labelX}
                  y={node.y - 12}
                  className={styles.nodeLabel}
                  textAnchor={labelAnchor}
                >
                  {node.shortLabel}: {formatCurrency(node.value, { compact: true })}
                </text>
              </g>
            );
          })}
        </svg>

        {hover && (
          <div
            className={styles.tooltip}
            style={{
              left: `${(hover.x / layout.width) * 100}%`,
              top: `${(hover.y / layout.height) * 100}%`,
            }}
          >
            <strong>{hover.label}</strong>
            <span>{formatCurrency(hover.value)}</span>
            <span className={styles.tooltipPct}>
              {formatPercent(hover.pct)} del flusso massimo
            </span>
          </div>
        )}
      </div>

      <div className={styles.steps}>
        <div className={styles.step}>
          <span className={styles.stepNum}>1</span>
          <p>
            Dalla <strong>RAL</strong> si detrae l&apos;<strong>INPS</strong> per ottenere
            l&apos;<strong>imponibile</strong> IRPEF.
          </p>
        </div>
        <div className={styles.step}>
          <span className={styles.stepNum}>2</span>
          <p>
            Su imponibile gravano <strong>IRPEF</strong> e <strong>addizionali</strong>; il residuo
            è la retribuzione netta
            {breakdown.totalBenefits > 0 ? " (+ benefici fiscali)" : ""}.
          </p>
        </div>
      </div>
    </div>
  );
}
