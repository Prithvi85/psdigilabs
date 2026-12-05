import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";

type Project = {
	name: string;
	category: string;
	description: string;
	image?: string;
	video?: string;
	videoEmbed?: string;
	website?: string;
	badge?: string;
	alt: string;
};

export function ProjectCard({ project, active }: { project: Project; active: boolean }) {
	const [mediaError, setMediaError] = useState(false);
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const hasVideoEmbed = Boolean(project.videoEmbed);
	const hasVideo = Boolean(project.video) && !mediaError;
	const hasImage = Boolean(project.image) && !mediaError;

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;
		if (active) {
			video.play().catch(() => {
				// Ignore autoplay rejections when user interaction is required.
			});
		} else {
			video.pause();
		}
	}, [active]);

	return (
		<article className="project-card group" aria-hidden={!active}>
			<div className="project-image relative aspect-video overflow-hidden rounded-t-xl">
				{hasVideoEmbed ? (
					<iframe
						src={project.videoEmbed}
						title={project.alt}
						allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
						allowFullScreen
						tabIndex={active ? 0 : -1}
						className="w-full h-full border-0 rounded-t-xl"
					/>
				) : hasVideo ? (
					<video
						ref={videoRef}
						src={project.video}
						aria-label={project.alt}
						controls
						muted
						loop
						playsInline
						preload="metadata"
						tabIndex={active ? 0 : -1}
						className="w-full h-full object-contain bg-white rounded-t-xl"
						onError={() => setMediaError(true)}
					/>
				) : hasImage ? (
					<Image
						src={project.image!}
						alt={project.alt}
						width={600}
						height={400}
						sizes="(max-width: 767px) calc(100vw - 36px), (max-width: 1023px) calc(100vw - 48px), 820px"
						className="object-cover w-full h-full rounded-t-xl group-hover:scale-105 transition-transform duration-300"
						onError={() => setMediaError(true)}
					/>
				) : (
					<div
						className="flex h-full w-full items-center justify-center bg-slate-100 text-sm text-slate-500"
						role="img"
						aria-label={`${project.name} preview unavailable`}
					>
						Preview unavailable
					</div>
				)}
			</div>
			<div className="project-copy">
				<div className="project-meta"><p>{project.category}</p><span>{project.badge ?? "LIVE"}</span></div>
				<h3>{project.name}</h3>
				<p className="project-description">{project.description}</p>
				{project.website ? (
					<a className="button project-button" href={project.website} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1}>
						VIEW LIVE WEBSITE <Icon name="external" />
					</a>
				) : null}
			</div>
		</article>
	);
}