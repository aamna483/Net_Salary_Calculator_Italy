"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import type { AccordionItem } from "@/components/ui/Accordion";
import { FaqGrid } from "@/components/ui/FaqGrid";
import { formatFaqQuestion, toHeadingCase } from "@/lib/heading-case";
import { FAQ_SECTION_TITLE } from "@/lib/faq-data";
import styles from "./FAQ.module.css";

type FaqSectionProps = {
  items: readonly AccordionItem[];
  id?: string;
  title?: string;
};

export function FaqSection({
  items,
  id = "faq",
  title = FAQ_SECTION_TITLE,
}: FaqSectionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: formatFaqQuestion(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id={id} className={`section ${styles.section}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <FadeIn className={styles.header}>
          <h2>{toHeadingCase(title)}</h2>
        </FadeIn>
        <FaqGrid items={items} />
      </div>
    </section>
  );
}
