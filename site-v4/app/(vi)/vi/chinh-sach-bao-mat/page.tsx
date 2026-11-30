import { LegalPage } from "@/components/pages/LegalPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("privacy", "vi");

export default function Page() {
  return <LegalPage locale="vi" kind="privacy" />;
}
