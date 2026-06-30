import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BustaPagaPageHero } from "@/components/sections/BustaPagaPageHero";

const BustaPagaWhatIs = dynamic(
  () => import("@/components/busta-paga/BustaPagaWhatIs").then((m) => m.BustaPagaWhatIs),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const BustaPagaRequiredInfo = dynamic(
  () =>
    import("@/components/busta-paga/BustaPagaRequiredInfo").then((m) => m.BustaPagaRequiredInfo),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const BustaPagaTaxCode = dynamic(
  () => import("@/components/busta-paga/BustaPagaTaxCode").then((m) => m.BustaPagaTaxCode),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const BustaPagaTerms = dynamic(
  () => import("@/components/busta-paga/BustaPagaTerms").then((m) => m.BustaPagaTerms),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const BustaPagaFAQ = dynamic(
  () => import("@/components/busta-paga/BustaPagaFAQ").then((m) => m.BustaPagaFAQ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

export function BustaPagaPage() {
  return (
    <>
      <Header />
      <main>
        <BustaPagaPageHero />
        <BustaPagaWhatIs />
        <BustaPagaRequiredInfo />
        <BustaPagaTaxCode />
        <BustaPagaTerms />
        <BustaPagaFAQ />
      </main>
      <Footer />
    </>
  );
}
