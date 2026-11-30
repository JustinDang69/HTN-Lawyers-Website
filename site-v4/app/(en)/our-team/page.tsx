import { TeamPage } from "@/components/pages/TeamPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("team", "en");

export default function Page() {
  return <TeamPage locale="en" />;
}
