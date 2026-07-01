import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IrpefPageHero } from "@/components/sections/IrpefPageHero";

const IrpefBrackets2026 = dynamic(
  () => import("@/components/irpef/IrpefBrackets2026").then((m) => m.IrpefBrackets2026),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefResidents = dynamic(
  () => import("@/components/irpef/IrpefResidents").then((m) => m.IrpefResidents),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefNonResidents = dynamic(
  () => import("@/components/irpef/IrpefNonResidents").then((m) => m.IrpefNonResidents),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefBrackets2025 = dynamic(
  () => import("@/components/irpef/IrpefBrackets2025").then((m) => m.IrpefBrackets2025),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const IrpefBrackets2024 = dynamic(
  () => import("@/components/irpef/IrpefBrackets2024").then((m) => m.IrpefBrackets2024),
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
        <IrpefResidents />
        <IrpefNonResidents />
        <IrpefBrackets2026 />
        <IrpefBrackets2025 />
        <IrpefBrackets2024 />
        <IrpefHistorical />
        <IrpefCalculationGuide />
        <IrpefFamilyDeductions />
        <IrpefTaxTypes />
        <IrpefFAQ />
      </main>
      <Footer />
    </>
  );
}
