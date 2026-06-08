import { profile } from "../data/portfolio";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="label-tag mb-4">Portfolio</p>

        <h1 className="display-heading mb-4 text-5xl leading-[1.1] italic md:text-7xl lg:text-8xl">
          {profile.name}
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-lg text-ink-soft md:text-xl">
          {profile.tagline}
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#work"
            className="rounded-full bg-accent px-8 py-3 text-sm font-medium tracking-wide text-paper shadow-[0_4px_20px_rgba(201,121,122,0.25)] transition hover:bg-accent-dim"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border bg-paper/60 px-8 py-3 text-sm tracking-wide text-ink transition hover:border-accent/40 hover:text-accent"
          >
            Get in touch
          </a>
        </div>

        <p className="mt-12 text-sm text-muted">{profile.location}</p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-accent/60">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
