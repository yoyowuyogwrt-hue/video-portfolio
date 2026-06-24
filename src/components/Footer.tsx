import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <Reveal>
      <footer className="border-t-[1.5px] border-ink/20 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="label-tag text-xl text-ink/50">
            UGC Portfolio
          </p>
        </div>
      </footer>
    </Reveal>
  );
}
