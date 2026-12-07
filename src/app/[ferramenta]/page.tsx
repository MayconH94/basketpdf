// Rota dinâmica: a pasta [ferramenta] faz UMA página servir para TODAS as ferramentas.
// O pedaço do endereço (ex.: "juntar-pdf") chega em `params.ferramenta`.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FERRAMENTAS, ROTULO_ONDE, acharFerramenta } from "@/lib/ferramentas";
import { estaPronta } from "@/lib/fase";
import AreaFerramenta from "./AreaFerramenta";

// Lista de páginas que o build deve gerar: uma por ferramenta (35 arquivos HTML).
// Como o site é estático, toda página precisa existir antes de ir para o ar.
export function generateStaticParams() {
  return FERRAMENTAS.map((f) => ({ ferramenta: f.slug }));
}

// Título e descrição de cada página, para o Google e para a aba do navegador.
export async function generateMetadata({ params }: PageProps<"/[ferramenta]">): Promise<Metadata> {
  const f = acharFerramenta((await params).ferramenta);
  return f ? { title: f.nome, description: f.descricao } : {};
}

export default async function PaginaFerramenta({ params }: PageProps<"/[ferramenta]">) {
  const f = acharFerramenta((await params).ferramenta);
  if (!f) notFound();

  const pronta = estaPronta(f.slug);

  return (
    <div className="conteudo estreito">
      <div className="ferramenta-topo">
        <Link href="/" className="voltar">← Todas as ferramentas</Link>
        <h1>{f.nome}</h1>
        <p>{f.descricao}</p>
        <div className="etiquetas">
          <span className={`etiqueta ${f.onde}`}>{ROTULO_ONDE[f.onde]}</span>
        </div>
      </div>

      {!pronta && (
        <p className="aviso">
          Esta ferramenta chega na fase {f.fase} do projeto. Por enquanto, a cesta só recebe os arquivos para você testar o arremesso.
        </p>
      )}

      <AreaFerramenta slug={f.slug} aceita={f.aceita} varios={f.varios} />
    </div>
  );
}
