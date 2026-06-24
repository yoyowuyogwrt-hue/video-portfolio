import { useEffect, useState } from "react";
import { categories, videos, type Category } from "../data/portfolio";
import { Reveal } from "./Reveal";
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
        <Reveal>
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
                  className={`ink-pill ${
                    activeCategory === cat.id ? "ink-pill-active" : ""
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video, i) => (
            <Reveal key={video.id} delay={i * 80}>
              <VideoCard
                video={video}
                isPlaying={playingId === video.id}
                onPlay={() => setPlayingId(video.id)}
                onStop={() => setPlayingId(null)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
