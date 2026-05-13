import { build_whatsapp_url } from "@/lib/utils";
import { site_config } from "@/lib/site_config";

/**
 * Nombre comercial para mostrar en UI mientras existan placeholders R1.
 * @returns {string}
 */
export function get_nombre_marca_para_ui() {
  const raw = site_config.nombre_negocio;
  if (typeof raw === "string" && raw.includes("__PENDIENTE")) {
    return ". Plastifica";
  }
  return String(raw);
}

/**
 * Eslogan corto para hero y meta; usa fallback si R1 no está definido.
 * @returns {string}
 */
export function get_eslogan_para_ui() {
  const raw = site_config.eslogan;
  if (typeof raw === "string" && raw.includes("__PENDIENTE")) {
    return "Termolaminado familiar — protegemos tus documentos hasta tamaño oficio.";
  }
  return String(raw);
}

/**
 * URL de WhatsApp lista para usar, o null si el número aún es placeholder.
 * @returns {string|null}
 */
export function get_whatsapp_href_o_null() {
  const tel = site_config.telefono_whatsapp;
  if (typeof tel !== "string" || tel.includes("__PENDIENTE") || tel.replace(/\D/g, "").length < 8) {
    return null;
  }
  return build_whatsapp_url(tel, site_config.mensaje_whatsapp_default);
}
