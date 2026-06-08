import { services } from "../data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="px-6 py-24">
      <hr className="section-divider mx-auto mb-24 max-w-6xl" />
      <div className="mx-auto max-w-6xl">
        <p className="label-tag mb-2">Services</p>
        <h2 className="display-heading mb-12 text-4xl italic md:text-5xl">
          What I offer
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service}
              className="sketch-card rounded-2xl border border-border/80 bg-paper/70 p-6 transition hover:border-accent/25 hover:bg-paper"
            >
              <span className="display-heading mb-3 block text-lg italic text-accent/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-lg text-ink">{service}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">
          Custom packages and rates available upon request.
        </p>
      </div>
    </section>
  );
}
