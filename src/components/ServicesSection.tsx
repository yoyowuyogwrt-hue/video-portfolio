import { services } from "../data/portfolio";
import { Reveal } from "./Reveal";

const washClasses = [
  "",
  "sketch-card-wash-sage",
  "sketch-card-wash-lavender",
  "sketch-card-wash-sky",
  "sketch-card-wash-peach",
];

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-24">
      <Reveal>
        <div className="section-divider mx-auto mb-24 max-w-6xl">
          <span className="divider-ornament">~</span>
        </div>
      </Reveal>
      <div className="mx-auto max-w-6xl">
        <Reveal delay={80}>
          <p className="label-tag mb-2">Services</p>
          <h2 className="display-heading mb-12 text-4xl italic md:text-5xl">
            What I offer
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service} delay={i * 90}>
              <div
                className={`sketch-card p-6 ${washClasses[i % washClasses.length]}`}
              >
                <span className="label-tag mb-3 block text-3xl text-ink/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="display-heading text-lg text-ink">{service}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="label-tag mt-10 text-lg text-muted">
            Custom packages and rates available upon request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
