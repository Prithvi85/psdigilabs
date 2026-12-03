import { ServiceDetailPage } from "@/components/services/service-detail-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Native Android App Development (Kotlin & Jetpack Compose)",
  description:
    "Scope and build a native Android app in India with Kotlin and Jetpack Compose, clean mobile UI/UX, secure REST API integrations, and Play Store release support.",
  path: "/services/android-app-development",
});

export default function AndroidDevelopmentPage() {
  return <ServiceDetailPage slug="android-app-development" />;
}