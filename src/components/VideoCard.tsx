import { useEffect, useRef } from "react";
import type { VideoWork } from "../data/portfolio";
import { getEmbedSrc, isDirectVideo } from "../lib/videoEmbed";

interface VideoCardProps {
  video: VideoWork;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}

function VideoPoster({
  src,
  title,
  posterTime = 0.5,
}: {
  src: string;
  title: string;
  posterTime?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const showFrame = () => {
      el.currentTime = Math.min(posterTime, el.duration || posterTime);
    };

    el.addEventListener("loadedmetadata", showFrame);
    return () => el.removeEventListener("loadedmetadata", showFrame);
  }, [src, posterTime]);

  return (
    <video
      ref={ref}
      src={src}
      className="h-full w-full cursor-pointer object-cover transition duration-500 hover:scale-[1.02]"
      muted
      playsInline
      preload="metadata"
      aria-label={title}
    />
  );
}

export function VideoCard({ video, isPlaying, onPlay, onStop }: VideoCardProps) {
  return (
    <article>
      <div
        className="sketch-frame relative mb-4 aspect-[9/16] overflow-hidden bg-paper"
        onClick={!isPlaying ? onPlay : undefined}
        role={!isPlaying ? "button" : undefined}
        tabIndex={!isPlaying ? 0 : undefined}
        onKeyDown={
          !isPlaying
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onPlay();
                }
              }
            : undefined
        }
      >
        {isPlaying ? (
          <>
            {isDirectVideo(video.videoUrl) ? (
              <video
                src={video.videoUrl}
                title={video.title}
                className="absolute inset-0 h-full w-full object-cover"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <iframe
                src={getEmbedSrc(video.videoUrl)}
                title={video.title}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onStop();
              }}
              className="absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-paper/90 text-ink-soft transition hover:text-ink"
              aria-label="Stop video"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </>
        ) : (
          <>
            {isDirectVideo(video.videoUrl) ? (
              <VideoPoster
                src={video.videoUrl}
                title={video.title}
                posterTime={video.posterTime}
              />
            ) : (
              video.thumbnail && (
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full cursor-pointer object-cover transition duration-500 hover:scale-[1.02]"
                  loading="lazy"
                />
              )
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="ink-play-btn flex h-14 w-14 items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-ink">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            <div className="pointer-events-none absolute right-3 bottom-3 left-3">
              <p className="sketch-frame bg-paper/85 px-3 py-1 text-center text-[0.6rem] tracking-[0.18em] text-ink uppercase">
                {video.style}
              </p>
            </div>
          </>
        )}
      </div>

      <h3 className="display-heading mb-1 text-xl font-semibold italic text-ink md:text-2xl">
        {video.client}
      </h3>
      <p className="text-sm text-muted">{video.title}</p>
    </article>
  );
}
