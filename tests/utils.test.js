import { describe, it, expect } from "vitest";
import { build_whatsapp_url } from "@/lib/utils";

describe("build_whatsapp_url", () => {
  it("construye URL base con número de dígitos", () => {
    const url = build_whatsapp_url("56954123907");
    expect(url).toBe("https://wa.me/56954123907");
  });

  it("limpia caracteres no dígitos del número", () => {
    const url = build_whatsapp_url("+56 9 1234 5678");
    expect(url).toBe("https://wa.me/56912345678");
  });

  it("agrega mensaje como query param text", () => {
    const url = build_whatsapp_url("56912345678", "Hola, quiero info");
    expect(url).toContain("text=Hola%2C+quiero+info");
  });

  it("codifica caracteres especiales en el mensaje", () => {
    const url = build_whatsapp_url("56912345678", "¿Tienen precio? $500");
    expect(url).toContain("?text=");
    expect(url).not.toContain(" ");
    expect(url).not.toContain("¿");
  });

  it("no agrega query si el mensaje está vacío", () => {
    const url = build_whatsapp_url("56954123907", "");
    expect(url).toBe("https://wa.me/56954123907");
  });

  it("no agrega query si el mensaje es solo espacios", () => {
    const url = build_whatsapp_url("56954123907", "   ");
    expect(url).toBe("https://wa.me/56954123907");
  });

  it("trata el número como string aunque llegue sin typing", () => {
    const url = build_whatsapp_url(56954123907);
    expect(url).toBe("https://wa.me/56954123907");
  });
});
