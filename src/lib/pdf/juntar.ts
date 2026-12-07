// Juntar PDF: copia as páginas de vários PDFs, na ordem, para um PDF novo.
import { PDFDocument } from "pdf-lib";

export async function juntarPdfs(arquivos: File[]): Promise<Uint8Array> {
  // 1. Criamos um documento vazio, que vai receber todas as páginas.
  const novo = await PDFDocument.create();

  for (const arquivo of arquivos) {
    // 2. Lemos os bytes do arquivo (um PDF é só uma sequência de bytes).
    const bytes = await arquivo.arrayBuffer();

    // 3. O pdf-lib "entende" esses bytes e monta o documento na memória.
    const pdf = await PDFDocument.load(bytes);

    // 4. Copiamos TODAS as páginas. getPageIndices() devolve [0, 1, 2, ...].
    //    copyPages traz junto tudo que a página usa: fontes, imagens, desenhos.
    const paginas = await novo.copyPages(pdf, pdf.getPageIndices());

    // 5. Colocamos cada página copiada no fim do documento novo.
    paginas.forEach((pagina) => novo.addPage(pagina));
  }

  // 6. save() transforma o documento de volta em bytes, prontos para virar arquivo.
  return novo.save();
}
