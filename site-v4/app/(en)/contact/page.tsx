import { ContactPage } from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("contact", "en");

export default function Page() {
  return <ContactPage locale="en" />;
}
