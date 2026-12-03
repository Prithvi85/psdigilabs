import { ServiceDetailPage } from "@/components/services/service-detail-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Custom Next.js & React Website Development in India",
  description:
    "Plan and build a fast, SEO-ready custom Next.js website, React web application, or headless CMS platform around your users, integrations, and business goals.",
  path: "/services/website-development",
});

export default function WebsiteDevelopmentPage() {
  return <ServiceDetailPage slug="website-development" />;
}