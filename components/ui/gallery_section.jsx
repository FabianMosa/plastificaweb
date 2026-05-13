/**
 * @typedef {Object} GalleryItem
 * @property {string} nombre - Nombre visible del item
 * @property {string} img - Nombre del archivo SVG en /images/galeria/
 * @property {string} alt - Texto alternativo descriptivo
 */

/** @type {GalleryItem[]} */
const gallery_items = [
  { nombre: "Cédula / carnet", img: "cedula.svg", alt: "Ilustración de cédula de identidad plastificada con brillo característico" },
  { nombre: "Recetarios", img: "recetario.svg", alt: "Ilustración de recetario médico plastificado con formato profesional" },
  { nombre: "Menús", img: "menu.svg", alt: "Ilustración de carta de menú plastificada con diseño de restaurante" },
  { nombre: "Diplomas", img: "diploma.svg", alt: "Ilustración de diploma plastificado con sello y firmas" },
  { nombre: "Fotos", img: "foto.svg", alt: "Ilustración de fotografía plastificada estilo polaroid con paisaje" },
  { nombre: "Tarjetas", img: "tarjeta.svg", alt: "Ilustración de tarjeta de presentación plastificada con datos de contacto" },
];

/**
 * Galería visual ilustrativa de documentos plastificados.
 * Las imágenes SVG muestran el resultado final con efecto de laminado.
 * @returns {import("react").ReactElement}
 */
export function GallerySection() {
  return (
    <section id="galeria" className="scroll-mt-24 border-y border-brand-100 bg-surface-subtle py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">Qué puedes plastificar</h2>
        <p className="mt-2 max-w-2xl text-ink-medium sm:text-lg">
          Cosas del día a día que cobran otra vida con una capa de protección.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
          {gallery_items.map((item) => (
            <li key={item.img}>
              <figure className="group overflow-hidden rounded-2xl border border-brand-200/80 bg-white shadow-sm transition hover:shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 to-surface">
                  <img
                    src={`/images/galeria/${item.img}`}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 rounded-t-lg bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm">
                    <span className="block text-sm font-semibold text-ink">{item.nombre}</span>
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
