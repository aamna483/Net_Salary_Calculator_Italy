import { FaqSection } from "@/components/sections/FaqSection";
import { FAQ_ITEMS } from "@/lib/faq-data";

export function FAQSection() {
  return <FaqSection items={FAQ_ITEMS} />;
}
