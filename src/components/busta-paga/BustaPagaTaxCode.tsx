"use client";

import { Heading } from "@/components/ui/Heading";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { BUSTA_PAGA_TAX_CODE_ITEMS } from "@/lib/busta-paga-page-data";
import { BUSTA_PAGA_IMAGES } from "@/lib/busta-paga-images";
import styles from "./BustaPagaTaxCode.module.css";

export function BustaPagaTaxCode() {
  return (
    <section id="codice-tributario" className={`section ${styles.section}`}>
      <div className="container">
        <SectionMediaLayout
          image={BUSTA_PAGA_IMAGES.taxCode}
          alt="Codice fiscale e codice tributario in busta paga"
          variant="split-right"
          className={styles.mediaSplit}
          frameClassName={styles.mediaFrame}
          imageClassName={styles.mediaImage}
          fadeDirection="none"
        >
          <div className={styles.content}>
            <span className="section-label">Codice fiscale</span>
            <Heading level={2}>Cos&apos;è Un Codice Tributario e Come Funziona?</Heading>
            <p>
              Il codice fiscale è composto da numeri e lettere utilizzati dagli uffici
              tributari e dai datori di lavoro per determinare l&apos;ammontare delle imposte
              sul reddito da detrarre dallo stipendio di un dipendente. Il tuo codice fiscale
              determina l&apos;ammontare delle imposte sul reddito che il datore di lavoro
              detrae da ogni busta paga, in base alle tue detrazioni fiscali personali, alle
              aliquote fiscali e a eventuali circostanze fiscali particolari applicabili.
            </p>
            <p>
              Il codice fiscale aiuta a calcolare l&apos;importo corretto delle imposte da
              ogni pagamento dello stipendio. Se viene utilizzato un codice errato, i
              dipendenti potrebbero pagare troppe o troppo poche imposte durante l&apos;anno.
              I dipendenti potrebbero anche visualizzare voci relative alle imposte come
              reddito imponibile, IRPEF sul loro stipendio, contributi previdenziali e
              addizionali regionali e comunali.
            </p>
            <ul className={styles.tagList} aria-label="Voci fiscali in busta paga">
              {BUSTA_PAGA_TAX_CODE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </SectionMediaLayout>
      </div>
    </section>
  );
}
