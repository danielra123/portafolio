import { projects } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Projects() {
  return (
    <section id="proyectos" aria-label="Proyectos" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Trabajo seleccionado"
            description="Proyectos que muestran cómo conecto aplicaciones, bases de datos y análisis de información."
          >
            Proyectos
          </SectionHeading>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delayMs={index * 45} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{project.category}</span>
                  <span className="text-xs text-muted">{project.technologies.slice(0, 3).join(" · ")}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{project.context}</p>

                <ul className="mt-5 flex-1 space-y-3 text-sm leading-6 text-foreground/90">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted">{tech}</li>
                  ))}
                </ul>

                {(project.liveUrl || project.repository) && (
                  <div className="mt-5 flex flex-wrap gap-4">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-accent hover:underline">Abrir proyecto ↗</a>
                    )}
                    {project.repository && (
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Abrir repositorio GitHub de ${project.title}`}
                        className="inline-flex min-h-9 items-center rounded-lg border border-accent/40 bg-accent/10 px-3 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        Repositorio en GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
