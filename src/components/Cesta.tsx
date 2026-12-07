"use client";
// "use client" avisa o Next.js que este componente roda no NAVEGADOR.
// Precisamos disso porque ele usa mouse, animação e arquivos do usuário,
// coisas que só existem no navegador (no servidor não há tela nem mouse).

import { useEffect, useRef } from "react";
import "./cesta.css";

interface Props {
  /** Tipos aceitos pelo seletor de arquivos, ex.: ".pdf,application/pdf". */
  aceita?: string;
  /** Permite escolher vários arquivos de uma vez. */
  varios?: boolean;
  /** Chamado a cada arquivo que "cai na cesta". É por aqui que a ferramenta recebe os arquivos. */
  onArquivo?: (arquivo: File) => void;
}

// Item que está na "mão" ou foi enviado. `file` não existe no arquivo de exemplo.
interface Item {
  name: string;
  size: number;
  file?: File;
  sample?: boolean;
}

/**
 * Cesta de upload em forma de basquete.
 *
 * Como funciona em React: o JSX abaixo desenha a estrutura UMA vez,
 * e o useEffect liga toda a parte interativa (arrastar, arremessar, animar)
 * diretamente nos elementos. Para uma animação a 60 quadros por segundo isso é
 * mais simples e rápido do que redesenhar tudo pelo React a cada quadro.
 */
export default function Cesta({ aceita = "", varios = true, onArquivo }: Props) {
  const raiz = useRef<HTMLDivElement>(null);

  // Guardamos a função mais recente num ref para o useEffect não precisar ser refeito
  // quando o componente pai renderizar de novo.
  const onArquivoRef = useRef(onArquivo);
  useEffect(() => {
    onArquivoRef.current = onArquivo;
  });

  useEffect(() => {
    const root = raiz.current!;
    // ===== A. REFERÊNCIAS AOS ELEMENTOS =====
    const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector(sel) as unknown as T;
    const stage = $(".stage"), dz = $(".dz"), hoop = $(".hoop"), net = $<SVGGElement>(".net"),
      dots = $<SVGSVGElement>(".dots"), card = $<HTMLButtonElement>(".card"), pick = $<HTMLInputElement>("input[type=file]"),
      list = $(".lista"), empty = $(".empty"), countEl = $(".badge b"), badge = $(".badge"),
      sendAll = $<HTMLButtonElement>(".enviarTodos"), hint = $(".hint"), dzTitle = $(".dzTitle");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ===== B. ESTADO =====
    const SAMPLE: Item = { name: "exemplo.pdf", size: 248000, sample: true };
    const st = { queue: [] as Item[], count: 0, busy: false };
    let rim = { x: 0, y: 0 }, home = { x: 0, y: 0 }; // centro do aro e posição de descanso do cartão
    type P = { x: number; y: number };

    // ===== C. UTILIDADES =====
    const ext = (n: string) => (n.split(".").pop() || "").slice(0, 4).toUpperCase() || "ARQ";
    const CORES: Record<string, string> = { PDF: "#e5484d", DOC: "#2f6fed", DOCX: "#2f6fed", XLS: "#1f9d55", XLSX: "#1f9d55",
      PPT: "#e8590c", PPTX: "#e8590c", JPG: "#8e4ec6", JPEG: "#8e4ec6", PNG: "#8e4ec6" };
    const color = (n: string) => CORES[ext(n)] || "#6b7280";
    const nf = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
    const size = (b: number) => (b < 1024 ? b + " B" : b < 1048576 ? nf.format(b / 1024) + " KB" : nf.format(b / 1048576) + " MB");

    const CARD_SVG = `<svg viewBox="0 0 92 112" aria-hidden="true">
      <path class="paper" d="M8 4h52l28 28v72a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z"/>
      <path class="fold" d="M60 4v24a4 4 0 0 0 4 4h24z"/>
      <g class="ln"><rect x="16" y="40" width="58" height="5" rx="2.5"/><rect x="16" y="50" width="48" height="5" rx="2.5"/>
      <rect x="50" y="62" width="26" height="5" rx="2.5"/><rect x="16" y="84" width="58" height="5" rx="2.5"/></g></svg>
      <span class="tag"></span><span class="more"></span>`;

    function fillCard(el: HTMLElement, item: Item) {
      if (!el.firstChild) el.innerHTML = CARD_SVG;
      el.querySelector(".tag")!.textContent = ext(item.name); // textContent: nunca interpreta o nome como HTML
      el.style.setProperty("--tc", color(item.name));
    }
    // Coloca o cartão com o CENTRO em (x,y), girado e escalado
    function place(el: HTMLElement, x: number, y: number, r = -35, s = 1) {
      el.style.transform = `translate(${x - 46}px,${y - 56}px) rotate(${r}deg) scale(${s})`;
    }

    // ===== D. A REDE DA CESTA (gerada por código) =====
    {
      const N = 8, topo = (i: number) => [8 + (i * 144) / N, 94], fundo = (i: number) => [44 + (i * 72) / N, 186];
      let d = "";
      for (let i = 0; i <= N; i++) {
        const [a, b] = topo(i), [c, e] = fundo(i);
        d += `M${a} ${b}L${c} ${e}`;
        if (i < N) {
          const [c2, e2] = fundo(i + 1), [a2, b2] = topo(i + 1);
          d += `M${a} ${b}L${c2} ${e2}M${a2} ${b2}L${c} ${e}`;
        }
      }
      [126, 156].forEach((y, k) => { const w = 62 - k * 12; d += `M${80 - w} ${y}Q80 ${y + 8} ${80 + w} ${y}`; });
      net.innerHTML = `<path d="${d}"/>`;
    }

    // ===== E. LAYOUT: calcula onde ficam o aro e a "mão" =====
    function layout() {
      const S = stage.getBoundingClientRect(), D = dz.getBoundingClientRect();
      const w = Math.min(160, D.width * 0.48), k = w / 160;
      const cx = D.left - S.left + D.width / 2, rimY = D.bottom - S.top + 6;
      hoop.style.width = w + "px"; hoop.style.height = 200 * k + "px";
      hoop.style.left = cx - w / 2 + "px"; hoop.style.top = rimY - 92 * k + "px";
      rim = { x: cx, y: rimY };
      home = { x: Math.max(70, S.width * 0.15), y: S.height - 110 };
      if (!st.busy) { place(card, home.x, home.y); drawDots(home); }
    }

    // ===== F. A TRAJETÓRIA (curva de Bézier quadrática) =====
    // B(t) = (1-t)²·p0 + 2(1-t)t·c + t²·p2 desenha uma parábola, como um arremesso de verdade.
    function curve(p0: P) {
      const p2 = { x: rim.x, y: rim.y + 30 };
      const c = { x: rim.x - (rim.x - p0.x) * 0.12, y: Math.min(p0.y, rim.y) - 210 };
      return (t: number): P => ({
        x: (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * c.x + t * t * p2.x,
        y: (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * c.y + t * t * p2.y,
      });
    }
    function drawDots(p0: P) {
      const B = curve(p0); let h = "";
      for (let t = 0.14; t < 0.9; t += 0.075) { const p = B(t); h += `<circle cx="${p.x}" cy="${p.y}" r="3.5" opacity="${0.35 + t * 0.5}"/>`; }
      dots.innerHTML = h;
    }

    // ===== G. A ANIMAÇÃO DO ARREMESSO (requestAnimationFrame ≈ 60 quadros por segundo) =====
    function fly(el: HTMLElement, p0: P, done: () => void) {
      const B = curve(p0);
      const dur = reduce ? 200 : Math.min(1000, 600 + Math.hypot(rim.x - p0.x, rim.y - p0.y));
      const t0 = performance.now(); let swished = false;
      dots.innerHTML = "";
      function frame(now: number) {
        const u = (now - t0) / dur; // u vai de 0 a 1.25
        if (u <= 1) {
          const p = B(u);
          place(el, p.x, p.y, reduce ? -35 : -35 + u * 360, 1 - 0.55 * u); // gira uma volta e encolhe
          if (!swished && u > 0.88) { swished = true; swish(); }
        } else {
          const p = B(1), f = (u - 1) * 4; // passou do aro: cai mais um pouco e some
          place(el, p.x, p.y + f * 45, reduce ? -35 : 325, 0.45);
          el.style.opacity = String(1 - f);
        }
        if (u < 1.25) requestAnimationFrame(frame); else done();
      }
      requestAnimationFrame(frame);
    }
    function swish() {
      net.classList.remove("swish"); void net.getBBox(); net.classList.add("swish"); // reinicia a animação CSS
      const s = document.createElement("span"); s.className = "plus"; s.textContent = "+1";
      s.style.left = rim.x + 50 + "px"; s.style.top = rim.y - 40 + "px";
      stage.append(s); setTimeout(() => s.remove(), 900);
    }

    // ===== H. REGISTRAR UM ENVIO =====
    function addUploaded(item: Item) {
      st.count++; countEl.textContent = String(st.count);
      badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
      const li = document.createElement("li");
      li.innerHTML = '<span class="t"></span><span class="n"></span><span class="s"></span>';
      li.style.setProperty("--tc", color(item.name));
      li.querySelector(".t")!.textContent = ext(item.name);
      li.querySelector(".n")!.textContent = item.name;
      li.querySelector(".s")!.textContent = size(item.size) + (item.sample ? " · exemplo" : " · recebido");
      list.prepend(li); empty.hidden = true;
      // Avisa a ferramenta (componente pai) que chegou um arquivo de verdade.
      if (item.file) onArquivoRef.current?.(item.file);
    }

    // ===== I. O CARTÃO DA MÃO =====
    const current = () => st.queue[0] || SAMPLE; // fila vazia: usa o exemplo
    function renderHand() {
      const item = current();
      fillCard(card, item);
      card.querySelector(".more")!.textContent = st.queue.length > 1 ? "+" + (st.queue.length - 1) : "";
      card.setAttribute("aria-label", "Arremessar " + item.name);
      sendAll.hidden = st.queue.length === 0;
      hint.textContent = st.queue.length ? "Arremesse seus arquivos na cesta." : "Arraste o arquivo e solte para arremessar.";
    }
    function shootHand(from: P) {
      if (st.busy) return; st.busy = true;
      const item = current();
      fly(card, from, () => {
        if (!item.sample) st.queue.shift();
        addUploaded(item);
        card.style.opacity = "";
        renderHand(); place(card, home.x, home.y); drawDots(home);
        card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
        st.busy = false;
      });
    }

    // ===== J. ARRASTAR COM O PONTEIRO (Pointer Events: mouse, dedo ou caneta) =====
    let drag: { id: number; pos: P; ox: number; oy: number } | null = null;
    card.addEventListener("pointerdown", (e) => {
      if (st.busy) return;
      const S = stage.getBoundingClientRect();
      drag = { id: e.pointerId, pos: { ...home }, ox: e.clientX - S.left - home.x, oy: e.clientY - S.top - home.y };
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const S = stage.getBoundingClientRect();
      const x = Math.max(40, Math.min(S.width - 40, e.clientX - S.left - drag.ox));
      const y = Math.max(60, Math.min(S.height - 40, e.clientY - S.top - drag.oy));
      drag.pos = { x, y }; place(card, x, y, -20); drawDots(drag.pos);
    });
    card.addEventListener("pointerup", () => {
      if (!drag) return;
      const p = drag.pos; drag = null;
      shootHand(p); // clique simples também arremessa
    });
    card.addEventListener("pointercancel", () => { drag = null; place(card, home.x, home.y); drawDots(home); });
    card.addEventListener("click", (e) => { if (e.detail === 0) shootHand(home); }); // teclado: Enter/Espaço

    // ===== K. SOLTAR ARQUIVOS DO COMPUTADOR (Drag and Drop API) =====
    let depth = 0;
    const setOver = (on: boolean) => { dz.classList.toggle("over", on); dzTitle.textContent = on ? "Solte para enviar" : "Solte os arquivos aqui"; };
    const impedir = (e: Event) => e.preventDefault(); // sem isso o navegador abre o arquivo em vez de soltar
    addEventListener("dragover", impedir);
    addEventListener("drop", impedir);
    stage.addEventListener("dragenter", (e) => { e.preventDefault(); depth++; setOver(true); });
    stage.addEventListener("dragleave", () => { if (--depth <= 0) { depth = 0; setOver(false); } });
    stage.addEventListener("drop", (e) => {
      e.preventDefault(); depth = 0; setOver(false);
      const S = stage.getBoundingClientRect();
      dunk([...(e.dataTransfer?.files ?? [])], { x: e.clientX - S.left, y: e.clientY - S.top });
    });
    // Cada arquivo solto vira um cartão temporário que voa até a cesta
    function dunk(files: File[], from: P) {
      files.forEach((f, i) => setTimeout(() => {
        const item: Item = { name: f.name, size: f.size, file: f };
        const el = document.createElement("div"); el.className = "card"; el.style.pointerEvents = "none";
        fillCard(el, item); stage.append(el); place(el, from.x, from.y);
        fly(el, { x: from.x + i * 6, y: from.y }, () => { el.remove(); addUploaded(item); });
      }, i * 250));
    }

    // ===== L. ESCOLHER ARQUIVOS PELO SELETOR =====
    const open = () => pick.click();
    dz.addEventListener("click", open);
    dz.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    pick.addEventListener("change", () => {
      for (const f of pick.files ?? []) st.queue.push({ name: f.name, size: f.size, file: f });
      pick.value = ""; renderHand();
    });
    sendAll.addEventListener("click", () => {
      const q = st.queue.splice(0); renderHand(); dunk(q.map((i) => i.file!), home);
    });

    // ===== M. INÍCIO =====
    renderHand();
    const ro = new ResizeObserver(layout); ro.observe(stage);

    // Limpeza: o React chama isto quando o componente sai da tela.
    return () => {
      ro.disconnect();
      removeEventListener("dragover", impedir);
      removeEventListener("drop", impedir);
    };
  }, []);

  return (
    <div className="cesta" ref={raiz}>
      <div className="topo">
        <div className="badge">Enviados <b>0</b></div>
      </div>

      <div className="stage">
        <div className="dz" role="button" tabIndex={0} aria-label="Soltar arquivos aqui ou clicar para escolher">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 15V3m0 0L7 8m5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
          </svg>
          <strong className="dzTitle">Solte os arquivos aqui</strong>
          <span>ou clique para escolher</span>
        </div>

        <div className="hoop">
          <svg className="back" viewBox="0 0 160 200">
            <rect className="board" x="14" y="0" width="132" height="76" rx="3" />
            <rect x="72" y="76" width="16" height="12" fill="var(--orange)" />
            <path className="rim" d="M4 92 A76 8 0 0 1 156 92" />
          </svg>
          <svg className="front" viewBox="0 0 160 200">
            <g className="net" />
            <path className="rim" d="M4 92 A76 8 0 0 0 156 92" />
          </svg>
        </div>

        <svg className="dots" aria-hidden="true" />
        <button className="card" type="button" />
        <p className="hint">Arraste o arquivo e solte para arremessar.</p>
      </div>

      <input type="file" accept={aceita || undefined} multiple={varios} hidden />

      <div className="bar">
        <h2>Arquivos na cesta</h2>
        <button className="btn enviarTodos" type="button" hidden>Enviar sem arremessar</button>
      </div>
      <ul className="lista" />
      <p className="empty">Nenhum arquivo ainda. Arremesse o PDF de exemplo para testar.</p>
    </div>
  );
}
