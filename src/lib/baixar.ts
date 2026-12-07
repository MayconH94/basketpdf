// Faz o navegador baixar bytes como um arquivo, sem passar por servidor nenhum.
export function baixar(bytes: Uint8Array, nome: string, tipo = "application/pdf") {
  // Blob = um "arquivo em memória". URL.createObjectURL dá a ele um endereço temporário.
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: tipo }));
  const link = document.createElement("a");
  link.href = url;
  link.download = nome; // o atributo download faz o clique baixar em vez de abrir
  link.click();
  URL.revokeObjectURL(url); // libera a memória
}
