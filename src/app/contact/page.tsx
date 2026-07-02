import { permanentRedirect } from "next/navigation";
import { CONTACT_PAGE_SLUG } from "@/lib/constants";

export default function ContactRedirectPage() {
  permanentRedirect(CONTACT_PAGE_SLUG);
}
