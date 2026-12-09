"use client";

import Image from "next/image";
import { useState } from "react";

type MobileDemoFrameProps = {
  url: string;
  previewImage: string;
  alt: string;
  label?: string;
  compact?: boolean;
};

/**
 * Renders an Android-style phone frame with a click-to-launch interactive
 * iframe (for Figma prototypes, Flutter/React Native web builds, or cloud
 * emulator URLs) so pages stay fast until a visitor launches the demo.
 */
export function MobileDemoFrame({
  url,
  previewImage,
  alt,
  label = "Launch Interactive Demo",
  compact = false,
}: MobileDemoFrameProps) {
  const [launched, setLaunched] = useState(false);

  return (
    <div className={compact ? "studio-phone-demo studio-phone-demo-compact" : "studio-phone-demo"}>
      <div className="studio-phone-stage">
        <div className={compact ? "studio-phone-bezel studio-phone-bezel-compact" : "studio-phone-bezel"}>
          <div className="studio-phone-camera" aria-hidden="true" />
          <div className="studio-phone-screen">
            {launched ? (
              <>
                <iframe
                  src={url}
                  title={alt}
                  allow="fullscreen; clipboard-write"
                  loading="lazy"
                  className="studio-phone-iframe"
                />
                <button
                  type="button"
                  onClick={() => setLaunched(false)}
                  className="studio-phone-close"
                  aria-label="Exit interactive demo"
                  title="Exit interactive demo"
                >
                  ✕
                </button>
              </>
            ) : (
              <div className="studio-phone-preview">
                <Image
                  src={previewImage}
                  alt={alt}
                  fill
                  sizes="320px"
                  className="studio-phone-preview-img"
                  priority
                />
                <div className="studio-phone-overlay">
                  <button
                    type="button"
                    onClick={() => setLaunched(true)}
                    className="studio-button studio-button-lime studio-phone-launch"
                  >
                    <span aria-hidden="true">▶</span> {label}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {!compact ? (
          <div className="studio-phone-meta">
            <p className="studio-eyebrow">Interactive mobile demo</p>
            <p className="studio-phone-hint">
              {launched
                ? "Click or tap inside the device screen to interact with the app."
                : "Click Launch Interactive Demo to load the live app preview inside the device frame."}
            </p>
            {launched ? (
              <button
                type="button"
                onClick={() => setLaunched(false)}
                className="studio-inline-link studio-phone-reset-link"
              >
                Reset preview
              </button>
            ) : null}
            <div style={{ marginTop: "14px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-button"
              >
                Open Fullscreen Runner
              </a>
              <a
                href="/downloads/fithub-fitness-app.apk"
                download="Fithub-Fitness-App.apk"
                className="studio-button studio-button-lime"
              >
                Liked it? Download APK
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
