import { permanentRedirect } from "next/navigation";
import { ABOUT_PAGE_SLUG } from "@/lib/constants";

export default function AboutUsRedirectPage() {
  permanentRedirect(ABOUT_PAGE_SLUG);
}
