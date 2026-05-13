/**
 * Construye la URL de WhatsApp (wa.me) a partir del número y un mensaje opcional.
 * @param {string} numero - Teléfono en formato internacional (+prefijo) o solo dígitos.
 * @param {string} [mensaje] - Texto prellenado (se codifica para URL).
 * @returns {string} URL https://wa.me/…
 */
export function build_whatsapp_url(numero, mensaje = "") {
  const solo_digitos = String(numero).replace(/\D/g, "");
  const base = `https://wa.me/${solo_digitos}`;
  if (!String(mensaje).trim()) {
    return base;
  }
  const params = new URLSearchParams();
  params.set("text", String(mensaje));
  return `${base}?${params.toString()}`;
}
