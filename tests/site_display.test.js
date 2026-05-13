import { describe, it, expect, beforeEach } from "vitest";
import { site_config } from "@/lib/site_config";

/**
 * Restaura campos de `site_config` usados en estos tests para evitar estado compartido entre casos.
 */
function reset_site_config_para_tests() {
  site_config.nombre_negocio = "__PENDIENTE_R1__";
  site_config.eslogan = "__PENDIENTE_R1__";
  site_config.telefono_whatsapp = "+56954123907";
  site_config.mensaje_whatsapp_default =
    "Hola, quiero información sobre termolaminado (tamaño máximo oficio).";
}

beforeEach(() => {
  reset_site_config_para_tests();
});

describe("get_nombre_marca_para_ui", () => {
  it("retorna 'Plastifica' cuando hay placeholder __PENDIENTE__", async () => {
    const { get_nombre_marca_para_ui } = await import("@/lib/site_display");
    expect(get_nombre_marca_para_ui()).toBe("Plastifica");
  });

  it("retorna el nombre real cuando no hay placeholder", async () => {
    site_config.nombre_negocio = "Mi Negocio";
    const { get_nombre_marca_para_ui } = await import("@/lib/site_display");
    expect(get_nombre_marca_para_ui()).toBe("Mi Negocio");
  });
});

describe("get_eslogan_para_ui", () => {
  it("retorna fallback cuando hay placeholder", async () => {
    const { get_eslogan_para_ui } = await import("@/lib/site_display");
    const result = get_eslogan_para_ui();
    expect(result).toContain("Termolaminado familiar");
  });

  it("retorna el eslogan real cuando no hay placeholder", async () => {
    site_config.eslogan = "Plastificamos tus documentos";
    const { get_eslogan_para_ui } = await import("@/lib/site_display");
    expect(get_eslogan_para_ui()).toBe("Plastificamos tus documentos");
  });
});

describe("get_whatsapp_href_o_null", () => {
  it("retorna null cuando el número es placeholder", async () => {
    site_config.telefono_whatsapp = "__PENDIENTE_R1__";
    const { get_whatsapp_href_o_null } = await import("@/lib/site_display");
    expect(get_whatsapp_href_o_null()).toBeNull();
  });

  it("retorna null cuando el número tiene menos de 8 dígitos", async () => {
    site_config.telefono_whatsapp = "123";
    const { get_whatsapp_href_o_null } = await import("@/lib/site_display");
    expect(get_whatsapp_href_o_null()).toBeNull();
  });

  it("retorna URL cuando el número es válido", async () => {
    site_config.telefono_whatsapp = "56912345678";
    const { get_whatsapp_href_o_null } = await import("@/lib/site_display");
    const url = get_whatsapp_href_o_null();
    expect(url).toContain("https://wa.me/56912345678");
    expect(url).toContain("text=");
  });
});
