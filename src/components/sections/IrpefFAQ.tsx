import { FaqSection } from "@/components/sections/FaqSection";
import { IRPEF_FAQ_ITEMS } from "@/lib/irpef-faq-data";

export function IrpefFAQ() {
  return <FaqSection items={IRPEF_FAQ_ITEMS} title="FAQ" />;
}
