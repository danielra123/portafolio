import { aboutText } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="sobre-mi" aria-label="Sobre mí" className="scroll-mt-20 border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Perfil Profesional"
            description="Una trayectoria que conecta desarrollo de software, datos y visualización de información."
          >
            Sobre mí
          </SectionHeading>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Main bio card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-2">
              <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                {aboutText}
              </p>
            </div>

            {/* Quick Summary Sidebar */}
            <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Datos clave
                </h3>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="border-b border-border/70 pb-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Ubicación</dt>
                    <dd className="mt-1 font-medium text-foreground">Bogotá, Colombia</dd>
                  </div>
                  <div className="border-b border-border/70 pb-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Disponibilidad</dt>
                    <dd className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-foreground">
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
                        Inmediata
                      </span>
                      <span className="text-muted">·</span>
                      <span>Remoto o presencial</span>
                    </dd>
                  </div>
                  <div className="border-b border-border/70 pb-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Idiomas</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-foreground">Español · Nativo</span>
                      <span className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-foreground">Inglés · B1</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">Metodologías</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {["Scrum", "Agile", "Git Flow"].map((method) => (
                        <span key={method} className="rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent">{method}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-border/60">
                <a
                  href="#contacto"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-surface py-2.5 text-xs font-semibold text-foreground border border-border hover:border-accent hover:bg-surface-hover transition-colors"
                >
                  Conectar conmigo &rarr;
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
