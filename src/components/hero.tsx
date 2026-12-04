import { cvOptions, heroPitch, identity } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="hero" aria-label="Presentación" className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="order-2 text-center sm:text-left lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Desarrollo de software <span className="px-1 text-muted">/</span> Datos y analítica
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {identity.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-muted sm:text-xl">
            Ingeniero de Sistemas
          </p>
          <div className="mt-6 max-w-2xl space-y-3 text-base leading-7 text-muted sm:text-lg">
            {heroPitch.map((line) => <p key={line}>{line}</p>)}
          </div>

          <div className="mt-8 max-w-2xl text-left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Elige tu versión del CV</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {cvOptions.map((cv) => (
                <a
                  key={cv.href}
                  href={cv.href}
                  download
                  aria-label={`Descargar CV de ${cv.label} (PDF)`}
                  className="group rounded-xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-accent/60 hover:bg-surface-hover"
                >
                  <span className="flex items-center justify-between gap-3 text-sm font-semibold text-foreground">
                    {cv.label}
                    <svg className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0 4-4m-4 4-4-4M5 20h14" />
                    </svg>
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">{cv.description}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:justify-start">
            <a href="#proyectos" className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90">
              Ver proyectos
            </a>
            <a href="#contacto" className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:bg-surface">
              Contactarme
            </a>
          </div>
          <p className="mt-5 text-sm text-muted">Bogotá, Colombia · Disponible para oportunidades remotas y presenciales</p>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[220px] sm:max-w-[260px] lg:order-2 lg:max-w-none">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-slate-900/5">
            <img src="/daniel-ramirez.jpg" alt={identity.name} className="aspect-[4/5] w-full object-cover object-top" />
          </div>
          <div className="absolute -bottom-4 -left-5 rounded-xl border border-border bg-background px-4 py-3 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Enfoque</p>
            <p className="mt-1 text-sm font-semibold text-foreground">Software + datos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
