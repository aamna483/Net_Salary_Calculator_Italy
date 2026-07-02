import { permanentRedirect } from "next/navigation";
import { TERMS_PAGE_SLUG } from "@/lib/constants";

export default function TermsRedirectPage() {
  permanentRedirect(TERMS_PAGE_SLUG);
}
