/** @type {import('next').NextConfig} */
const next_config = {
  /**
   * Security headers aplicados a todas las rutas.
   * Política restrictiva pero compatible con Tailwind (style-src 'unsafe-inline')
   * y el Analytics de Vercel (connect-src).
   */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "style-src 'unsafe-inline' 'self'",
              "img-src 'self' data: blob:",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "connect-src 'self' https://*.vercel-insights.com",
              "font-src 'self'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default next_config;
