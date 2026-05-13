import { site_config } from "@/lib/site_config";
import { build_whatsapp_url } from "@/lib/utils";

/**
 * @typedef {Object} InquiryData
 * @property {string} nombre
 * @property {string} item - qué quiere plastificar
 * @property {string} [cantidad]
 * @property {string} [mensaje]
 */

/**
 * Compone el mensaje de consulta a partir del formulario y genera URL de WhatsApp.
 * @param {InquiryData} data
 * @returns {string|null} URL de WhatsApp o null si no hay teléfono configurado
 */
export function build_inquiry_url(data) {
  const tel = site_config.telefono_whatsapp;
  if (typeof tel !== "string" || tel.includes("__PENDIENTE") || tel.replace(/\D/g, "").length < 8) {
    return null;
  }

  const lines = [`Hola, soy ${data.nombre}.`];
  lines.push(`Quiero plastificar: ${data.item}.`);
  if (data.cantidad) {
    lines.push(`Cantidad: ${data.cantidad}.`);
  }
  if (data.mensaje) {
    lines.push(data.mensaje);
  }

  return build_whatsapp_url(tel, lines.join("\n"));
}
