"use client";

import { Heading } from "@/components/ui/Heading";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { ExternalReferencesLine } from "@/components/seo/ExternalReferencesLine";
import { BUSTA_PAGA_PAGE_SLUG } from "@/lib/constants";
import { BUSTA_PAGA_IMAGES } from "@/lib/busta-paga-images";
import styles from "./BustaPagaTaxCode.module.css";

export function BustaPagaTaxCode() {
  return (
    <section id="codice-tributario" className={`section ${styles.section}`}>
      <div className="container">
        <SectionMediaLayout
          image={BUSTA_PAGA_IMAGES.taxCode}
          variant="split-right"
          className={styles.mediaSplit}
          frameClassName={styles.mediaFrame}
          imageClassName={styles.mediaImage}
          fadeDirection="none"
          heading={
            <>
              <span className="section-label">Codice fiscale</span>
              <Heading level={2}>Cos&apos;è Un Codice Tributario e Come Funziona?</Heading>
            </>
          }
        >
          <div className={styles.content}>
            <p>
              Il codice fiscale è composto da numeri e lettere utilizzati dagli uffici
              tributari e dai datori di lavoro per determinare l&apos;ammontare delle imposte
              sul reddito da detrarre dallo stipendio di un dipendente. Il tuo codice fiscale
              determina l&apos;ammontare delle imposte sul reddito che il datore di lavoro
              detrae da ogni busta paga, in base alle tue detrazioni fiscali personali, alle
              aliquote fiscali e a eventuali circostanze fiscali particolari applicabili.
              Il codice fiscale aiuta a calcolare l&apos;importo corretto delle imposte da
              ogni pagamento dello stipendio. Se viene utilizzato un codice errato, i
              dipendenti potrebbero pagare troppe o troppo poche imposte durante l&apos;anno.
            </p>
            <ExternalReferencesLine
              path={BUSTA_PAGA_PAGE_SLUG}
              linkClassName={styles.inlineLink}
              className={styles.externalRefs}
            />
          </div>
        </SectionMediaLayout>
      </div>
    </section>
  );
}
