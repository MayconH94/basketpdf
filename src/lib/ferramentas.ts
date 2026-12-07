// Catálogo de todas as ferramentas do BasketPDF.
// É a "fonte da verdade": a página inicial, as páginas de cada ferramenta e o menu
// são gerados a partir desta lista. Para criar uma ferramenta nova, basta adicionar um item aqui.

/** Onde a ferramenta roda (veja a seção "Custo zero" do plano). */
export type Onde = "navegador" | "servidor" | "pago";

export type Grupo =
  | "Organizar"
  | "Otimizar"
  | "Converter para PDF"
  | "Converter de PDF"
  | "Editar"
  | "Segurança"
  | "Inteligência";

export interface Ferramenta {
  /** Parte final do endereço: basketpdf.../juntar-pdf */
  slug: string;
  nome: string;
  descricao: string;
  grupo: Grupo;
  onde: Onde;
  /** Fase do plano em que ela será construída. */
  fase: number;
  /** Tipos de arquivo aceitos na cesta (atributo `accept` do <input type="file">). */
  aceita: string;
  /** Aceita vários arquivos de uma vez? */
  varios: boolean;
}

const PDF = ".pdf,application/pdf";
const IMG = "image/jpeg,image/png";

export const FERRAMENTAS: Ferramenta[] = [
  // ----- Organizar -----
  { slug: "juntar-pdf", nome: "Juntar PDF", descricao: "Una vários PDFs em um só, na ordem que você escolher.", grupo: "Organizar", onde: "navegador", fase: 1, aceita: PDF, varios: true },
  { slug: "dividir-pdf", nome: "Dividir PDF", descricao: "Separe um PDF em vários arquivos por intervalo de páginas.", grupo: "Organizar", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "remover-paginas", nome: "Remover páginas", descricao: "Apague as páginas que você não quer mais.", grupo: "Organizar", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "extrair-paginas", nome: "Extrair páginas", descricao: "Tire algumas páginas e salve como um PDF novo.", grupo: "Organizar", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "organizar-pdf", nome: "Organizar páginas", descricao: "Arraste as páginas para mudar a ordem, apagar ou girar.", grupo: "Organizar", onde: "navegador", fase: 1, aceita: PDF, varios: true },
  { slug: "digitalizar", nome: "Digitalizar pelo celular", descricao: "Fotografe documentos com a câmera e gere um PDF.", grupo: "Organizar", onde: "navegador", fase: 4, aceita: IMG, varios: true },

  // ----- Otimizar -----
  { slug: "comprimir-pdf", nome: "Comprimir PDF", descricao: "Deixe o PDF mais leve mantendo a leitura boa.", grupo: "Otimizar", onde: "navegador", fase: 2, aceita: PDF, varios: true },
  { slug: "reparar-pdf", nome: "Reparar PDF", descricao: "Tente recuperar um PDF corrompido que não abre.", grupo: "Otimizar", onde: "navegador", fase: 2, aceita: PDF, varios: false },
  { slug: "ocr-pdf", nome: "OCR", descricao: "Transforme um PDF escaneado em texto pesquisável.", grupo: "Otimizar", onde: "navegador", fase: 2, aceita: PDF, varios: false },

  // ----- Converter para PDF -----
  { slug: "imagem-para-pdf", nome: "Imagem para PDF", descricao: "Converta fotos JPG e PNG em um PDF.", grupo: "Converter para PDF", onde: "navegador", fase: 1, aceita: IMG, varios: true },
  { slug: "word-para-pdf", nome: "Word para PDF", descricao: "Converta documentos .doc e .docx em PDF.", grupo: "Converter para PDF", onde: "servidor", fase: 3, aceita: ".doc,.docx", varios: true },
  { slug: "powerpoint-para-pdf", nome: "PowerPoint para PDF", descricao: "Converta apresentações .ppt e .pptx em PDF.", grupo: "Converter para PDF", onde: "servidor", fase: 3, aceita: ".ppt,.pptx", varios: true },
  { slug: "excel-para-pdf", nome: "Excel para PDF", descricao: "Converta planilhas .xls e .xlsx em PDF.", grupo: "Converter para PDF", onde: "servidor", fase: 3, aceita: ".xls,.xlsx", varios: true },
  { slug: "pagina-web-para-pdf", nome: "Página web para PDF", descricao: "Salve qualquer endereço da internet como PDF.", grupo: "Converter para PDF", onde: "servidor", fase: 3, aceita: "", varios: false },

  // ----- Converter de PDF -----
  { slug: "pdf-para-imagem", nome: "PDF para imagem", descricao: "Transforme cada página em uma imagem JPG.", grupo: "Converter de PDF", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "pdf-para-word", nome: "PDF para Word", descricao: "Converta o PDF em um .docx editável.", grupo: "Converter de PDF", onde: "servidor", fase: 3, aceita: PDF, varios: false },
  { slug: "pdf-para-powerpoint", nome: "PDF para PowerPoint", descricao: "Converta o PDF em uma apresentação .pptx.", grupo: "Converter de PDF", onde: "servidor", fase: 3, aceita: PDF, varios: false },
  { slug: "pdf-para-excel", nome: "PDF para Excel", descricao: "Leve as tabelas do PDF para uma planilha.", grupo: "Converter de PDF", onde: "servidor", fase: 3, aceita: PDF, varios: false },
  { slug: "pdf-para-pdfa", nome: "PDF para PDF/A", descricao: "Gere a versão de arquivamento de longo prazo.", grupo: "Converter de PDF", onde: "navegador", fase: 2, aceita: PDF, varios: false },

  // ----- Editar -----
  { slug: "girar-pdf", nome: "Girar PDF", descricao: "Gire páginas que estão de lado ou de cabeça para baixo.", grupo: "Editar", onde: "navegador", fase: 1, aceita: PDF, varios: true },
  { slug: "numerar-paginas", nome: "Numerar páginas", descricao: "Coloque números nas páginas, onde quiser.", grupo: "Editar", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "marca-dagua", nome: "Marca d'água", descricao: "Carimbe um texto ou imagem em todas as páginas.", grupo: "Editar", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "recortar-pdf", nome: "Recortar margens", descricao: "Corte as bordas ou uma área das páginas.", grupo: "Editar", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "editar-pdf", nome: "Editar PDF", descricao: "Escreva, desenhe e coloque imagens no PDF.", grupo: "Editar", onde: "navegador", fase: 4, aceita: PDF, varios: false },
  { slug: "formularios", nome: "Formulários", descricao: "Crie campos preenchíveis ou preencha um formulário.", grupo: "Editar", onde: "navegador", fase: 4, aceita: PDF, varios: false },

  // ----- Segurança -----
  { slug: "desbloquear-pdf", nome: "Desbloquear PDF", descricao: "Tire a senha de um PDF que você pode abrir.", grupo: "Segurança", onde: "navegador", fase: 2, aceita: PDF, varios: false },
  { slug: "proteger-pdf", nome: "Proteger PDF", descricao: "Coloque senha e criptografia no PDF.", grupo: "Segurança", onde: "navegador", fase: 2, aceita: PDF, varios: false },
  { slug: "assinar-pdf", nome: "Assinar PDF", descricao: "Desenhe sua assinatura e coloque no documento.", grupo: "Segurança", onde: "navegador", fase: 1, aceita: PDF, varios: false },
  { slug: "assinatura-digital", nome: "Assinatura com certificado", descricao: "Assine com certificado digital, com validade criptográfica.", grupo: "Segurança", onde: "servidor", fase: 4, aceita: PDF, varios: false },
  { slug: "tarjar-pdf", nome: "Tarjar PDF", descricao: "Apague de verdade textos e dados sensíveis.", grupo: "Segurança", onde: "navegador", fase: 4, aceita: PDF, varios: false },
  { slug: "comparar-pdf", nome: "Comparar PDF", descricao: "Veja lado a lado o que mudou entre duas versões.", grupo: "Segurança", onde: "navegador", fase: 4, aceita: PDF, varios: true },

  // ----- Inteligência -----
  { slug: "pdf-para-markdown", nome: "PDF para Markdown", descricao: "Extraia o texto com títulos, listas e tabelas.", grupo: "Inteligência", onde: "navegador", fase: 2, aceita: PDF, varios: false },
  { slug: "resumir-pdf", nome: "Resumir com IA", descricao: "Receba um resumo curto do documento.", grupo: "Inteligência", onde: "pago", fase: 5, aceita: PDF, varios: false },
  { slug: "traduzir-pdf", nome: "Traduzir PDF", descricao: "Traduza mantendo o layout original.", grupo: "Inteligência", onde: "pago", fase: 5, aceita: PDF, varios: false },
  { slug: "conversar-com-pdf", nome: "Conversar com o PDF", descricao: "Faça perguntas e receba respostas sobre o documento.", grupo: "Inteligência", onde: "pago", fase: 5, aceita: PDF, varios: false },
];

/** Ordem em que os grupos aparecem na página inicial. */
export const GRUPOS: Grupo[] = ["Organizar", "Otimizar", "Converter para PDF", "Converter de PDF", "Editar", "Segurança", "Inteligência"];

export const ROTULO_ONDE: Record<Onde, string> = {
  navegador: "Roda no seu navegador",
  servidor: "Convertido no nosso servidor",
  pago: "Adicional pago",
};

export const acharFerramenta = (slug: string) => FERRAMENTAS.find((f) => f.slug === slug);
