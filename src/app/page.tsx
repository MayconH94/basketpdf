// Página inicial: a lista de todas as ferramentas, agrupadas.
// É um Server Component (não tem "use client"): roda só no build e vira HTML puro.
import Link from "next/link";
import Logo from "@/components/Logo";
import { FERRAMENTAS, GRUPOS, ROTULO_ONDE } from "@/lib/ferramentas";
import { estaPronta } from "@/lib/fase";

export default function Inicio() {
  return (
    <div className="conteudo">
      <section className="chamada">
        <div className="logo-grande">
          <Logo tamanho={96} />
        </div>
        <h1>Arremesse seu PDF na cesta.</h1>
        <p>Ferramentas de PDF grátis. A maioria roda no seu navegador, então seus arquivos nem saem do computador.</p>
      </section>

      <div id="ferramentas">
        {GRUPOS.map((grupo) => (
          <section key={grupo} className="grupo">
            <h2>{grupo}</h2>
            <div className="grade">
              {FERRAMENTAS.filter((f) => f.grupo === grupo).map((f) => (
                <Link key={f.slug} href={`/${f.slug}/`} className="ferramenta">
                  <strong>{f.nome}</strong>
                  <p>{f.descricao}</p>
                  <div className="etiquetas">
                    <span className={`etiqueta ${f.onde}`}>{ROTULO_ONDE[f.onde]}</span>
                    {!estaPronta(f.slug) && <span className="etiqueta">Em breve</span>}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
