import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { DevRunnerGame } from "@/components/dev-runner-game";

export default function MorePage() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
      >
        Saltar al contenido principal
      </a>
      <div id="top" />
      <Header />
      <main id="contenido" className="min-h-[70vh]">
        <section className="border-b border-border py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Un espacio para explorar
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Más
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              También me gusta experimentar con proyectos interactivos. Este juego reúne los temas que conectan mi trabajo en desarrollo de software y datos.
            </p>
          </div>
        </section>
        <DevRunnerGame />
      </main>
      <Footer />
    </>
  );
}
