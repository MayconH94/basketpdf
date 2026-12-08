"use client";
// Alterna entre claro e escuro e LEMBRA a escolha no localStorage (chave "tema").
// Sem escolha salva, o site segue o tema do aparelho (prefers-color-scheme).
const CHAVE = "tema";

export default function BotaoTema() {
  function alternar() {
    const raiz = document.documentElement; // a tag html
    // Qual tema está valendo AGORA? O escolhido, ou o do aparelho.
    const atual = raiz.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const novo = atual === "dark" ? "light" : "dark";

    raiz.dataset.theme = novo; // muda as cores na hora
    try {
      localStorage.setItem(CHAVE, novo); // guarda para a próxima visita
    } catch {
      // Em janelas anônimas de alguns navegadores o localStorage é bloqueado: só não lembra.
    }
  }

  // Os dois ícones ficam sempre na página; o CSS mostra só o certo.
  // Assim servidor e navegador desenham a mesma coisa, sem "piscar".
  return (
    <button type="button" className="botao-tema" onClick={alternar} aria-label="Alternar tema claro ou escuro">
      <span className="tema-lua" aria-hidden="true">🌙</span>
      <span className="tema-sol" aria-hidden="true">☀️</span>
    </button>
  );
}
