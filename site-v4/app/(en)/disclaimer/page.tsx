import { LegalPage } from "@/components/pages/LegalPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("disclaimer", "en");

export default function Page() {
  return <LegalPage locale="en" kind="disclaimer" />;
}
