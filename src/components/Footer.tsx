import { profile } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="display-heading text-xs tracking-[0.2em] text-accent/70 uppercase italic">
          UGC Portfolio
        </p>
      </div>
    </footer>
  );
}
