import { profile } from "../data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <hr className="section-divider mx-auto mb-24 max-w-6xl" />
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="label-tag mb-2">About</p>
          <h2 className="display-heading text-4xl italic md:text-5xl">
            Behind the lens
          </h2>
        </div>

        <div className="space-y-6 leading-relaxed text-ink-soft">
          <p className="display-heading text-xl text-ink">{profile.bio}</p>
          <p>
            I partner with brands across lifestyle, fashion, and tech to produce
            content that feels native to the feed — authentic, fast-paced, and
            built around your campaign goals.
          </p>
          <p>
            From raw concept to final edit, I handle the full creative pipeline
            so you can focus on scaling what works.
          </p>
        </div>
      </div>
    </section>
  );
}
