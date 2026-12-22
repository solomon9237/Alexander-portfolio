import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";
import { nav, person } from "../content";
import { usePaths } from "../lib/root";
import { SocialLinks } from "./Icons";

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 700);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
      }}
      className={`fixed right-4 bottom-4 z-30 grid size-12 cursor-pointer place-items-center rounded-full bg-white text-electric-deep shadow-lg shadow-black/40 transition-[opacity,visibility] sm:right-6 sm:bottom-6 ${visible ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <LuArrowUp aria-hidden="true" size={22} />
    </button>
  );
}

/** The build writes the current year; the browser corrects it if the page is older. */
function Year() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year ?? new Date().getFullYear()}</span>;
}

export function Footer() {
  const { section } = usePaths();
  return (
    <footer className="bg-deep pt-16 pb-24 sm:pb-12">
      <div className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-display text-2xl text-ink">{person.name}</p>
          <p className="mt-2 text-ink-soft">“{person.tagline}”</p>
          <SocialLinks className="mt-6" />
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={section(id)} className="inline-block py-1.5 text-ink-soft underline-offset-4 hover:text-white hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="border-t border-line/60 pt-6 text-ink-soft md:col-span-2">
          © <Year /> {person.shortName}. All rights reserved.
        </p>
      </div>
      <BackToTop />
    </footer>
  );
}
