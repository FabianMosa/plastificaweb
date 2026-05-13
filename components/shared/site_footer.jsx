import { site_config } from "@/lib/site_config";
import { get_nombre_marca_para_ui } from "@/lib/site_display";

/**
 * Pie de página con datos de contacto (placeholders visibles hasta completar R3–R4).
 * @returns {import("react").ReactElement}
 */
export function SiteFooter() {
  const ciudad_ok = !String(site_config.ciudad).includes("__PENDIENTE");
  const direccion_ok = !String(site_config.direccion).includes("__PENDIENTE");
  const horarios_ok = !String(site_config.horarios).includes("__PENDIENTE");

  return (
    <footer
      id="contacto"
      className="mt-auto border-t border-brand-200 bg-ink text-surface-subtle"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="font-semibold text-white">
            {get_nombre_marca_para_ui()}
          </p>
          <p className="mt-2 text-sm text-surface-subtle/90">
            {site_config.servicio_principal} e {site_config.servicio_secundario}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">
            Ubicación
          </p>
          <p className="mt-2 text-sm">
            {ciudad_ok
              ? site_config.ciudad
              : "Ciudad — configurar en site_config"}
          </p>
          <p className="mt-1 text-sm text-surface-subtle/80">
            {direccion_ok
              ? site_config.direccion
              : "Dirección — configurar en site_config"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-300">
            Horario
          </p>
          <p className="mt-2 text-sm">
            {horarios_ok
              ? site_config.horarios
              : "Horarios — configurar en site_config"}
          </p>
        </div>
      </div>
      <div className="border-t border-ink-medium/50 py-4 text-center text-xs text-surface-subtle/70">
        © {new Date().getFullYear()} {get_nombre_marca_para_ui()}. Dev{" "}
        <a
          href="https://www.linkedin.com/in/bernardo-morales-848517310/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm font-semibold text-gold-500 underline decoration-gold-500/60 underline-offset-4 transition-colors duration-200 hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Bernardo Morales.
        </a>{" "}
        Sitio informativo.
      </div>
    </footer>
  );
}
