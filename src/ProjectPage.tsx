import { LuArrowLeft, LuArrowUpRight, LuCheck } from "react-icons/lu";
import { ProjectArt } from "./components/ProjectArt";
import { StatusBadge } from "./components/StatusBadge";
import { projects, type Project, type ProjectLink } from "./content";
import { usePaths } from "./lib/root";

function Links({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-3">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{label} <LuArrowUpRight aria-label="(opens in a new tab)" size={18} /></a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const { section, project: projectPath } = usePaths();
  const next = projects[(projects.indexOf(project) + 1) % projects.length] ?? project;
  return (
    <article className="pt-16">
      <div className="wrap py-8 sm:py-12">
        <a href={section("projects")} className="inline-flex items-center gap-2 py-2 text-ink-soft hover:text-white"><LuArrowLeft aria-hidden="true" size={18} /> All projects</a>
        <div className="mt-4"><StatusBadge status={project.status} /></div>
        <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2.1rem,6vw,4rem)] leading-[1.04] tracking-tight text-balance text-ink">{project.name}</h1>
        <div className="mt-8 aspect-[8/5] overflow-hidden rounded-3xl nav:aspect-[2/1]" style={{ viewTransitionName: `art-${project.slug}` }}>
          <ProjectArt project={project} />
        </div>
        <div className="mt-10 grid gap-10 nav:grid-cols-[1.4fr_1fr] nav:gap-20">
          <div>
            <h2 className="h3">Overview</h2>
            <div className="mt-4 max-w-[62ch] space-y-4 text-xl text-ink-soft">{project.overview.map((text) => <p key={text}>{text}</p>)}</div>
            <Links links={project.links} />
          </div>
          <div className="space-y-8 text-lg text-ink-soft">
            <div><h2 className="h3">Where it stands</h2><p className="mt-3">{project.standing}</p></div>
            <div><h2 className="h3">Technologies</h2><p className="mt-3">{project.tech.join(", ")}</p></div>
          </div>
        </div>
        {project.builds && (
          <section className="mt-14">
            <h2 className="h3">The builds</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {project.builds.map((build) => (
                <li key={build.name} className="flex flex-col items-start rounded-3xl bg-raised p-6 sm:p-7">
                  <StatusBadge status={build.status} />
                  <h3 className="mt-4 font-display text-2xl text-ink">{build.name}</h3>
                  <p className="mt-2 text-lg text-ink-soft">{build.text}</p>
                  <p className="mt-3 text-sky">{build.tech.join(", ")}</p>
                  <div className="mt-auto"><Links links={build.links} /></div>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="mt-14">
          <h2 className="h3">{project.featuresTitle}</h2>
          <ul className="mt-4 grid gap-x-10 text-lg sm:grid-cols-2 nav:grid-cols-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 border-b border-line py-3 text-ink">
                {project.featuresTitle !== "Planned features" && <LuCheck aria-hidden="true" size={18} className="shrink-0 text-sky" />}
                {feature}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <a href={projectPath(next.slug)} className="contact-field group mt-8 block py-12 sm:py-16">
        <span className="wrap block">
          <span className="block text-lg text-white/90">Next project</span>
          <span className="mt-1 block font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-tight text-white decoration-2 underline-offset-8 group-hover:underline">{next.name}</span>
        </span>
      </a>
    </article>
  );
}
