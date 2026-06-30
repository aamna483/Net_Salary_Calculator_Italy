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
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_TAX_TYPES } from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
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
      <div className="container">
        <IrpefSectionHeader
          label="Panoramica Fiscale"
          title="Tipologie Di Tasse In Italia"
          description="Oltre agli scaglioni IRPEF, persone fisiche e imprese in Italia sono soggette a diverse imposte dirette e indirette che incidono sul reddito e sul patrimonio."
        />

        <div className={styles.grid}>
          {IRPEF_TAX_TYPES.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <FadeIn key={item.title} delay={0.05 * i} className={styles.gridItem}>
                <article className={`${styles.card} ${i < 2 ? styles.cardAccent : ""}`}>
                  <div className={styles.cardIcon} aria-hidden>
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3>{toHeadingCase(item.title)}</h3>
                  <p>{item.text}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
