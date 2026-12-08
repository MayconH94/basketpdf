// Campo de texto para o usuário digitar páginas, como "1-3, 5".
interface Props {
  rotulo: string;
  valor: string;
  aoMudar: (texto: string) => void;
  dica?: string;
}

export default function CampoPaginas({ rotulo, valor, aoMudar, dica }: Props) {
  return (
    <label className="campo coluna">
      {rotulo}
      <input type="text" value={valor} onChange={(e) => aoMudar(e.target.value)} placeholder="1-3, 5" />
      {dica && <span className="dica">{dica}</span>}
    </label>
  );
}
