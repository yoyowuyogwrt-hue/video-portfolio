import { profile } from "../data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-24">
      <hr className="section-divider mx-auto mb-24 max-w-6xl" />
      <div className="mx-auto max-w-6xl text-center">
        <p className="label-tag mb-2">Contact</p>
        <h2 className="display-heading mb-6 text-4xl italic md:text-6xl">
          Let&apos;s create together
        </h2>
        <p className="mx-auto mb-10 max-w-lg text-ink-soft">
          Ready to bring your brand story to life? Drop me a line and let&apos;s
          talk about your next campaign.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="inline-block rounded-full bg-accent px-10 py-4 text-sm font-medium tracking-wide text-paper shadow-[0_4px_20px_rgba(201,121,122,0.25)] transition hover:bg-accent-dim"
        >
          {profile.email}
        </a>

        <div className="mt-12 flex items-center justify-center gap-6">
          {Object.entries(profile.social).map(([platform, url]) => (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.2em] text-muted uppercase transition hover:text-accent"
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
