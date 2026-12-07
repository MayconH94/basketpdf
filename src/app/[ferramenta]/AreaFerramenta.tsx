"use client";
// Parte interativa da página da ferramenta. Por enquanto só guarda os arquivos recebidos;
// a partir da fase 1, é aqui que cada ferramenta vai processar os arquivos.
import { useState } from "react";
import Cesta from "@/components/Cesta";

export default function AreaFerramenta({ aceita, varios }: { aceita: string; varios: boolean }) {
  // useState guarda dados que, quando mudam, fazem o React redesenhar o componente.
  const [arquivos, setArquivos] = useState<File[]>([]);

  return (
    <>
      <Cesta aceita={aceita} varios={varios} onArquivo={(a) => setArquivos((lista) => [...lista, a])} />
      {arquivos.length > 0 && (
        <p className="aviso">
          {arquivos.length} {arquivos.length === 1 ? "arquivo pronto" : "arquivos prontos"} para processar.
          O processamento entra na próxima fase.
        </p>
      )}
    </>
  );
}
