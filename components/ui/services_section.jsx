const items = [
  {
    titulo: "Termolaminado",
    texto:
      "Protección con película térmica para que duren carnets, menús, fotos y documentos importantes.",
    icon: "📄",
  },
  {
    titulo: "Impresión",
    texto:
      "Te ayudamos con impresión en color o blanco y negro para que lleves todo listo a plastificar.",
    icon: "🖨️",
  },
];

/**
 * Tarjetas de servicios principales y secundarios.
 * @returns {import("react").ReactElement}
 */
export function ServicesSection() {
  return (
    <section id="servicios" className="scroll-mt-24 bg-surface py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">Lo que hacemos</h2>
        <p className="mt-2 max-w-2xl text-ink-medium sm:text-lg">
          Servicio cercano, pensado para familias, estudiantes y pequeños negocios del barrio.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.titulo}
              className="flex gap-4 rounded-2xl border border-brand-200 bg-surface-subtle p-6 shadow-sm transition hover:border-brand-400 hover:shadow-md"
            >
              <span className="text-3xl" aria-hidden>
                {item.icon}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{item.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-medium sm:text-base">{item.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
