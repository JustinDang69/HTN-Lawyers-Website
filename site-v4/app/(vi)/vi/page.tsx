import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("home", "vi");

export default function Page() {
  return <HomePage locale="vi" />;
}
