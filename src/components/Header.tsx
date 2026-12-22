import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { nav, person } from "../content";
import { usePaths } from "../lib/root";
import { Logo } from "./Logo";
import { SocialLinks } from "./Icons";

/** Follows the section that is currently on screen. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = nav.map(({ id }) => document.getElementById(id)).filter((el) => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const { section } = usePaths();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = matchMedia("(min-width: 1100px)");
    const onWide = () => setOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-40 border-b border-line/60 ${open ? "bg-base" : "bg-base/75 backdrop-blur-xl"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href={section("home")} onClick={() => setOpen(false)} className="flex items-center gap-3 font-display text-[19px] tracking-tight text-ink">
          <Logo />
          {person.shortName}
        </a>
        <nav aria-label="Main" className="-mr-3.5 hidden nav:block">
          <ul className="flex">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={section(id)}
                  aria-current={active === id ? "location" : undefined}
                  className="block rounded-full px-3.5 py-2 text-[17px] text-ink-soft transition-colors hover:text-white aria-[current]:bg-raised aria-[current]:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-full text-ink nav:hidden"
        >
          {open ? <LuX aria-hidden="true" size={26} /> : <LuMenu aria-hidden="true" size={26} />}
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} className="menu-panel h-[calc(100dvh-4rem)] overflow-y-auto bg-base nav:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between gap-8 py-6">
          <ul>
            {nav.map(({ id, label }) => (
              <li key={id} className="border-b border-line/60">
                <a
                  href={section(id)}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className="block py-3 font-display text-2xl text-ink aria-[current]:text-sky"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </nav>
      </div>
    </header>
  );
}
