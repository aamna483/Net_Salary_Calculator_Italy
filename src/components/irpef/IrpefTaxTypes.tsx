"use client";

import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Landmark,
  MapPin,
  Percent,
  Receipt,
  Users,
} from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_TAX_TYPES } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefTaxTypes.module.css";

const ICON_MAP: Record<(typeof IRPEF_TAX_TYPES)[number]["icon"], LucideIcon> = {
  map: MapPin,
  building: Building2,
  percent: Percent,
  receipt: Receipt,
  landmark: Landmark,
  users: Users,
};

export function IrpefTaxTypes() {
  return (
    <section id="tipologie-tasse" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={IRPEF_IMAGES.taxTypes}
        alt="Tipologie di tasse in Italia"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <IrpefSectionHeader
            label="Panoramica Fiscale"
            title="Tipologie Di Tasse in Italia"
            description="In Italia, le imposte si applicano a persone fisiche, imprenditori e investitori. Le principali tipologie di imposte in Italia sono le seguenti:"
          />

          <div className={styles.grid}>
          {IRPEF_TAX_TYPES.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <FadeIn key={item.title} delay={0.05 * i} className={styles.gridItem}>
                <article className={`${pageStyles.contentPanel} ${styles.card}`}>
                  <div className={styles.cardHead}>
                    <div className={styles.cardIcon} aria-hidden>
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <h3>{toHeadingCase(item.title)}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              </FadeIn>
            );
          })}
          </div>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
