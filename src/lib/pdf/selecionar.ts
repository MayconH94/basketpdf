import { PDFDocument } from "pdf-lib";

export async function pdfComPaginas(arquivo: File, indices: number[]): Promise<Uint8Array>{
    const original = await PDFDocument.load(await arquivo.arrayBuffer());
    const novo = await PDFDocument.create();
    const paginas = await novo.copyPages(original, indices);
    paginas.forEach((p) => novo.addPage(p));
    return novo.save();
}