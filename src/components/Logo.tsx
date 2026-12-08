// O logo do BasketPDF: a bola de basquete mais o nome.
// Aparece no cabeçalho (pequeno) e na página inicial (grande), por isso virou componente:
// mudar o desenho aqui muda nos dois lugares.

type Props = { tamanho?: number };

// Logo completo: bola + "BasketPDF". O texto cresce junto com a bola.
export default function Logo({ tamanho = 30 }: Props) {
  return (
    <span className="logo-marca" style={{ fontSize: Math.round(tamanho * 0.73) }}>
      <Bola tamanho={tamanho} />
      <span className="logo-texto">
        Basket<span>PDF</span>
      </span>
    </span>
  );
}

// Só a bola de basquete, desenhada em SVG.
export function Bola({ tamanho = 30 }: Props) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="var(--orange)" />
      <g fill="none" stroke="#14161c" strokeWidth="1.6">
        <circle cx="16" cy="16" r="14" />
        <path d="M2 16h28M16 2v28M6 6c5 5 5 15 0 20M26 6c-5 5-5 15 0 20" />
      </g>
    </svg>
  );
}
