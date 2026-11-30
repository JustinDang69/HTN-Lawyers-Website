import { practiceRoute } from "@/components/pages/PracticeDetailPage";

const route = practiceRoute("en");
export const dynamicParams = false;
export const generateStaticParams = route.params;
export const generateMetadata = route.metadata;
export default route.Page;
