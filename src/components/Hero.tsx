import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-6 pt-28 pb-20 sm:px-10 lg:px-16">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20 xl:max-w-7xl xl:gap-24">
        <div className="min-w-0 space-y-8 text-center lg:pr-6 lg:text-right xl:pr-10">
          <Reveal immediate delay={0}>
            <p className="label-tag">Portfolio</p>
          </Reveal>

          <Reveal immediate delay={120}>
            <h1 className="display-heading text-[2.5rem] leading-[1.12] italic sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-7xl">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal immediate delay={220}>
            <p className="mx-auto max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl lg:ml-auto lg:mr-0 lg:max-w-sm">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal immediate delay={320}>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-end">
              <a href="#work" className="ink-btn-filled">
                View my work
              </a>
              <a href="#contact" className="ink-btn">
                Get in touch
              </a>
            </div>
          </Reveal>

          <Reveal immediate delay={420}>
            <p className="label-tag text-lg text-muted">{profile.location}</p>
          </Reveal>
        </div>

        <Reveal
          immediate
          delay={200}
          className="mx-auto w-full max-w-[460px] shrink-0 sm:max-w-[540px] lg:mx-0 lg:max-w-[580px] xl:max-w-[640px]"
        >
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-auto w-full"
          />
        </Reveal>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-ink/40">
        <Reveal immediate delay={550}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
