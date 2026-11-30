import { LegalPage } from "@/components/pages/LegalPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("disclaimer", "vi");

export default function Page() {
  return <LegalPage locale="vi" kind="disclaimer" />;
}
