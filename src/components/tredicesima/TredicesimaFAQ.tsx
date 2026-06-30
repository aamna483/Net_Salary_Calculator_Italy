import { FaqSection } from "@/components/sections/FaqSection";
import { TREDICESIMA_FAQ_ITEMS } from "@/lib/tredicesima-page-data";

export function TredicesimaFAQ() {
  return <FaqSection items={TREDICESIMA_FAQ_ITEMS} title="FAQ" />;
}
