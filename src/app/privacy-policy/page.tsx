import { permanentRedirect } from "next/navigation";
import { PRIVACY_PAGE_SLUG } from "@/lib/constants";

export default function PrivacyPolicyRedirectPage() {
  permanentRedirect(PRIVACY_PAGE_SLUG);
}
