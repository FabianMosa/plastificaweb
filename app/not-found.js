import Link from "next/link";

/**
 * Página 404 personalizada con diseño acorde a la marca.
 * @returns {import("react").ReactElement}
 */
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface px-4 text-center">
      <h1 className="text-7xl font-bold tracking-tight text-brand-600 sm:text-8xl">
        404
      </h1>
      <p className="mt-4 text-xl text-ink-medium sm:text-2xl">
        Página no encontrada
      </p>
      <p className="mt-2 max-w-md text-sm text-ink-muted sm:text-base">
        La página que buscás no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
