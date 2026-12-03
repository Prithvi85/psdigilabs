import { ServiceDetailPage } from "@/components/services/service-detail-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Business Workflow Automation (Make, Activepieces & APIs)",
  description:
    "Connect business tools and eliminate repetitive manual handoffs with Make, Activepieces, webhooks, and custom API workflow automation scoped around your operations.",
  path: "/services/workflow-automation",
});

export default function WorkflowAutomationPage() {
  return <ServiceDetailPage slug="workflow-automation" />;
}