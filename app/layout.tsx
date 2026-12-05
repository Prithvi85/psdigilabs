import Script from "next/script";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./brand.css";
import { Assistant } from "@/components/chatbot/assistant";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import { Icon } from "@/components/ui/icon";
import { allStudioKeywords } from "@/data/seo-keywords";
import { contactInstagramUrl, contactLinkedInUrl, contactWhatsAppUrl } from "@/lib/site-contact";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap" });

const siteUrl = "https://www.psdigilabs.in";
const defaultTitle = "Website Development Company in India | PSDigiLabs";
const defaultDescription =
  "PSDigiLabs is a web development company in India building fast Next.js websites, custom Android apps, automated testing suites, and workflow automation.";
const socialImage = `${siteUrl}/images/branding/psdigilabs-social.jpg`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "PSDigiLabs",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/images/branding/logo.png`,
      description: defaultDescription,
      sameAs: [contactLinkedInUrl, contactInstagramUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "PSDigiLabs",
      description: defaultDescription,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "PSDigiLabs",
      url: `${siteUrl}/`,
      image: socialImage,
      description: defaultDescription,
      provider: { "@id": `${siteUrl}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "4A, Gopal Ghosh Lane, beside 25 Pally Park, near St. Thomas School, Kidderpore",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        postalCode: "700023",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Kolkata" },
        { "@type": "Country", name: "India" },
        "International",
      ],
      serviceType: [
        "Website development",
        "Custom Next.js web application development",
        "Android application development",
        "Kotlin and Jetpack Compose mobile development",
        "Manual software testing",
        "Automated QA and API testing",
        "Workflow automation",
        "UI/UX design sprint",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Kotlin",
        "Jetpack Compose",
        "Selenium",
        "API Testing",
        "Workflow Automation",
        "Make",
        "Activepieces",
        "Figma UI/UX Design",
        "Technical SEO",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PSDigiLabs Engineering & Design Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Website & Next.js Development", url: `${siteUrl}/services/website-development` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Native Android App Development", url: `${siteUrl}/services/android-app-development` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software Testing & Quality Engineering", url: `${siteUrl}/services/quality-engineering` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Workflow Automation", url: `${siteUrl}/services/workflow-automation` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Figma UI/UX Design Sprint & Digital Brand Kit", url: `${siteUrl}/design` } },
        ],
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | PSDigiLabs",
  },
  description: defaultDescription,
  keywords: allStudioKeywords,
  alternates: { canonical: "/" },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName: "PSDigiLabs",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "PSDigiLabs digital product engineering and website development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [socialImage],
  },
  robots: { index: true, follow: true },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="site-shell studio-shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        {children}
        <Footer />
        <Assistant />
        <WhatsAppWidget />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                if (!document.querySelector('meta[name="psdl-private"]')) {
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                }
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}