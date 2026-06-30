"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { BUSTA_PAGA_REQUIRED_SECTIONS } from "@/lib/busta-paga-page-data";
import styles from "./BustaPagaRequiredInfo.module.css";

export function BustaPagaRequiredInfo() {
  return (
    <section id="informazioni-busta-paga" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Contenuti obbligatori</span>
          <Heading level={2}>Quali Informazioni Deve Contenere Una Busta Paga?</Heading>
          <p>
            Il termine &quot;piano di emergenza per le buste paga&quot; si riferisce alle
            procedure che i datori di lavoro adottano per garantire che i dipendenti vengano
            pagati correttamente anche in caso di interruzioni del servizio di pagamento o
            guasti imprevisti del sistema. La procedura esatta varia a seconda del datore di
            lavoro e del paese.
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {BUSTA_PAGA_REQUIRED_SECTIONS.map((item, index) => (
            <FadeIn key={item.number} delay={0.04 * index}>
              <article className={styles.card}>
                <span className={styles.number}>{item.number}</span>
                <h3>{toHeadingCase(item.title)}</h3>
                <p>{item.text}</p>
                {"bullets" in item && item.bullets ? (
                  <ul className={styles.bullets}>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {"footer" in item && item.footer ? (
                  <p className={styles.footer}>{item.footer}</p>
                ) : null}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
