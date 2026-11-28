"use client";

import type { ReactNode } from "react";
import { trackDownload, type DownloadPlatform, type DownloadSurface } from "@/lib/tracking";

type Props = {
  href: string;
  platform: DownloadPlatform;
  surface?: DownloadSurface;
  fileName: string;
  className?: string;
  children: ReactNode;
  downloadAttr?: string;
};

export function TrackedDownload({
  href,
  platform,
  surface = "primary",
  fileName,
  className,
  children,
  downloadAttr,
}: Props) {
  return (
    <a
      href={href}
      className={className}
      download={downloadAttr}
      rel="noopener"
      data-track="download"
      data-platform={platform}
      onClick={() => {
        trackDownload({
          content_name: fileName,
          content_category: platform === "windows" ? "desktop_installer" : "android_apk",
          content_type: "product",
          platform,
          surface,
        });
      }}
    >
      {children}
    </a>
  );
}
