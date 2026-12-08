// Ferramentas que já funcionam. As outras aparecem como "Em breve".
// A cada ferramenta nova que terminarmos, adicionamos o slug dela aqui.
export const PRONTAS = new Set<string>(["juntar-pdf", "dividir-pdf", "extrair-paginas", "remover-paginas"]);

export const estaPronta = (slug: string) => PRONTAS.has(slug);
