import { useEffect, useRef } from "react";
import { skillIcons } from "../components/Icons";
import { SkillItem } from "../components/SkillItem";
import { skillGroups, type SkillGroup } from "../content";

const spans: Record<SkillGroup["id"], string> = {
  software: "nav:col-span-4 bg-linear-to-br from-electric-deep to-[#0c2a6b]",
  security: "nav:col-span-2 bg-raised",
  network: "nav:col-span-2 bg-raised",
  ai: "nav:col-span-4 bg-raised",
  design: "nav:col-span-3 bg-raised",
  business: "nav:col-span-3 bg-raised",
};
const columns: Record<SkillGroup["id"], string> = {
  software: "sm:columns-2",
  security: "",
  network: "",
  ai: "nav:columns-2",
  design: "nav:columns-2",
  business: "nav:columns-2",
};

/** Empties the bars of cards that are still off screen, then fills them as each card arrives. */
function useLoadingBars() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.remove("bars-empty");
          observer.unobserve(target);
        }),
      { threshold: 0.25 },
    );
    for (const card of grid.current.children) {
      if (card.getBoundingClientRect().top < innerHeight) continue;
      card.classList.add("bars-empty");
      observer.observe(card);
    }
    return () => observer.disconnect();
  }, []);
  return grid;
}

export function Skills() {
  const grid = useLoadingBars();
  return (
    <section id="skills" className="section band-soft">
      <div className="wrap">
        <h2 className="h2 reveal">Skills</h2>
        <p className="lead reveal">What I work with today and what I’m still learning, across code, security and design.</p>
        <div ref={grid} className="mt-10 grid gap-4 md:grid-cols-2 nav:grid-cols-6">
          {skillGroups.map(({ id, title, skills }) => {
            const Icon = skillIcons[id];
            return (
              <article key={id} className={`reveal min-w-0 rounded-3xl p-5 sm:p-7 ${id === "software" ? "md:col-span-2" : ""} ${spans[id]}`}>
                <h3 className="flex items-center gap-3 text-[21px] leading-tight font-bold text-ink">
                  <Icon aria-hidden="true" size={26} className="shrink-0 text-sky" />
                  {title}
                </h3>
                <ul className={`mt-4 gap-x-10 text-[18px] ${id === "software" ? "text-white/90" : "text-ink-soft"} ${columns[id]}`}>
                  {skills.map((skill) => <SkillItem key={skill.name} {...skill} fallback={Icon} />)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
