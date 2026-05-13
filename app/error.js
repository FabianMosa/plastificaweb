"use client";

/**
 * Error boundary global con opción de reintento.
 * @param {{ error: Error & { digest?: string }; reset: () => void }} props
 * @returns {import("react").ReactElement}
 */
export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface px-4 text-center">
      <h2 className="text-2xl font-bold text-ink sm:text-3xl">
        Algo salió mal
      </h2>
      <p className="mt-2 max-w-md text-sm text-ink-muted sm:text-base">
        Ocurrió un error inesperado. Si el problema persiste, contactanos por
        WhatsApp.
      </p>
      <button
        onClick={reset}
        className="mt-8 inline-flex items-center justify-center rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
