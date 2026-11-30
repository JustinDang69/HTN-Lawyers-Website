import { ServicesPage } from "@/components/pages/ServicesPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("services", "en");

export default function Page() {
  return <ServicesPage locale="en" />;
}
