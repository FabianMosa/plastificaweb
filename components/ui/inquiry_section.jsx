"use client";

import { useState } from "react";
import { build_inquiry_url } from "@/lib/whatsapp";

/**
 * Formulario de consulta que abre WhatsApp con los datos precompuestos.
 * No requiere backend — todo va directo al WhatsApp del negocio.
 * @returns {import("react").ReactElement}
 */
export function InquirySection() {
  const [form, setForm] = useState({ nombre: "", item: "", cantidad: "", mensaje: "" });
  const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));

  function handleChange(field) {
    return (/** @type {import("react").ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} */ e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    };
  }

  function validate() {
    /** @type {Record<string, string>} */
    const errs = {};
    if (!form.nombre.trim()) errs.nombre = "Decinos tu nombre";
    if (!form.item.trim()) errs.item = "Contanos qué querés plastificar";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(/** @type {import("react").FormEvent} */ e) {
    e.preventDefault();
    if (!validate()) return;

    const url = build_inquiry_url(form);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <section id="contacto" className="scroll-mt-24 border-y border-brand-100 bg-surface-subtle py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">Consultános sin compromiso</h2>
        <p className="mt-2 text-ink-medium sm:text-lg">
          Completá el formulario y te redirigimos a WhatsApp con tu consulta lista para enviar.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
          {/* Nombre */}
          <div>
            <label htmlFor="inq-nombre" className="block text-sm font-semibold text-ink">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              id="inq-nombre"
              type="text"
              value={form.nombre}
              onChange={handleChange("nombre")}
              placeholder="Tu nombre"
              className={`mt-1.5 block w-full rounded-xl border-2 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand-500 ${
                errors.nombre ? "border-red-400" : "border-brand-200"
              }`}
            />
            {errors.nombre && (
              <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>
            )}
          </div>

          {/* Qué plastificar */}
          <div>
            <label htmlFor="inq-item" className="block text-sm font-semibold text-ink">
              ¿Qué querés plastificar? <span className="text-red-500">*</span>
            </label>
            <input
              id="inq-item"
              type="text"
              value={form.item}
              onChange={handleChange("item")}
              placeholder="Ej: cédula, menú, recetario, foto…"
              className={`mt-1.5 block w-full rounded-xl border-2 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand-500 ${
                errors.item ? "border-red-400" : "border-brand-200"
              }`}
            />
            {errors.item && (
              <p className="mt-1 text-xs text-red-500">{errors.item}</p>
            )}
          </div>

          {/* Cantidad */}
          <div>
            <label htmlFor="inq-cantidad" className="block text-sm font-semibold text-ink">
              Cantidad aproximada <span className="text-ink-muted">(opcional)</span>
            </label>
            <input
              id="inq-cantidad"
              type="text"
              value={form.cantidad}
              onChange={handleChange("cantidad")}
              placeholder="Ej: 5 unidades"
              className="mt-1.5 block w-full rounded-xl border-2 border-brand-200 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand-500"
            />
          </div>

          {/* Mensaje adicional */}
          <div>
            <label htmlFor="inq-mensaje" className="block text-sm font-semibold text-ink">
              Mensaje adicional <span className="text-ink-muted">(opcional)</span>
            </label>
            <textarea
              id="inq-mensaje"
              rows={3}
              value={form.mensaje}
              onChange={handleChange("mensaje")}
              placeholder="Medidas, urgencia, cualquier detalle…"
              className="mt-1.5 block w-full resize-y rounded-xl border-2 border-brand-200 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] sm:w-auto sm:text-base"
          >
            Consultar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
