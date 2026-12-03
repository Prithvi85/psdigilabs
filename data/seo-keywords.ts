export type SearchIntent = "commercial" | "transactional" | "informational" | "navigational";

export interface RouteKeywordProfile {
  primaryKeyword: string;
  shortTail: readonly string[];
  longTail: readonly string[];
  intent: SearchIntent;
}

export const seoKeywordProfiles = {
  "/": {
    primaryKeyword: "website development company in India",
    shortTail: [
      "website development company India",
      "web development studio Kolkata",
      "Next.js development agency",
      "Android app development India",
      "software testing services",
      "workflow automation agency",
      "UI/UX design studio",
      "digital product engineering",
    ],
    longTail: [
      "custom Next.js website development company in India",
      "product engineering studio in Kolkata India",
      "hire Next.js and Kotlin developers India",
      "web development and QA testing partner for startups",
      "Figma UI/UX design and web development studio India",
    ],
    intent: "commercial",
  },
  "/about": {
    primaryKeyword: "founder-led digital product engineering studio India",
    shortTail: [
      "PSDigiLabs Kolkata",
      "founder-led software studio",
      "product engineering team India",
      "Agile software delivery",
      "business analysis and QA studio",
    ],
    longTail: [
      "founder-led digital product engineering studio in Kolkata India",
      "cross-disciplinary business analysis, UX, dev, and QA studio",
      "software engineering partner for startups without agency layers",
    ],
    intent: "navigational",
  },
  "/services": {
    primaryKeyword: "digital product engineering services India",
    shortTail: [
      "digital product engineering services",
      "web and mobile development",
      "QA testing and automation",
      "software studio India",
      "custom software engineering",
    ],
    longTail: [
      "end-to-end web development, Android, QA, and automation services",
      "full-cycle software engineering partner for startups and SMBs",
      "custom web, mobile app, and quality engineering studio in India",
    ],
    intent: "commercial",
  },
  "/services/website-development": {
    primaryKeyword: "custom Next.js website development India",
    shortTail: [
      "custom website development",
      "Next.js development India",
      "React web application",
      "business website developer",
      "headless CMS development",
      "TypeScript web development",
    ],
    longTail: [
      "custom Next.js website development company in India",
      "fast SEO-friendly business website development Kolkata",
      "React and TypeScript web application development studio",
      "Next.js and headless CMS website development for businesses",
      "responsive landing page and web app engineering India",
    ],
    intent: "commercial",
  },
  "/services/android-app-development": {
    primaryKeyword: "native Android app development India",
    shortTail: [
      "Android app development India",
      "Kotlin app developer",
      "Jetpack Compose development",
      "native Android studio",
      "mobile app engineering",
    ],
    longTail: [
      "native Android app development with Kotlin and Jetpack Compose",
      "custom Android app development company in Kolkata India",
      "Android app UI/UX design and Play Store deployment",
      "hire native Android developer for REST API integration",
    ],
    intent: "commercial",
  },
  "/services/quality-engineering": {
    primaryKeyword: "software testing and QA engineering services India",
    shortTail: [
      "software testing services India",
      "QA engineering studio",
      "automation testing company",
      "API testing services",
      "manual QA testing",
      "Selenium testing services",
    ],
    longTail: [
      "automated Selenium and API regression testing services India",
      "software QA audit and release testing before launch",
      "manual exploratory and functional testing for web and mobile",
      "dedicated quality engineering partner for product teams",
    ],
    intent: "commercial",
  },
  "/services/workflow-automation": {
    primaryKeyword: "business workflow automation services India",
    shortTail: [
      "workflow automation services",
      "business process automation",
      "Make integration expert",
      "Activepieces automation",
      "API integration services",
    ],
    longTail: [
      "business workflow automation with Make and Activepieces India",
      "custom API and webhook data synchronization pipelines",
      "automate repetitive CRM and operations handoffs",
      "no-code and custom code workflow automation agency",
    ],
    intent: "commercial",
  },
  "/design": {
    primaryKeyword: "Figma UI/UX design sprint India",
    shortTail: [
      "UI/UX design sprint",
      "Figma design agency India",
      "digital brand kit",
      "product UI design",
      "MVP prototype design",
    ],
    longTail: [
      "standalone Figma UI/UX design sprint before development",
      "interactive Figma prototype and digital brand kit India",
      "hire UI/UX designer for SaaS web and Android app",
      "fixed-scope Figma design sprint for startup MVPs",
    ],
    intent: "commercial",
  },
  "/pricing": {
    primaryKeyword: "website and app development pricing India",
    shortTail: [
      "website development cost India",
      "web design pricing India",
      "Android app cost India",
      "Figma sprint pricing",
      "landing page price India",
    ],
    longTail: [
      "custom website and landing page development pricing in India",
      "transparent milestone-based web and app development cost",
      "how much does a business website cost in Kolkata India",
      "standalone Figma UI/UX design sprint cost India",
    ],
    intent: "transactional",
  },
  "/work": {
    primaryKeyword: "web development portfolio India",
    shortTail: [
      "web development portfolio India",
      "Next.js case studies",
      "CMS website examples",
      "PSDigiLabs work",
    ],
    longTail: [
      "live custom website and CMS portfolio projects India",
      "fashion and photography portfolio website case studies",
      "real client website engineering case studies PSDigiLabs",
    ],
    intent: "navigational",
  },
  "/resources": {
    primaryKeyword: "software engineering and web strategy guides",
    shortTail: [
      "web development guides",
      "Next.js vs WordPress",
      "automated testing guide",
      "web development pricing 2026",
    ],
    longTail: [
      "Next.js vs WordPress for business website decision guide",
      "when to invest in automated software testing for startups",
      "what affects Android app development cost in India",
      "2026 web development pricing benchmark India vs US UK",
    ],
    intent: "informational",
  },
  "/contact": {
    primaryKeyword: "hire web and Android developers India",
    shortTail: [
      "hire web developer India",
      "contact PSDigiLabs",
      "software project quote",
      "Kolkata web studio",
    ],
    longTail: [
      "request a scoped quote for website or Android app development",
      "book a technical discovery call with PSDigiLabs Kolkata",
      "get a custom Next.js website estimate in India",
    ],
    intent: "transactional",
  },
} as const satisfies Record<string, RouteKeywordProfile>;

export type SeoRoutePath = keyof typeof seoKeywordProfiles;

export const resourceKeywordOverrides: Record<string, readonly string[]> = {
  "nextjs-vs-wordpress-business-site": [
    "Next.js vs WordPress",
    "Next.js or WordPress for business website",
    "custom Next.js website vs WordPress CMS",
    "best tech stack for business website India",
  ],
  "when-to-invest-in-automated-testing": [
    "when to invest in automated testing",
    "automated testing ROI for startups",
    "Selenium and API test automation strategy",
    "manual vs automated QA testing balance",
  ],
  "android-app-development-cost-india": [
    "Android app development cost India",
    "how much does an Android app cost in India",
    "Kotlin Android app development budget",
    "native Android app scoping and pricing",
  ],
  "2026-web-development-pricing-benchmark": [
    "2026 web development pricing benchmark",
    "website development cost India vs US UK Canada Australia",
    "custom web application cost 2026",
    "business website pricing comparison global",
  ],
};

export const caseStudyKeywordOverrides: Record<string, readonly string[]> = {
  "ritika-jaiswal-fashion": [
    "luxury fashion website development",
    "couture brand website and CMS",
    "Ritika Jaiswal Fashion website",
  ],
  "creative-monks": [
    "photography portfolio website",
    "wedding photography and film website CMS",
    "CreativeMonks website case study",
  ],
  "psdigilabs-platform": [
    "Next.js TypeScript studio platform",
    "PSDigiLabs website architecture",
    "Neon PostgreSQL Next.js case study",
  ],
};

export function getKeywordsForPath(path: string, extraKeywords: readonly string[] = []): string[] {
  const profile = seoKeywordProfiles[path as SeoRoutePath];
  const baseKeywords = profile ? [...profile.shortTail, ...profile.longTail] : [];
  return Array.from(new Set([...baseKeywords, ...extraKeywords]));
}

export const allStudioKeywords: string[] = Array.from(
  new Set(
    Object.values(seoKeywordProfiles).flatMap((profile) => [
      ...profile.shortTail,
      ...profile.longTail,
    ])
  )
);
