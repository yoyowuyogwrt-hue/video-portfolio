import { useEffect, useState } from "react";
import { categories, videos, type Category } from "../data/portfolio";
import { VideoCard } from "./VideoCard";

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filtered =
    activeCategory === "all"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  useEffect(() => {
    setPlayingId(null);
  }, [activeCategory]);

  return (
    <section id="work" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-tag mb-2">Selected Work</p>
            <h2 className="display-heading text-4xl italic md:text-5xl">
              Video Portfolio
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs tracking-[0.15em] uppercase transition ${
                  activeCategory === cat.id
                    ? "bg-accent text-paper shadow-[0_2px_12px_rgba(201,121,122,0.25)]"
                    : "border border-border bg-paper/50 text-muted hover:border-accent/30 hover:text-accent"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              isPlaying={playingId === video.id}
              onPlay={() => setPlayingId(video.id)}
              onStop={() => setPlayingId(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
