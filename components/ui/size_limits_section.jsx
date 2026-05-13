const sizes = [
  { label: "Carta / A4", desc: "Documentos estándar" },
  { label: "Oficio", desc: "Tamaño máximo en nuestro equipo", destacado: true },
];

/**
 * Bloque informativo sobre límite de tamaño (oficio máx.).
 * @returns {import("react").ReactElement}
 */
export function SizeLimitsSection() {
  return (
    <section id="tamanos" className="scroll-mt-24 bg-surface py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">Tamaños que trabajamos</h2>
        <p className="mt-2 max-w-2xl text-ink-medium sm:text-lg">
          Nuestra termolaminadora está preparada hasta formato <strong className="text-ink">oficio</strong>. Si
          traes algo más grande, te orientamos sin compromiso.
        </p>
        <ul className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          {sizes.map((row) => (
            <li
              key={row.label}
              className={`flex-1 min-w-[200px] rounded-2xl border-2 p-6 ${
                row.destacado
                  ? "border-brand-600 bg-gradient-to-br from-brand-50 to-brand-100 shadow-md"
                  : "border-brand-200 bg-surface-subtle"
              }`}
            >
              <p className="text-lg font-bold text-ink">{row.label}</p>
              <p className="mt-2 text-sm text-ink-medium sm:text-base">{row.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
