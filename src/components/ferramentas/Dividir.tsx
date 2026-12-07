"use client";
// Painel da ferramenta Dividir PDF.
import { useEffect, useState } from "react";
import { contarPaginas, dividirPdf } from "@/lib/pdf/dividir";
import { cadaPagina, lerIntervalos } from "@/lib/intervalos";
import { baixar } from "@/lib/baixar";
import { zipar } from "@/lib/zipar";
import type { PainelProps } from "./tipos";

export default function Dividir({ arquivos }: PainelProps) {
  // Dividir trabalha com UM arquivo: usamos o último que caiu na cesta.
  const arquivo = arquivos.at(-1);

  const [total, setTotal] = useState(0); // número de páginas do PDF
  const [texto, setTexto] = useState("");
  const [umaPorArquivo, setUmaPorArquivo] = useState(false);
  const [trabalhando, setTrabalhando] = useState(false);
  const [erro, setErro] = useState("");

  // useEffect roda DEPOIS de desenhar a tela, sempre que `arquivo` muda.
  // Usamos para contar as páginas assim que o PDF chega.
  useEffect(() => {
    if (!arquivo) return;
    let cancelado = false; // se outro arquivo chegar antes de terminar, ignoramos o resultado velho
    contarPaginas(arquivo)
      .then((n) => { if (!cancelado) { setTotal(n); setTexto(`1-${n}`); setErro(""); } })
      .catch(() => { if (!cancelado) setErro("Não consegui ler este PDF. Ele pode ter senha ou estar corrompido."); });
    return () => { cancelado = true; };
  }, [arquivo]);

  async function dividir() {
    if (!arquivo) return;
    setErro("");
    try {
      const grupos = umaPorArquivo ? cadaPagina(total) : lerIntervalos(texto, total);
      setTrabalhando(true);
      const partes = await dividirPdf(arquivo, grupos);
      // Uma parte só: baixa o PDF direto. Várias: empacota num .zip.
      if (partes.length === 1) baixar(partes[0].bytes, partes[0].nome);
      else baixar(zipar(partes), arquivo.name.replace(/\.pdf$/i, "") + "-dividido.zip", "application/zip");
    } catch (e) {
      // Os erros do lerIntervalos já vêm com mensagem amigável.
      setErro(e instanceof Error ? e.message : "Algo deu errado ao dividir.");
    } finally {
      setTrabalhando(false);
    }
  }

  if (!arquivo) {
    return (
      <section className="painel">
        <h2>Dividir</h2>
        <p className="dica">Arremesse um PDF na cesta.</p>
      </section>
    );
  }

  return (
    <section className="painel">
      <h2>Dividir {arquivo.name}</h2>
      {total > 0 && <p className="dica">Este PDF tem {total} páginas.</p>}

      <label className="campo">
        <input type="checkbox" checked={umaPorArquivo} onChange={(e) => setUmaPorArquivo(e.target.checked)} />
        Uma página por arquivo
      </label>

      {!umaPorArquivo && (
        <label className="campo coluna">
          Páginas de cada arquivo, separadas por vírgula
          <input type="text" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="1-3, 5, 8-10" />
          <span className="dica">Cada parte vira um PDF. Ex.: “1-3, 5” gera um PDF com as páginas 1 a 3 e outro com a 5.</span>
        </label>
      )}

      <button type="button" className="acao" onClick={dividir} disabled={!total || trabalhando}>
        {trabalhando ? "Dividindo..." : "Dividir e baixar"}
      </button>
      {erro && <p className="erro" role="alert">{erro}</p>}
    </section>
  );
}
