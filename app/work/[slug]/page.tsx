import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/data/case-studies";
import { caseStudyKeywordOverrides, getKeywordsForPath } from "@/data/seo-keywords";
import { MobileDemoFrame } from "@/components/work/mobile-demo-frame";
import { getCaseStudyBySlug } from "@/lib/sanity-content";
import { createBreadcrumbSchema, createPageMetadata, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) return { title: "Project not found" };
  return createPageMetadata({
    title: `${study.name} — ${study.category}`,
    description: study.intro,
    path: `/work/${study.slug}`,
    keywords: getKeywordsForPath("/work", caseStudyKeywordOverrides[study.slug] ?? []),
    image: study.image,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) notFound();

  const schema = [
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Selected Work", path: "/work" },
      { name: study.name, path: `/work/${study.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: study.name,
      description: study.intro,
      url: new URL(`/work/${study.slug}`, SITE_URL).toString(),
      image: new URL(study.image, SITE_URL).toString(),
      creator: { "@type": "Organization", name: "PSDigiLabs", url: SITE_URL },
      keywords: (caseStudyKeywordOverrides[study.slug] ?? []).join(", "),
    },
  ];

  return (
    <main className="studio-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <article>
        <header className="studio-case-header">
          <div className="studio-container">
            <Link className="studio-backlink" href="/work">Selected work</Link>
            <p className="studio-eyebrow">{study.category}</p>
            <h1 className="studio-display">{study.name}</h1>
            <p>{study.intro}</p>
            {study.website ? (
              <a className="studio-button studio-button-lime" href={study.website} target="_blank" rel="noopener noreferrer">Visit live project <span aria-hidden="true">↗</span></a>
            ) : null}
          </div>
        </header>
        <div className="studio-container studio-case-image-wrap">
          {study.demoEmbed ? (
            <MobileDemoFrame
              url={study.demoEmbed}
              previewImage={study.image}
              alt={study.alt}
              label={study.demoLabel}
            />
          ) : study.video ? (
            <video
              src={study.video}
              aria-label={study.alt}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="studio-case-image aspect-video w-full"
              style={{ objectFit: "contain", background: "#0b1324" }}
            />
          ) : study.videoEmbed ? (
            <iframe
              src={study.videoEmbed}
              title={study.alt}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
              allowFullScreen
              className="studio-case-image aspect-video w-full border-0"
            />
          ) : (
            <Image src={study.image} alt={study.alt} width={1920} height={1080} sizes="(max-width: 1279px) 100vw, 1280px" priority className="studio-case-image" />
          )}
        </div>
        <section className="studio-section">
          <div className="studio-container studio-case-grid">
            <div className="studio-case-label"><p className="studio-eyebrow">Project notes</p><h2 className="studio-display">What went into the work.</h2></div>
            <div className="studio-case-copy">
              <section><h3>Challenge</h3><p>{study.challenge}</p></section>
              <section><h3>Delivery</h3><p>{study.delivery}</p></section>
              <section><h3>Outcome</h3><p>{study.result}</p></section>
              <section><h3>Technology</h3><p>{study.technology}</p></section>
            </div>
          </div>
        </section>
        <section className="studio-section studio-section-ink">
          <div className="studio-container studio-quote-band"><div><p className="studio-eyebrow studio-eyebrow-light">Your project</p><h2 className="studio-display">Need something<br />built with the same care?</h2></div><Link className="studio-button studio-button-lime" href="/contact">Tell us about it <span aria-hidden="true">↗</span></Link></div>
        </section>
      </article>
    </main>
  );
}
