import { describe, it, expect } from "vitest";
import { build_inquiry_url } from "@/lib/whatsapp";

describe("build_inquiry_url", () => {
  it("retorna null si el teléfono es placeholder", () => {
    const url = build_inquiry_url({ nombre: "Juan", item: "cédula" });
    expect(url).toBeNull();
  });

  it("retorna URL con datos del formulario cuando hay teléfono válido", async () => {
    const { site_config } = await import("@/lib/site_config");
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

  it("omite campos vacíos en el mensaje", async () => {
    const { site_config } = await import("@/lib/site_config");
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
