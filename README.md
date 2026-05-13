# PlastificaWeb (`plastificaweb/`)

Si todavía tienes la carpeta antigua `web/` en la raíz del repo, bórrala tras comprobar que no necesitas nada de dentro (por ejemplo `Remove-Item -Recurse -Force web` en PowerShell desde la raíz de `libweb`). Trabaja solo en `plastificaweb/`.

Aplicación **Next.js** (App Router) + **Tailwind** del proyecto. La plantilla Cursor del repo vive en la raíz; el producto web vive aquí. La home es una **landing informativa** con hero, servicios, galería ilustrativa (placeholders), tamaños máximo oficio y botones WhatsApp (flotante + CTAs).

## Requisitos

- Node.js 20+

## Comandos

```bash
cd plastificaweb
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Copia `.env.example` a `.env.local` y define `NEXT_PUBLIC_SITE_URL` en producción (Open Graph / metadata).

## Estructura (perfil `next-tailwind`)

- `app/(public)/` — landing pública
- `app/api/health/` — healthcheck
- `components/{ui,forms,shared}/`
- `lib/` — `site_config.js`, `utils.js`
- `public/images/galeria/` — fotos del negocio (sustituir placeholders)

## Analítica

Incluye `@vercel/analytics` en `app/layout.js`. En Vercel se activa automáticamente; en local no envía tráfico relevante.
