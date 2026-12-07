"use client";
// Parte interativa da página da ferramenta: recebe os arquivos da cesta,
// mostra a fila e chama a função da ferramenta quando o usuário clica no botão.
import { useState } from "react";
import Cesta from "@/components/Cesta";
import { estaPronta } from "@/lib/fase";
import { juntarPdfs } from "@/lib/pdf/juntar";
import { baixar } from "@/lib/baixar";

interface Props {
  slug: string;
  aceita: string;
  varios: boolean;
}

export default function AreaFerramenta({ slug, aceita, varios }: Props) {
  // useState guarda dados que, quando mudam, fazem o React redesenhar a tela.
  const [arquivos, setArquivos] = useState<File[]>([]);
  const [trabalhando, setTrabalhando] = useState(false);
  const [erro, setErro] = useState("");

  // Troca o arquivo de posição i com o vizinho (de = -1 sobe, +1 desce).
  function mover(i: number, de: number) {
    setArquivos((lista) => {
      const nova = [...lista]; // nunca alteramos o estado direto: criamos uma cópia
      [nova[i], nova[i + de]] = [nova[i + de], nova[i]];
      return nova;
    });
  }

  async function juntar() {
    setTrabalhando(true);
    setErro("");
    try {
      const bytes = await juntarPdfs(arquivos);
      baixar(bytes, "basketpdf-juntado.pdf");
    } catch (e) {
      // PDF com senha ou corrompido cai aqui. Mostramos uma mensagem em vez de quebrar a página.
      console.error(e);
      setErro("Não consegui ler um dos arquivos. Ele pode estar protegido por senha ou corrompido.");
    } finally {
      setTrabalhando(false);
    }
  }

  return (
    <>
      <Cesta aceita={aceita} varios={varios} onArquivo={(a) => setArquivos((lista) => [...lista, a])} />

      {estaPronta(slug) && slug === "juntar-pdf" && (
        <section className="painel">
          <h2>Ordem dos arquivos</h2>
          {arquivos.length === 0 && <p className="dica">Arremesse pelo menos 2 PDFs na cesta.</p>}
          <ol className="fila">
            {arquivos.map((a, i) => (
              // key ajuda o React a saber qual item é qual quando a lista muda de ordem
              <li key={`${a.name}-${a.lastModified}-${i}`}>
                <span className="nome">{a.name}</span>
                <button type="button" onClick={() => mover(i, -1)} disabled={i === 0} aria-label={`Subir ${a.name}`}>↑</button>
                <button type="button" onClick={() => mover(i, 1)} disabled={i === arquivos.length - 1} aria-label={`Descer ${a.name}`}>↓</button>
                <button type="button" onClick={() => setArquivos((l) => l.filter((_, j) => j !== i))} aria-label={`Remover ${a.name}`}>✕</button>
              </li>
            ))}
          </ol>
          <button type="button" className="acao" onClick={juntar} disabled={arquivos.length < 2 || trabalhando}>
            {trabalhando ? "Juntando..." : "Juntar e baixar"}
          </button>
          {erro && <p className="erro" role="alert">{erro}</p>}
        </section>
      )}
    </>
  );
}
