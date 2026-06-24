import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <Reveal immediate delay={0}>
      <header className="ink-nav fixed top-0 right-0 left-0 z-30">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="display-heading text-xl italic text-ink transition hover:text-accent"
          >
            {profile.name.split(" ")[0]}
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs tracking-[0.2em] text-ink-soft uppercase transition hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="ink-btn ink-btn-sm">
            Work with me
          </a>
        </nav>
      </header>
    </Reveal>
  );
}
