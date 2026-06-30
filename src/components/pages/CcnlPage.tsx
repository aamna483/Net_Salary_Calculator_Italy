import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CcnlPageHero } from "@/components/sections/CcnlPageHero";

const CcnlWhatIs = dynamic(
  () => import("@/components/ccnl/CcnlWhatIs").then((m) => m.CcnlWhatIs),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlSalaryTable = dynamic(
  () => import("@/components/ccnl/CcnlSalaryTable").then((m) => m.CcnlSalaryTable),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlLevels = dynamic(
  () => import("@/components/ccnl/CcnlLevels").then((m) => m.CcnlLevels),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlMetalmeccanico = dynamic(
  () => import("@/components/ccnl/CcnlMetalmeccanico").then((m) => m.CcnlMetalmeccanico),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlMetalmeccanicoWelfare = dynamic(
  () =>
    import("@/components/ccnl/CcnlMetalmeccanicoWelfare").then(
      (m) => m.CcnlMetalmeccanicoWelfare
    ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlSalaryComponents = dynamic(
  () =>
    import("@/components/ccnl/CcnlSalaryComponents").then((m) => m.CcnlSalaryComponents),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlExtraPayments = dynamic(
  () => import("@/components/ccnl/CcnlExtraPayments").then((m) => m.CcnlExtraPayments),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlApprenticeship = dynamic(
  () => import("@/components/ccnl/CcnlApprenticeship").then((m) => m.CcnlApprenticeship),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlComparison = dynamic(
  () => import("@/components/ccnl/CcnlComparison").then((m) => m.CcnlComparison),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlBenefits = dynamic(
  () => import("@/components/ccnl/CcnlBenefits").then((m) => m.CcnlBenefits),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlCalculatorCta = dynamic(
  () => import("@/components/ccnl/CcnlCalculatorCta").then((m) => m.CcnlCalculatorCta),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const CcnlFAQ = dynamic(
  () => import("@/components/ccnl/CcnlFAQ").then((m) => m.CcnlFAQ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

export function CcnlPage() {
  return (
    <>
      <Header />
      <main>
        <CcnlPageHero />
        <CcnlWhatIs />
        <CcnlSalaryTable />
        <CcnlLevels />
        <CcnlMetalmeccanico />
        <CcnlMetalmeccanicoWelfare />
        <CcnlSalaryComponents />
        <CcnlExtraPayments />
        <CcnlApprenticeship />
        <CcnlComparison />
        <CcnlBenefits />
        <CcnlCalculatorCta />
        <CcnlFAQ />
      </main>
      <Footer />
    </>
  );
}
