// "1-3, 5" num PDF de 10 páginas => [[0,1,2], [4]]
// Para o usuário as páginas começam em 1; para o código, em 0.



export function lerIntervalos(texto: string, total: number): number[][] {
  const partes = texto.split(",").map((p) => p.trim()).filter(Boolean);
  if (partes.length === 0) throw new Error("Digite as páginas, por exemplo: 1-3, 5");

return partes.map((parte) => {
    const achou = parte.match(/^(\d+)\s*(?:-\s*(\d+))?$/);
    if (!achou) throw new Error(`Não entendi "${parte}". Use números e hífen, como 2-4.`);

    const inicio = Number(achou[1]);
    const fim = achou[2] ? Number(achou[2]) : inicio;

     if (inicio < 1 || fim > total) throw new Error(`"${parte}" está fora do PDF, que tem ${total} páginas.`);
    if (inicio > fim) throw new Error(`Em "${parte}" o início é maior que o fim.`);

    return Array.from({ length: fim - inicio + 1 }, (_, i) => inicio - 1 + i);
  });
}

export const cadaPagina = (total: number) => Array.from({ length: total }, (_, i) => [i]);

export const rotulo = (grupo: number[]) =>
  grupo.length === 1 ? `${grupo[0] + 1}` : `${grupo[0] + 1}-${grupo[grupo.length - 1] + 1}`;


export function paginasDe(texto: string, total: number): number[] {
  const todas = lerIntervalos(texto, total).flat();
  return [...new Set(todas)].sort((a, b) => a - b);
}