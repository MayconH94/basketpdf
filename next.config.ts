import type { NextConfig } from "next";

// output: "export" transforma o site em arquivos estáticos (HTML, CSS, JS) na pasta `out/`.
// Assim ele pode ser hospedado de graça no Cloudflare Pages: não existe servidor Node rodando.
// trailingSlash gera /juntar-pdf/index.html, o formato que hospedagens estáticas entendem melhor.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
