/**
 * Cierre con llamado a la acción que deriva al formulario de consulta.
 * El contacto directo por WhatsApp se hace desde el botón flotante.
 * @returns {import("react").ReactElement}
 */
export function CtaStripSection() {
  return (
    <section className="bg-gradient-to-r from-brand-600 to-brand-700 py-12 text-white sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">¿Listo para plastificar?</h2>
          <p className="mt-2 max-w-xl text-sm text-brand-100 sm:text-base">
            Dejanos tu consulta y te respondemos a la brevedad. También podés escribirnos directo por
            el botón flotante de WhatsApp.
          </p>
        </div>
        <a
          href="#contacto"
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-700 shadow transition hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
        >
          Dejar consulta
        </a>
      </div>
    </section>
  );
}
