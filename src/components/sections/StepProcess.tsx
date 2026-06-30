"use client";

import { type ReactNode, useState, type CSSProperties } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import {
  STEP_DESKTOP_BOTTOM,
  STEP_DESKTOP_TOP,
  STEP_HIGHLIGHT_INDEX,
  STEP_PROCESS_ITEMS,
  type StepProcessItem,
} from "@/lib/step-process-data";
import styles from "./StepProcess.module.css";

const STEP_BG = [
  "#d4f5e8",
  "#0e9f6e",
  "#a7f0d0",
  "#7eecc0",
  "#4fd9a8",
  "#0b7a5e",
] as const;

const SPOKE_TARGETS = [
  { x: 16.67, y: 20 },
  { x: 50, y: 16 },
  { x: 83.33, y: 20 },
  { x: 16.67, y: 80 },
  { x: 50, y: 84 },
  { x: 83.33, y: 80 },
] as const;

function HubSpokes({ activeIndex }: { activeIndex: number | null }) {
  const order = [...STEP_DESKTOP_TOP, ...STEP_DESKTOP_BOTTOM];

  return (
    <svg className={styles.hubSpokes} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {order.map((itemIndex, spokeIndex) => {
        const target = SPOKE_TARGETS[spokeIndex];
        const isActive =
          activeIndex === itemIndex || (activeIndex === null && itemIndex === STEP_HIGHLIGHT_INDEX);

        return (
          <line
            key={itemIndex}
            className={`${styles.spokeLine} ${isActive ? styles.spokeLineActive : ""}`}
            x1="50"
            y1="50"
            x2={target.x}
            y2={target.y}
          />
        );
      })}
      <circle className={styles.hubSpokeRing} cx="50" cy="50" r="11.5" />
    </svg>
  );
}

function DesktopStepCard({
  item,
  index,
  highlighted,
  isHovered,
  onHover,
  delay,
  slotClassName,
}: {
  item: StepProcessItem;
  index: number;
  highlighted: boolean;
  isHovered: boolean;
  onHover: (index: number | null) => void;
  delay: number;
  slotClassName?: string;
}) {
  const Icon = item.icon;
  const isActive = highlighted || isHovered;

  return (
    <FadeIn delay={delay} direction="none" className={`${styles.gridItem} ${slotClassName ?? ""}`}>
      <div
        className={styles.gridItemInner}
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
      >
        <article
          className={`${styles.stepCard} ${highlighted ? styles.stepCardHighlighted : ""} ${isHovered ? styles.stepCardHovered : ""}`}
        >
          <span className={styles.stepBadge}>{index + 1}</span>
          <div
            className={`${styles.iconShape} ${highlighted ? styles.iconShapeHighlighted : ""}`}
            style={{ "--step-bg": STEP_BG[index] } as CSSProperties}
          >
            <Icon className="h-7 w-7 shrink-0" strokeWidth={1.75} aria-hidden />
          </div>
          <span className={`${styles.stepConnector} ${isActive ? styles.stepConnectorActive : ""}`} aria-hidden />
          <div className={styles.stepCopy}>
            <h3>{toHeadingCase(item.title)}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      </div>
    </FadeIn>
  );
}

function DesktopRow({
  order,
  items,
  highlightIndex,
  hoverIndex,
  onHover,
  delayOffset,
  row,
}: {
  order: readonly number[];
  items: StepProcessItem[];
  highlightIndex: number;
  hoverIndex: number | null;
  onHover: (index: number | null) => void;
  delayOffset: number;
  row: "top" | "bottom";
}) {
  return (
    <div className={`${styles.stepsRow} ${row === "bottom" ? styles.stepsRowBottom : styles.stepsRowTop}`}>
      {order.map((itemIndex, position) => (
        <DesktopStepCard
          key={items[itemIndex].title}
          item={items[itemIndex]}
          index={itemIndex}
          highlighted={itemIndex === highlightIndex}
          isHovered={hoverIndex === itemIndex}
          onHover={onHover}
          delay={delayOffset + position * 0.07}
          slotClassName={
            row === "bottom" && position === 1
              ? styles.gridItemCenterBottom
              : row === "top" && position === 1
                ? styles.gridItemCenterTop
                : undefined
          }
        />
      ))}
    </div>
  );
}

function MobileStep({
  item,
  index,
  highlighted,
  isLast,
}: {
  item: StepProcessItem;
  index: number;
  highlighted: boolean;
  isLast: boolean;
}) {
  return (
    <FadeIn delay={index * 0.06} className={styles.mobileStep}>
      {!isLast && <span className={styles.mobileLine} aria-hidden />}
      <div className={styles.mobileIconWrap}>
        <span className={styles.mobileStepBadge}>{index + 1}</span>
        <div
          className={`${styles.mobileShape} ${highlighted ? styles.mobileShapeHighlighted : ""}`}
          style={{ "--step-bg": STEP_BG[index] } as CSSProperties}
        >
          <item.icon className="h-7 w-7 shrink-0" strokeWidth={1.75} aria-hidden />
        </div>
      </div>
      <div className={styles.mobileCopy}>
        <h3>{toHeadingCase(item.title)}</h3>
        <p>{item.description}</p>
      </div>
    </FadeIn>
  );
}

interface StepProcessProps {
  items?: StepProcessItem[];
  highlightIndex?: number;
  hub?: ReactNode;
}

export function StepProcess({
  items = STEP_PROCESS_ITEMS,
  highlightIndex = STEP_HIGHLIGHT_INDEX,
  hub,
}: StepProcessProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const activeSpokeIndex = hoverIndex ?? highlightIndex;

  return (
    <>
      <div className={styles.desktopLayout} aria-label="Passaggi del calcolatore">
        <HubSpokes activeIndex={activeSpokeIndex} />
        <DesktopRow
          order={STEP_DESKTOP_TOP}
          items={items}
          highlightIndex={highlightIndex}
          hoverIndex={hoverIndex}
          onHover={setHoverIndex}
          delayOffset={0}
          row="top"
        />
        {hub ? <div className={styles.hubSlot}>{hub}</div> : null}
        <DesktopRow
          order={STEP_DESKTOP_BOTTOM}
          items={items}
          highlightIndex={highlightIndex}
          hoverIndex={hoverIndex}
          onHover={setHoverIndex}
          delayOffset={0.24}
          row="bottom"
        />
      </div>

      <div className={styles.mobileList}>
        {hub ? <div className={styles.mobileHub}>{hub}</div> : null}
        {items.map((item, index) => (
          <MobileStep
            key={item.title}
            item={item}
            index={index}
            highlighted={index === highlightIndex}
            isLast={index === items.length - 1}
          />
        ))}
      </div>
    </>
  );
}
