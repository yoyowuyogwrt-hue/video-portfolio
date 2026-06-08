import { profile } from "../data/portfolio";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 border-b border-border/70 bg-paper/80 backdrop-blur-md">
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
                className="text-xs tracking-[0.25em] text-muted uppercase transition hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full border border-accent/30 bg-blush/20 px-4 py-2 text-xs tracking-[0.2em] text-accent uppercase transition hover:border-accent/50 hover:bg-blush/35"
        >
          Work with me
        </a>
      </nav>
    </header>
  );
}
