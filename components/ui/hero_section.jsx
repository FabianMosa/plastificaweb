import { get_eslogan_para_ui } from "@/lib/site_display";

/**
 * Hero principal con gradiente, titular y CTA.
 * @returns {import("react").ReactElement}
 */
export function HeroSection() {
  const eslogan = get_eslogan_para_ui();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-brand-200/60 bg-gradient-to-br from-brand-100 via-surface-subtle to-brand-50"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl sm:h-96 sm:w-96"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <p className="inline-flex rounded-full border border-brand-300/80 bg-white/60 px-3 py-1 text-xs font-medium text-brand-800 shadow-sm backdrop-blur sm:text-sm">
          Tamaño máximo · oficio
        </p>
        <h1 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-6xl">
          Plastifica lo importante,{" "}
          <span className="text-brand-700">con calidad de taller</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-medium sm:text-lg md:text-xl">
          {eslogan}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:text-base"
          >
            Consultar ahora
          </a>
          <a
            href="#galeria"
            className="inline-flex items-center justify-center rounded-xl border-2 border-brand-600 bg-white/80 px-6 py-3.5 text-center text-sm font-semibold text-brand-800 shadow-sm transition hover:bg-brand-50 sm:text-base"
          >
            Ver ejemplos
          </a>
        </div>
      </div>
    </section>
  );
}
