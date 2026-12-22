import { skillIcons } from "../components/Icons";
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
  ai: "sm:columns-2",
  design: "sm:columns-2",
  business: "sm:columns-2",
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2 className="h2 reveal">Skills</h2>
        <p className="lead reveal">What I work with today and what I’m still learning, across code, security and design.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 nav:grid-cols-6">
          {skillGroups.map(({ id, title, skills }) => {
            const Icon = skillIcons[id];
            return (
              <article key={id} className={`reveal rounded-3xl p-6 sm:p-7 ${id === "software" ? "md:col-span-2" : ""} ${spans[id]}`}>
                <h3 className="flex items-center gap-3 text-[21px] leading-tight font-bold text-ink">
                  <Icon aria-hidden="true" size={26} className="shrink-0 text-sky" />
                  {title}
                </h3>
                <ul className={`mt-5 gap-x-8 text-[18px] ${id === "software" ? "text-white/90" : "text-ink-soft"} ${columns[id]}`}>
                  {skills.map(({ name, note }) => (
                    <li key={name} className="break-inside-avoid py-1">
                      {name}
                      {note && <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-[15px] text-white">{note}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
