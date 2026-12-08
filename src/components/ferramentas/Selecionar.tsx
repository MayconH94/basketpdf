"use client";
// UM painel para DUAS ferramentas: Extrair e Remover páginas.
import { useEffect, useState } from "react";
import { contarPaginas } from "@/lib/pdf/dividir";
import { pdfComPaginas } from "@/lib/pdf/selecionar";
import { paginasDe } from "@/lib/intervalos";
import { baixar } from "@/lib/baixar";
import CampoPaginas from "@/components/CampoPaginas";
import type { PainelProps } from "./tipos";

type Modo = "extrair" | "remover";

// Textos que mudam conforme o modo. Guardar num objeto evita encher o JSX de "if".
const TEXTOS = {
  extrair: { titulo: "Extrair", rotulo: "Páginas que você quer manter", botao: "Extrair e baixar", sufixo: "extraido" },
  remover: { titulo: "Remover páginas de", rotulo: "Páginas que você quer apagar", botao: "Remover e baixar", sufixo: "sem-paginas" },
};

function Selecionar({ arquivos, modo }: PainelProps & { modo: Modo }) {
  const arquivo = arquivos.at(-1);
  const t = TEXTOS[modo];

  const [total, setTotal] = useState(0);
  const [texto, setTexto] = useState("");
  const [trabalhando, setTrabalhando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!arquivo) return;
    let cancelado = false;
    contarPaginas(arquivo)
      .then((n) => { if (!cancelado) { setTotal(n); setTexto(""); setErro(""); } })
      .catch(() => { if (!cancelado) setErro("Não consegui ler este PDF. Ele pode ter senha ou estar corrompido."); });
    return () => { cancelado = true; };
  }, [arquivo]);

  async function executar() {
    if (!arquivo) return;
    setErro("");
    try {
      const escolhidas = paginasDe(texto, total);
      // Extrair: fica com as escolhidas. Remover: fica com todas MENOS as escolhidas.
      const manter = modo === "extrair"
        ? escolhidas
        : Array.from({ length: total }, (_, i) => i).filter((i) => !escolhidas.includes(i));
      if (manter.length === 0) throw new Error("Assim não sobra nenhuma página. Deixe pelo menos uma.");

      setTrabalhando(true);
      const nome = arquivo.name.replace(/\.pdf$/i, "") + `-${t.sufixo}.pdf`;
      baixar(await pdfComPaginas(arquivo, manter), nome);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Algo deu errado.");
    } finally {
      setTrabalhando(false);
    }
  }

  if (!arquivo) {
    return <section className="painel"><h2>{t.titulo}</h2><p className="dica">Arremesse um PDF na cesta.</p></section>;
  }

  return (
    <section className="painel">
      <h2>{t.titulo} {arquivo.name}</h2>
      {total > 0 && <p className="dica">Este PDF tem {total} páginas.</p>}
      <CampoPaginas rotulo={t.rotulo} valor={texto} aoMudar={setTexto} dica="Ex.: 2, 5-7" />
      <button type="button" className="acao" onClick={executar} disabled={!total || !texto.trim() || trabalhando}>
        {trabalhando ? "Processando..." : t.botao}
      </button>
      {erro && <p className="erro" role="alert">{erro}</p>}
    </section>
  );
}

// Duas "versões" do mesmo painel, uma para cada ferramenta.
export const Extrair = (props: PainelProps) => <Selecionar {...props} modo="extrair" />;
export const Remover = (props: PainelProps) => <Selecionar {...props} modo="remover" />;



