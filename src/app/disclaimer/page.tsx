import { permanentRedirect } from "next/navigation";
import { DISCLAIMER_PAGE_SLUG } from "@/lib/constants";

export default function DisclaimerRedirectPage() {
  permanentRedirect(DISCLAIMER_PAGE_SLUG);
}
