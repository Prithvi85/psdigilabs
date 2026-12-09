import Image from "next/image";
import Link from "next/link";
import type { CaseStudyContent } from "@/lib/sanity-content";
import { MobileDemoFrame } from "./mobile-demo-frame";

export function CaseStudyCard({ study, eager = false }: { study: CaseStudyContent; eager?: boolean }) {
  return (
    <article className="studio-work-card">
      {study.video ? (
        <div className="studio-work-image-link">
          <video
            src={study.video}
            aria-label={study.alt}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            className="studio-work-image"
            style={{ objectFit: "contain", background: "#0b1324" }}
          />
        </div>
      ) : study.videoEmbed ? (
        <div className="studio-work-image-link">
          <iframe
            src={study.videoEmbed}
            title={study.alt}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
            allowFullScreen
            className="studio-work-image border-0"
          />
        </div>
      ) : study.demoEmbed ? (
        <MobileDemoFrame
          url={study.demoEmbed}
          previewImage={study.image}
          alt={study.alt}
          label={study.demoLabel || "Launch Interactive Demo"}
          compact
        />
      ) : (
        <Link href={`/work/${study.slug}`} className="studio-work-image-link" aria-label={`Read the ${study.name} case study`}>
          <Image src={study.image} alt={study.alt} width={1200} height={750} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" loading={eager ? "eager" : "lazy"} className="studio-work-image" />
          <span className="studio-image-arrow" aria-hidden="true">↗</span>
        </Link>
      )}
      <div className="studio-work-card-copy">
        <p className="studio-eyebrow">{study.category}</p>
        <h3 className="studio-display"><Link href={`/work/${study.slug}`}>{study.name}</Link></h3>
        <p>{study.intro}</p>
        <Link className="studio-card-link" href={`/work/${study.slug}`}>View project notes <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
