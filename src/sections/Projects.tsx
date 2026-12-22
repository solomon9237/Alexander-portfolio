import { ProjectArt } from "../components/ProjectArt";
import { StatusBadge } from "../components/StatusBadge";
import { projects } from "../content";
import { usePaths } from "../lib/root";

export function Projects() {
  const { project: projectPath } = usePaths();
  return (
    <section id="projects" className="section bg-raised-soft">
      <div className="wrap">
        <h2 className="h2 reveal">Featured projects</h2>
        <p className="lead reveal">Each project is labelled with where it really stands. The pictures are illustrations of the ideas, not screenshots.</p>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} className="project-card group reveal relative flex flex-col">
              <div className="aspect-[8/5] overflow-hidden rounded-3xl" style={{ viewTransitionName: `art-${project.slug}` }}>
                <ProjectArt project={project} />
              </div>
              <div className="mt-5"><StatusBadge status={project.status} /></div>
              <h3 className="mt-3 font-display text-[26px] leading-tight text-ink">
                <a href={projectPath(project.slug)} className="decoration-electric decoration-2 underline-offset-6 group-hover:underline after:absolute after:inset-0 after:rounded-3xl">
                  {project.name}
                </a>
              </h3>
              <p className="mt-2 max-w-[56ch] text-lg text-ink-soft">{project.summary}</p>
              <p className="mt-3 text-sky">{project.tech.join(", ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
