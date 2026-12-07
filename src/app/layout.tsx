// layout.tsx é a "moldura" de todas as páginas: o que está aqui aparece no site inteiro.
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// next/font baixa a fonte no momento do build e serve junto com o site,
// sem depender do Google em tempo real (mais rápido e mais privado).
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--font-figtree" });

// Metadata vira as tags <title> e <meta> do HTML, que o Google lê.
export const metadata: Metadata = {
  title: { default: "BasketPDF: ferramentas de PDF grátis", template: "%s | BasketPDF" },
  description: "Junte, divida, comprima e converta PDFs de graça. A maioria das ferramentas roda no seu navegador: seus arquivos não saem do computador.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={figtree.variable}>
      <body>
        <header className="site-topo">
          <Link href="/" className="logo" aria-label="BasketPDF, página inicial">
            <Bola />
            Basket<span>PDF</span>
          </Link>
          <nav>
            <Link href="/#ferramentas">Ferramentas</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="site-rodape">
          BasketPDF é gratuito e de código aberto. Ferramentas com o selo “Roda no seu navegador” processam tudo localmente — seus arquivos nunca saem do seu dispositivo. © 2026 Maycon.
        </footer>
      </body>
    </html>
  );
}

// Um componente pequeno: o ícone de bola de basquete do logo, desenhado em SVG.
function Bola() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="var(--orange)" />
      <g fill="none" stroke="#14161c" strokeWidth="1.6">
        <circle cx="16" cy="16" r="14" />
        <path d="M2 16h28M16 2v28M6 6c5 5 5 15 0 20M26 6c-5 5-5 15 0 20" />
      </g>
    </svg>
  );
}
