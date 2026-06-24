import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <Reveal>
        <div className="section-divider mx-auto mb-24 max-w-6xl">
          <span className="divider-ornament">✿</span>
        </div>
      </Reveal>
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        <Reveal delay={80}>
          <div className="mt-[5px]">
            <p className="label-tag mb-2">About</p>
            <h2 className="display-heading text-4xl italic md:text-5xl">
              Behind the lens
            </h2>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="about-text-frame space-y-6 leading-relaxed">
            <p className="display-heading text-xl text-ink-soft">{profile.bio}</p>
            <p className="display-heading text-xl text-ink-soft">
              I partner with brands across lifestyle, fashion, and tech to produce
              content that feels native to the feed — authentic, fast-paced, and
              built around your campaign goals.
            </p>
            <p className="display-heading text-xl text-ink-soft">
              From raw concept to final edit, I handle the full creative pipeline
              so you can focus on scaling what works.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
