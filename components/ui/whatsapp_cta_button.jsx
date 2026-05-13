import { get_whatsapp_href_o_null } from "@/lib/site_display";

/**
 * Icono SVG de WhatsApp.
 * @param {{ className?: string }} props
 */
function WhatsappIcon({ className = "h-6 w-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/**
 * Botón flotante de WhatsApp con animación pulse y label emergente.
 * Si el teléfono no está configurado, se muestra igual con un indicador visual.
 * Es el único punto de contacto directo por WhatsApp en todo el sitio.
 * @returns {import("react").ReactElement}
 */
export function WhatsappCtaButton() {
  const href = get_whatsapp_href_o_null();
  const configurado = href !== null;

  const tooltip_texto = configurado
    ? "Chateá con nosotros"
    : "Configurá telefono_whatsapp en lib/site_config.js";

  const boton_clases = configurado
    ? "bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe57] hover:scale-110 hover:shadow-xl"
    : "bg-brand-300 text-white/70 shadow cursor-not-allowed";

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-8 sm:right-8">
      {/* Tooltip / label */}
      <div className="absolute bottom-full right-0 mb-3 hidden items-center gap-2 sm:flex">
        <span className="whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white shadow-lg">
          {tooltip_texto}
        </span>
        <div className="h-0 w-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-ink" />
      </div>

      {/* Anillo de pulse (solo cuando está configurado) */}
      {configurado && (
        <div className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
      )}

      {/* Anillo punteado cuando NO está configurado */}
      {!configurado && (
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-400 opacity-60" />
      )}

      {/* Botón */}
      <a
        {...(configurado
          ? { href, target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={`relative flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:h-16 sm:w-16 ${boton_clases}`}
        aria-label={configurado ? "Abrir WhatsApp" : "WhatsApp pendiente de configurar"}
        title={configurado ? "Abrir WhatsApp" : "Configurá telefono_whatsapp en lib/site_config.js"}
      >
        <WhatsappIcon className="h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
