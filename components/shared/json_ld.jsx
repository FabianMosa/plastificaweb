import { site_config } from "@/lib/site_config";
import { get_nombre_marca_para_ui } from "@/lib/site_display";

/**
 * Componente que inyecta Structured Data (JSON-LD) para SEO.
 * Usa schema.org/LocalBusiness con los datos del negocio.
 * Omite campos que aún sean placeholders.
 * @returns {import("react").ReactElement|null}
 */
export function LocalBusinessJsonLd() {
  const nombre = get_nombre_marca_para_ui();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  /** @type {Record<string, unknown>} */
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: nombre,
    description: "Servicio de termolaminado familiar. Tamaño máximo oficio.",
    url: baseUrl,
  };

  if (
    typeof site_config.telefono_whatsapp === "string" &&
    !site_config.telefono_whatsapp.includes("__PENDIENTE")
  ) {
    ld.telephone = site_config.telefono_whatsapp;
  }

  if (
    typeof site_config.ciudad === "string" &&
    !site_config.ciudad.includes("__PENDIENTE")
  ) {
    ld.address = {
      "@type": "PostalAddress",
      addressLocality: site_config.ciudad,
    };
    if (
      typeof site_config.direccion === "string" &&
      !site_config.direccion.includes("__PENDIENTE")
    ) {
      ld.address.streetAddress = site_config.direccion;
    }
  }

  if (
    typeof site_config.horarios === "string" &&
    !site_config.horarios.includes("__PENDIENTE")
  ) {
    ld.openingHours = site_config.horarios;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}
