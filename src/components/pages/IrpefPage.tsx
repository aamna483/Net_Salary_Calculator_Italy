import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IrpefPageHero } from "@/components/sections/IrpefPageHero";

const IrpefBrackets2026 = dynamic(
  () => import("@/components/irpef/IrpefBrackets2026").then((m) => m.IrpefBrackets2026),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefResidency = dynamic(
  () => import("@/components/irpef/IrpefResidency").then((m) => m.IrpefResidency),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefYearComparison = dynamic(
  () => import("@/components/irpef/IrpefYearComparison").then((m) => m.IrpefYearComparison),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefHistorical = dynamic(
  () => import("@/components/irpef/IrpefHistorical").then((m) => m.IrpefHistorical),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefCalculationGuide = dynamic(
  () => import("@/components/irpef/IrpefCalculationGuide").then((m) => m.IrpefCalculationGuide),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefFamilyDeductions = dynamic(
  () => import("@/components/irpef/IrpefFamilyDeductions").then((m) => m.IrpefFamilyDeductions),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefTaxTypes = dynamic(
  () => import("@/components/irpef/IrpefTaxTypes").then((m) => m.IrpefTaxTypes),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefReformsCta = dynamic(
  () => import("@/components/irpef/IrpefReformsCta").then((m) => m.IrpefReformsCta),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefFAQ = dynamic(
  () => import("@/components/sections/IrpefFAQ").then((m) => m.IrpefFAQ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

export function IrpefPage() {
  return (
    <>
      <Header />
      <main>
        <IrpefPageHero />
        <IrpefBrackets2026 />
        <IrpefResidency />
        <IrpefYearComparison />
        <IrpefHistorical />
        <IrpefCalculationGuide />
        <IrpefFamilyDeductions />
        <IrpefTaxTypes />
        <IrpefReformsCta />
        <IrpefFAQ />
      </main>
      <Footer />
    </>
  );
}
