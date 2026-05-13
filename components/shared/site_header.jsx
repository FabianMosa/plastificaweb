import { Logo } from "@/components/shared/logo";

const nav_items = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Qué plastificar" },
  { href: "#tamanos", label: "Tamaños" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * Barra superior fija con marca y anclas a secciones.
 * @returns {import("react").ReactElement}
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-200/80 bg-surface-subtle/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600">
          <Logo />
        </a>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-1 sm:gap-2">
          {nav_items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-medium transition hover:bg-brand-100 hover:text-brand-800 sm:text-base"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
