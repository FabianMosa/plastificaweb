import { get_nombre_marca_para_ui } from "@/lib/site_display";

/**
 * Marca textual provisional hasta que @marketing entregue logo definitivo.
 * @returns {import("react").ReactElement}
 */
export function Logo() {
  return (
    <span className="inline-block font-semibold tracking-tight text-brand-700 text-lg sm:text-xl md:text-2xl">
      {get_nombre_marca_para_ui()}
    </span>
  );
}
