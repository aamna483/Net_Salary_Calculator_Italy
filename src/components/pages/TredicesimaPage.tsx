import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TredicesimaPageHero } from "@/components/sections/TredicesimaPageHero";

const TredicesimaEligibility = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaEligibility").then(
      (m) => m.TredicesimaEligibility
    ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaCalculation = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaCalculation").then(
      (m) => m.TredicesimaCalculation
    ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaExamples = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaExamples").then((m) => m.TredicesimaExamples),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaPartialYear = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaPartialYear").then(
      (m) => m.TredicesimaPartialYear
    ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaFactors = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaFactors").then((m) => m.TredicesimaFactors),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaQuattordicesima = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaQuattordicesima").then(
      (m) => m.TredicesimaQuattordicesima
    ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaTfr = dynamic(
  () => import("@/components/tredicesima/TredicesimaTfr").then((m) => m.TredicesimaTfr),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaTaxation = dynamic(
  () =>
    import("@/components/tredicesima/TredicesimaTaxation").then((m) => m.TredicesimaTaxation),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

const TredicesimaFAQ = dynamic(
  () => import("@/components/tredicesima/TredicesimaFAQ").then((m) => m.TredicesimaFAQ),
  { loading: () => <div className="section-skeleton section-skeleton--short" aria-hidden /> }
);

export function TredicesimaPage() {
  return (
    <>
      <Header />
      <main>
        <TredicesimaPageHero />
        <TredicesimaEligibility />
        <TredicesimaCalculation />
        <TredicesimaExamples />
        <TredicesimaPartialYear />
        <TredicesimaFactors />
        <TredicesimaQuattordicesima />
        <TredicesimaTfr />
        <TredicesimaTaxation />
        <TredicesimaFAQ />
      </main>
      <Footer />
    </>
  );
}
