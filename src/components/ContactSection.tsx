import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24">
      <Reveal>
        <div className="section-divider mx-auto mb-24 max-w-6xl">
          <span className="divider-ornament">♡</span>
        </div>
      </Reveal>
      <div className="mx-auto max-w-6xl text-center">
        <Reveal delay={80}>
          <p className="label-tag mb-2">Contact</p>
          <h2 className="display-heading mb-6 text-4xl italic md:text-6xl">
            Let&apos;s create together
          </h2>
          <p className="mx-auto mb-10 max-w-lg text-ink-soft">
            Ready to bring your brand story to life? Drop me a line and let&apos;s
            talk about your next campaign.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <a href={`mailto:${profile.email}`} className="ink-btn-filled">
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-12 flex items-center justify-center gap-6">
            {Object.entries(profile.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-[0.2em] text-ink-soft uppercase transition hover:text-ink"
              >
                {platform}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
