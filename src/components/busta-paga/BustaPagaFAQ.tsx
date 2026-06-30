import { FaqSection } from "@/components/sections/FaqSection";
import { BUSTA_PAGA_FAQ_ITEMS } from "@/lib/busta-paga-page-data";

export function BustaPagaFAQ() {
  return <FaqSection items={BUSTA_PAGA_FAQ_ITEMS} />;
}
