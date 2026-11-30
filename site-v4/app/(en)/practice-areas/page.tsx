import { PracticeAreasPage } from "@/components/pages/PracticeAreasPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("practiceAreas", "en");

export default function Page() {
  return <PracticeAreasPage locale="en" />;
}
