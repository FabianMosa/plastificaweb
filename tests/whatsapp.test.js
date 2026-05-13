import { describe, it, expect, beforeEach } from "vitest";
import { site_config } from "@/lib/site_config";
import { build_inquiry_url } from "@/lib/whatsapp";

describe("build_inquiry_url", () => {
  beforeEach(() => {
    site_config.telefono_whatsapp = "+56954123907";
  });

  it("retorna null si el teléfono es placeholder", () => {
    site_config.telefono_whatsapp = "__PENDIENTE_R1__";
    const url = build_inquiry_url({ nombre: "Juan", item: "cédula" });
    expect(url).toBeNull();
  });

  it("retorna null si el teléfono tiene menos de 8 dígitos", () => {
    site_config.telefono_whatsapp = "123";
    expect(build_inquiry_url({ nombre: "Juan", item: "cédula" })).toBeNull();
  });

  it("retorna URL con datos del formulario cuando hay teléfono válido", () => {
    site_config.telefono_whatsapp = "56912345678";

    const url = build_inquiry_url({
      nombre: "Juan",
      item: "una cédula",
      cantidad: "2",
      mensaje: "La necesito para mañana",
    });

    const decoded = decodeURIComponent(url.replace(/\+/g, " "));
    expect(url).toContain("https://wa.me/56912345678");
    expect(decoded).toContain("Juan");
    expect(decoded).toContain("una cédula");
    expect(decoded).toContain("2");
    expect(decoded).toContain("mañana");
  });

  it("omite campos vacíos en el mensaje", () => {
    site_config.telefono_whatsapp = "56912345678";

    const url = build_inquiry_url({
      nombre: "María",
      item: "fotos",
    });

    const decoded = decodeURIComponent(url.replace(/\+/g, " "));
    expect(decoded).toContain("María");
    expect(decoded).toContain("fotos");
    expect(decoded).not.toContain("Cantidad");
  });
});
