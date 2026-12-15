import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        // El aviso de datos ya no es una pantalla del panel: se acepta al crear la cuenta y se lee desde Ayuda.
        source: "/dashboard/aviso-de-datos",
        destination: "/dashboard/ayuda",
        permanent: false,
      },
      {
        // Antigua pantalla de acceso duplicada. Se mantiene la URL viva para enlaces
        // y redirecciones existentes, pero se muestra el acceso institucional único.
        source: "/conexion",
        destination: "/",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            // CSP básica: impide incrustar el sitio en otra página, cambiar la base de
            // los enlaces, cargar plugins y enviar formularios a otros dominios.
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
          },
        ],
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
