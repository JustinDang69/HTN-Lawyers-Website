import { ServicesPage } from "@/components/pages/ServicesPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("services", "vi");

export default function Page() {
  return <ServicesPage locale="vi" />;
}
