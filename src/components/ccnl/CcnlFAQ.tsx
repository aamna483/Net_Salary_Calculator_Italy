import { FaqSection } from "@/components/sections/FaqSection";
import { CCNL_FAQ_ITEMS } from "@/lib/ccnl-page-data";

export function CcnlFAQ() {
  return <FaqSection items={CCNL_FAQ_ITEMS} />;
}
