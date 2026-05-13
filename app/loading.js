/**
 * Loading state global mientras Next.js renderiza la página.
 * @returns {import("react").ReactElement}
 */
export default function Loading() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600"
        role="status"
        aria-label="Cargando…"
      />
    </div>
  );
}
