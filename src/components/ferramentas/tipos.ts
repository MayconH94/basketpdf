// O que todo painel de ferramenta recebe da AreaFerramenta.
import type { Dispatch, SetStateAction } from "react";

export interface PainelProps {
  /** Arquivos que caíram na cesta, na ordem em que chegaram. */
  arquivos: File[];
  /** Permite ao painel reordenar ou remover arquivos. */
  setArquivos: Dispatch<SetStateAction<File[]>>;
}
