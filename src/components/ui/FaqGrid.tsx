"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import type { AccordionItem } from "@/components/ui/Accordion";
import { toHeadingCase } from "@/lib/heading-case";
import styles from "@/components/sections/FAQ.module.css";

function FaqChevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FaqCardArticle({
  item,
  isOpen,
  isHovered = false,
  index,
  onToggle,
  onHoverEnter,
  onHoverLeave,
}: {
  item: AccordionItem;
  isOpen: boolean;
  isHovered?: boolean;
  index: number;
  onToggle?: () => void;
  onHoverEnter?: () => void;
  onHoverLeave?: () => void;
}) {
  return (
    <article
      className={`${styles.faqCard} ${isOpen ? styles.faqCardOpen : ""} ${isHovered && !isOpen ? styles.faqCardHover : ""}`}
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
    >
      <h3 className={styles.faqQuestion}>
        <button
          type="button"
          className={styles.faqTrigger}
          onClick={onToggle}
          aria-expanded={isOpen}
          id={`faq-trigger-${index}`}
          tabIndex={onToggle ? undefined : -1}
        >
          <span className={styles.faqQuestionText}>{toHeadingCase(item.question)}</span>
          <span className={styles.chevronWrap}>
            <FaqChevron open={isOpen} />
          </span>
        </button>
      </h3>
      <div
        className={`${styles.faqContentWrapper} ${isOpen ? styles.faqContentOpen : ""}`}
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-trigger-${index}`}
        aria-hidden={!isOpen}
        inert={isOpen ? undefined : true}
      >
        <div className={styles.faqContent}>
          <p>{item.answer}</p>
        </div>
      </div>
    </article>
  );
}

function FaqMeasureLayer({
  measureRef,
  columns,
  items,
}: {
  measureRef: RefObject<HTMLDivElement | null>;
  columns: readonly [readonly AccordionItem[], readonly AccordionItem[]];
  items: readonly AccordionItem[];
}) {
  return (
    <div ref={measureRef} className={styles.faqMeasure} aria-hidden>
      <div className={styles.faqMeasureDesktop}>
        {columns.map((columnItems, columnIndex) => (
          <div key={columnIndex} className={styles.faqMeasureColumn}>
            {columnItems.map((_, openRow) => (
              <div key={openRow} className={styles.faqMeasureScenario} data-faq-scenario>
                {columnItems.map((item, rowIndex) => {
                  const index = columnIndex === 0 ? rowIndex * 2 : rowIndex * 2 + 1;
                  return (
                    <FaqCardArticle
                      key={item.question}
                      item={item}
                      index={index}
                      isOpen={rowIndex === openRow}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.faqMeasureMobile}>
        {items.map((_, openIndex) => (
          <div key={openIndex} className={styles.faqMeasureScenario} data-faq-scenario>
            {items.map((item, index) => (
              <FaqCardArticle
                key={item.question}
                item={item}
                index={index}
                isOpen={index === openIndex}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function useFaqReservedHeights(
  measureRef: RefObject<HTMLDivElement | null>,
  itemCount: number,
): { desktop: number; mobile: number; columnMins: [number, number] } {
  const [heights, setHeights] = useState({
    desktop: 0,
    mobile: 0,
    columnMins: [0, 0] as [number, number],
  });

  useLayoutEffect(() => {
    const root = measureRef.current;
    if (!root) return;

    const measure = () => {
      const desktopRoot = root.querySelector(`.${styles.faqMeasureDesktop}`);
      const mobileRoot = root.querySelector(`.${styles.faqMeasureMobile}`);
      if (!desktopRoot || !mobileRoot) return;

      const columnMins: [number, number] = [0, 0];
      const measureColumns = desktopRoot.querySelectorAll(`.${styles.faqMeasureColumn}`);

      measureColumns.forEach((column, columnIndex) => {
        const scenarios = column.querySelectorAll("[data-faq-scenario]");
        scenarios.forEach((scenario) => {
          columnMins[columnIndex] = Math.max(
            columnMins[columnIndex],
            scenario.getBoundingClientRect().height,
          );
        });
      });

      let mobileMax = 0;
      mobileRoot.querySelectorAll("[data-faq-scenario]").forEach((scenario) => {
        mobileMax = Math.max(mobileMax, scenario.getBoundingClientRect().height);
      });

      const desktopMax = Math.max(columnMins[0], columnMins[1], 0);

      setHeights((current) => {
        if (
          current.desktop === desktopMax &&
          current.mobile === mobileMax &&
          current.columnMins[0] === columnMins[0] &&
          current.columnMins[1] === columnMins[1]
        ) {
          return current;
        }

        return {
          desktop: desktopMax,
          mobile: mobileMax,
          columnMins,
        };
      });
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(root);

    return () => observer.disconnect();
  }, [measureRef, itemCount]);

  return heights;
}

export function FaqGrid({ items }: { items: readonly AccordionItem[] }) {
  const measureRef = useRef<HTMLDivElement>(null);
  const { desktop, mobile, columnMins } = useFaqReservedHeights(measureRef, items.length);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const columns = [
    items.filter((_, index) => index % 2 === 0),
    items.filter((_, index) => index % 2 === 1),
  ] as const;

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className={styles.faqGridWrap}>
      <FaqMeasureLayer measureRef={measureRef} columns={columns} items={items} />

      <div
        className={styles.faqColumns}
        style={
          {
            "--faq-grid-min-desktop": desktop ? `${desktop}px` : undefined,
            "--faq-grid-min-mobile": mobile ? `${mobile}px` : undefined,
          } as CSSProperties
        }
      >
        {columns.map((columnItems, columnIndex) => (
          <div
            key={columnIndex}
            className={styles.faqColumn}
            style={
              columnMins[columnIndex]
                ? ({ "--faq-column-min": `${columnMins[columnIndex]}px` } as CSSProperties)
                : undefined
            }
          >
            {columnItems.map((item, rowIndex) => {
              const index = columnIndex === 0 ? rowIndex * 2 : rowIndex * 2 + 1;
              const isOpen = openIndex === index;
              const isHovered = hoverIndex === index;

              return (
                <FadeIn
                  key={item.question}
                  delay={index * 0.03}
                  direction="none"
                  className={styles.faqGridItem}
                >
                  <FaqCardArticle
                    item={item}
                    index={index}
                    isOpen={isOpen}
                    isHovered={isHovered}
                    onToggle={() => handleToggle(index)}
                    onHoverEnter={() => setHoverIndex(index)}
                    onHoverLeave={() => setHoverIndex(null)}
                  />
                </FadeIn>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
