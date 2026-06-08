import type { VideoWork } from "../data/portfolio";
import { getEmbedSrc } from "../lib/videoEmbed";

interface VideoCardProps {
  video: VideoWork;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}

export function VideoCard({ video, isPlaying, onPlay, onStop }: VideoCardProps) {
  return (
    <article>
      <div
        className="sketch-card relative mb-4 aspect-[9/16] overflow-hidden rounded-2xl border border-border/80 bg-paper"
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
            <iframe
              src={getEmbedSrc(video.videoUrl)}
              title={video.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onStop();
              }}
              className="absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-paper/90 text-muted backdrop-blur-sm transition hover:text-accent"
              aria-label="Stop video"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </>
        ) : (
          <>
            {video.thumbnail && (
              <img
                src={video.thumbnail}
                alt={video.title}
                className="h-full w-full cursor-pointer object-cover transition duration-500 hover:scale-[1.02]"
                loading="lazy"
              />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/80 bg-paper/75 shadow-[0_4px_16px_rgba(201,121,122,0.2)] backdrop-blur-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-accent">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            <div className="pointer-events-none absolute right-3 bottom-3 left-3">
              <p className="rounded-full bg-paper/80 px-3 py-1 text-center text-[0.65rem] tracking-[0.2em] text-accent uppercase backdrop-blur-sm">
                {video.style}
              </p>
            </div>
          </>
        )}
      </div>

      <h3 className="display-heading mb-1 text-lg text-ink">{video.client}</h3>
      <p className="text-sm text-muted">{video.title}</p>
    </article>
  );
}
