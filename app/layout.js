import { Analytics } from "@vercel/analytics/react";
import { Inter } from "next/font/google";
import { get_nombre_marca_para_ui, get_eslogan_para_ui } from "@/lib/site_display";
import { LocalBusinessJsonLd } from "@/components/shared/json_ld";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const nombre_marca = get_nombre_marca_para_ui();
const descripcion_sitio = get_eslogan_para_ui();
const titulo_sitio = `${nombre_marca} — Termolaminado`;

/** @type {import("next").Metadata} */
export const metadata = {
  title: titulo_sitio,
  description: descripcion_sitio,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  openGraph: {
    title: titulo_sitio,
    description: descripcion_sitio,
    siteName: nombre_marca,
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${nombre_marca} — Termolaminado de documentos hasta tamaño oficio`,
      },
    ],
  },
  icons: {
    icon: "/icon.svg",
  },
};

/**
 * Layout raíz: fuentes, idioma español, analítica Vercel.
 * @param {{ children: import("react").ReactNode }} props
 * @returns {import("react").ReactElement}
 */
export default function root_layout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.className} min-h-dvh antialiased`}>
        {children}
        <Analytics />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
