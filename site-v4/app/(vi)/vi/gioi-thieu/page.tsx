import { AboutPage } from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("about", "vi");

export default function Page() {
  return <AboutPage locale="vi" />;
}
