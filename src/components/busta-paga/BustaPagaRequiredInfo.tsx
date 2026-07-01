"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { toHeadingCase } from "@/lib/heading-case";
import { BUSTA_PAGA_REQUIRED_SECTIONS } from "@/lib/busta-paga-page-data";
import { BUSTA_PAGA_IMAGES } from "@/lib/busta-paga-images";
import styles from "./BustaPagaRequiredInfo.module.css";

const CARD_VARIANTS = 5;

export function BustaPagaRequiredInfo() {
  return (
    <section id="informazioni-busta-paga" className={`section ${styles.section}`}>
      <div className={styles.backdrop} aria-hidden />
      <SectionMediaLayout
        image={BUSTA_PAGA_IMAGES.requiredInfo}
        alt="Sezioni obbligatorie della busta paga"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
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
              <article
                className={styles.card}
                data-variant={String(index % CARD_VARIANTS)}
              >
                <div className={styles.cardArt} aria-hidden>
                  <span className={styles.shapeA} />
                  <span className={styles.shapeB} />
                  <span className={styles.shapeC} />
                </div>

                <div className={styles.cardTop}>
                  <span className={styles.number}>{item.number}</span>
                  <h3>{toHeadingCase(item.title)}</h3>
                </div>

                <div className={styles.cardBody}>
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
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
