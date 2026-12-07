// dividir PDF: cada grupo de páginas vira um PDF novo.

import { PDFDocument } from "pdf-lib";
import { rotulo } from "@/lib/intervalos";

export interface Parte {
    nome: string;
    bytes: Uint8Array;
}

export async function dividirPdf(arquivo: File, grupos: number[][]): Promise<Parte[]> {
    // Lemos o original UMA vez só e reaproveitamos para todos os grupos.
    const original = await PDFDocument.load(await arquivo.arrayBuffer());
    const base = arquivo.name.replace(/\.pdf$/i, "");


    const partes : Parte[] = [];
    for (const grupo of grupos){
        const novo = await PDFDocument.create();
        // Mesma ideia do juntar: copiar páginas. Só que agora escolhemos QUAIS.
        const paginas = await novo.copyPages(original, grupo);
        paginas.forEach((p) => novo.addPage(p));
        partes.push({nome: `${base}-paginas-${rotulo(grupo)}.pdf`, bytes: await novo.save() });
    }

    return partes;
}

/** Quantas páginas o PDF tem (para mostrar ao usuário antes de dividir). */

export async function contarPaginas(arquivo: File): Promise<number> {
    const pdf = await PDFDocument.load(await arquivo.arrayBuffer());
    return pdf.getPageCount();
    
}