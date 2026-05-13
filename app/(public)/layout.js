import { SiteFooter } from "@/components/shared/site_footer";
import { SiteHeader } from "@/components/shared/site_header";
import { WhatsappCtaButton } from "@/components/ui/whatsapp_cta_button";

/**
 * Layout del grupo de rutas públicas (SEO, landing) con cabecera, pie y botón flotante.
 * @param {{ children: import("react").ReactNode }} props
 * @returns {import("react").ReactElement}
 */
export default function public_layout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter />
      <WhatsappCtaButton />
    </div>
  );
}
