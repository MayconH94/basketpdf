// layout.tsx é a "moldura" de todas as páginas: o que está aqui aparece no site inteiro.
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Link from "next/link";
import Logo from "@/components/Logo";
import BotaoTema from "@/components/BotaoTema";
import "./globals.css";

// next/font baixa a fonte no momento do build e serve junto com o site,
// sem depender do Google em tempo real (mais rápido e mais privado).
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--font-figtree" });

// Metadata vira as tags <title> e <meta> do HTML, que o Google lê.
export const metadata: Metadata = {
  title: { default: "BasketPDF: ferramentas de PDF grátis", template: "%s | BasketPDF" },
  description: "Junte, divida, comprima e converta PDFs de graça. A maioria das ferramentas roda no seu navegador: seus arquivos não saem do computador.",
};

// Script que roda no <head>, ANTES da primeira pintura da tela: se o usuário já
// escolheu um tema (localStorage "tema"), coloca data-theme no <html> na hora.
// Assim o site não abre claro e "pisca" para o escuro.
const scriptTema = `(function(){try{var t=localStorage.getItem("tema");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // suppressHydrationWarning: o script muda o data-theme do <html> antes do React chegar, e isso é esperado.
  return (
    <html lang="pt-BR" className={figtree.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>
        <header className="site-topo">
          <Link href="/" className="logo" aria-label="BasketPDF, página inicial">
            <Logo />
          </Link>
          <nav>
            <Link href="/#ferramentas">Ferramentas</Link>
            <BotaoTema />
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
