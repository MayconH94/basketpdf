// Empacota vários arquivos num .zip, direto no navegador.
import { zipSync } from "fflate";

export function zipar(arquivos: { nome: string; bytes: Uint8Array }[]): Uint8Array {
  // zipSync recebe { "nome.pdf": bytes, ... } e devolve os bytes do .zip
  return zipSync(Object.fromEntries(arquivos.map((a) => [a.nome, a.bytes])));
}
