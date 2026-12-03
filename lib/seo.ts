import type { Metadata } from "next";
import { getKeywordsForPath } from "@/data/seo-keywords";

export const SITE_URL = "https://www.psdigilabs.in";
export const SOCIAL_IMAGE = `${SITE_URL}/images/branding/psdigilabs-social.jpg`;

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  image,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
}): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const brandedTitle = `${title} | PSDigiLabs`;
  const resolvedKeywords = getKeywordsForPath(path, keywords);
  const ogImage = image ? new URL(image, SITE_URL).toString() : SOCIAL_IMAGE;

  return {
    title,
    description,
    keywords: resolvedKeywords.length > 0 ? resolvedKeywords : undefined,
    alternates: { canonical: url },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: "PSDigiLabs",
      locale: "en_IN",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — PSDigiLabs`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [ogImage],
    },
  };
}

export function createFaqSchema(faqs: readonly (readonly [string, string])[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function createBreadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}
