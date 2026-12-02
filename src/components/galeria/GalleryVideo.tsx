"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/types/gallery";

type GalleryVideoProps = {
  item: GalleryItem;
};

type VideoDetails = {
  provider: string;
  embedUrl: string | null;
  isVideoFile: boolean;
};

function getVideoDetails(source: string): VideoDetails {
  try {
    const url = new URL(source);
    const hostname = url.hostname.toLowerCase().replace(/^www\./, "");

    if (hostname === "youtu.be" || hostname === "youtube.com" || hostname.endsWith(".youtube.com")) {
      const pathParts = url.pathname.split("/").filter(Boolean);
      const videoId =
        url.searchParams.get("v") ??
        (["embed", "shorts", "live"].includes(pathParts[0] ?? "")
          ? pathParts[1]
          : pathParts[0]);

      return {
        provider: "YouTube",
        embedUrl: videoId
          ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
          : null,
        isVideoFile: false,
      };
    }

    if (hostname === "vimeo.com" || hostname.endsWith(".vimeo.com")) {
      const pathParts = url.pathname.split("/").filter(Boolean);
      const videoId =
        pathParts[0] === "video" ? pathParts[1] : pathParts[pathParts.length - 1];

      return {
        provider: "Vimeo",
        embedUrl: videoId && /^\d+$/.test(videoId)
          ? `https://player.vimeo.com/video/${videoId}`
          : null,
        isVideoFile: false,
      };
    }

    if (hostname === "instagram.com" || hostname.endsWith(".instagram.com")) {
      const pathParts = url.pathname.split("/").filter(Boolean);
      const contentType = pathParts[0];
      const shortcode = pathParts[1];
      const isSupportedPost = ["p", "reel", "tv"].includes(contentType ?? "");

      return {
        provider: "Instagram",
        embedUrl:
          isSupportedPost && shortcode
            ? `https://www.instagram.com/${contentType}/${encodeURIComponent(shortcode)}/embed/`
            : null,
        isVideoFile: false,
      };
    }

    if (hostname === "tiktok.com" || hostname.endsWith(".tiktok.com")) {
      const videoId = url.pathname.match(/\/video\/(\d+)/)?.[1];

      return {
        provider: "TikTok",
        embedUrl: videoId ? `https://www.tiktok.com/player/v1/${videoId}` : null,
        isVideoFile: false,
      };
    }

    const isVideoFile = /\.(mp4|webm|ogg)$/i.test(url.pathname);
    return {
      provider: isVideoFile ? "vídeo" : "serviço original",
      embedUrl: null,
      isVideoFile,
    };
  } catch {
    return {
      provider: "serviço original",
      embedUrl: null,
      isVideoFile: false,
    };
  }
}

export default function GalleryVideo({ item }: GalleryVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const details = getVideoDetails(item.src);
  const hasThumbnail = item.thumbnailSrc && item.thumbnailSrc !== item.src;
  const title = item.caption ?? item.alt ?? "Vídeo da Banda Municipal";
  const canPlayInline = Boolean(details.embedUrl || details.isVideoFile);

  return (
    <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-background">
      {isPlaying && details.embedUrl ? (
        <iframe
          src={details.embedUrl}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : isPlaying && details.isVideoFile ? (
        <video
          src={item.src}
          poster={hasThumbnail ? item.thumbnailSrc : undefined}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full bg-black object-contain"
        >
          Seu navegador não consegue reproduzir este vídeo.
        </video>
      ) : (
        <>
          {hasThumbnail ? (
            <Image
              src={item.thumbnailSrc}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center">
              <span className="text-4xl text-accent" aria-hidden="true">▶</span>
              <span className="line-clamp-2 text-sm text-muted">{title}</span>
            </div>
          )}
          {canPlayInline && (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Reproduzir vídeo: ${title}`}
              className="absolute inset-0 z-10 flex items-center justify-center bg-foreground/20 transition-colors hover:bg-foreground/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg"
              >
                ▶
              </span>
            </button>
          )}
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-start gap-0 bg-surface px-3 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <p className="w-full truncate text-xs text-foreground sm:min-w-0 sm:flex-1 sm:text-sm">{title}</p>
        <a
          href={item.src}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 shrink-0 rounded-md px-2 py-2 text-xs font-medium text-primary underline underline-offset-2 hover:text-accent focus-visible:outline sm:text-sm"
        >
          Abrir no {details.provider}
        </a>
      </div>
    </div>
  );
}
