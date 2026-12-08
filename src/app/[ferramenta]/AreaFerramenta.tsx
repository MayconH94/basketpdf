"use client";
// Guarda os arquivos da cesta e mostra o painel da ferramenta certa.
import { useState, type ComponentType } from "react";
import Cesta from "@/components/Cesta";
import Juntar from "@/components/ferramentas/Juntar";
import Dividir from "@/components/ferramentas/Dividir";
import { Extrair, Remover } from "@/components/ferramentas/Selecionar";
import type { PainelProps } from "@/components/ferramentas/tipos";

// Registro: qual painel cada ferramenta usa. Ferramenta nova = uma linha nova aqui.
const PAINEIS: Record<string, ComponentType<PainelProps>> = {
  "juntar-pdf": Juntar,
  "dividir-pdf": Dividir,
  "extrair-paginas": Extrair,
  "remover-paginas": Remover,
};

interface Props {
  slug: string;
  aceita: string;
  varios: boolean;
}

export default function AreaFerramenta({ slug, aceita, varios }: Props) {
  const [arquivos, setArquivos] = useState<File[]>([]);
  const Painel = PAINEIS[slug]; // componente em variável: o nome precisa começar com maiúscula

  return (
    <>
      <Cesta aceita={aceita} varios={varios} onArquivo={(a) => setArquivos((lista) => [...lista, a])} />
      {Painel && <Painel arquivos={arquivos} setArquivos={setArquivos} />}
    </>
  );
}
