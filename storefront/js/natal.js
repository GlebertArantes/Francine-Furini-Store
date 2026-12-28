/*
 * TEMA DE NATAL (site inteiro) — Francine Furini Store
 *
 * COMO DESATIVAR: apague, no storefront/index.html, a linha
 *   <script type="module" src="./js/natal.js"></script>
 * Sem este script a classe body.tema-natal não é aplicada e nada do css/natal.css tem efeito
 * (a linha <link ... natal.css> pode ser apagada também, por limpeza). O tema também se desliga
 * sozinho em NATAL_FIM.
 *
 * Só acrescenta enfeites ao que a loja já renderizou (faixa, divisores, selos, títulos, estado vazio).
 * Não mexe em carregamento de produtos, carrinho, filtros, pedido nem nos links: o WhatsApp usado
 * aqui é o MESMO link que a loja já mostra (botão "Fale com a Fran" ou rodapé).
 * O popup e o hero de Natal continuam em css/christmas.css + js/lib/christmas.js.
 */
// Termina quando começa o tema de Ano Novo (js/ano-novo.js).
export const NATAL_FIM = Date.parse("2026-12-30T00:00:00-03:00");
export const temaNatalAtivo = (now = Date.now()) => +now < NATAL_FIM;

export const TEXTOS = {
  faixa: "Looks para Natal e Ano Novo",
  faixaLink: "Fale com a Fran",
  selo: "Natal",
  seloVip: "Edição de Natal",
  titulo: "Looks para as festas",
  subtitulo: "Peças escolhidas pela Fran para brilhar no Natal e no Ano Novo.",
  vazioTitulo: "Novidades em breve",
  vazio: "Nossa seleção de Natal está chegando. Fale com a Francine e garanta seu look para as festas.",
  vazioBotao: "Falar no WhatsApp",
  rodape: ["Boas festas", "Francine Furini Store"],
};

function el(doc, tag, attrs = {}, ...children) {
  const node = doc.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}

/**
 * Reaproveita o link de WhatsApp que a loja já exibe: o do botão "Fale com a Fran" (memorizado, porque ele some
 * no carrinho/checkout/pedido) ou, na falta dele, o do rodapé.
 */
let linkFran = null;
export function linkWhatsApp(doc = document) {
  const flutuante = doc.querySelector('.contact-float-link[href^="https://wa.me/"]');
  if (flutuante) linkFran = flutuante.getAttribute("href");
  return linkFran || doc.querySelector('.site-footer a[href^="https://wa.me/"]')?.getAttribute("href") || null;
}

function arranjo(doc, className, src) {
  const wrap = el(doc, "div", { class: className, "aria-hidden": "true" });
  wrap.append(el(doc, "img", { src, alt: "", width: "800", height: "420", loading: "lazy", decoding: "async" }));
  return wrap;
}
const divisor = (doc) => arranjo(doc, "natal-divider", "./assets/christmas/sprig-real.webp");
const ensureAfter = (doc, node) => { if (!node.nextElementSibling?.classList.contains("natal-divider")) node.after(divisor(doc)); };

function faixa(doc, app) {
  let bar = doc.querySelector(".natal-topbar");
  if (!bar) {
    const header = app.querySelector(":scope > .site-header");
    if (!header) return;
    const link = el(doc, "a", { class: "natal-topbar-link", target: "_blank", rel: "noopener noreferrer", hidden: "" },
      TEXTOS.faixaLink, el(doc, "span", { class: "sr-only" }, " (abre o WhatsApp em nova aba)"));
    bar = el(doc, "div", { class: "natal-topbar", role: "region", "aria-label": "Aviso de Natal" },
      el(doc, "p", {}, el(doc, "span", {}, TEXTOS.faixa), el(doc, "span", { class: "natal-topbar-sep", "aria-hidden": "true" }, "•"), link));
    header.before(bar);
  }
  const url = linkWhatsApp(doc);
  const link = bar.querySelector(".natal-topbar-link");
  if (url && link.getAttribute("href") !== url) link.setAttribute("href", url);
  link.hidden = !url;
  bar.querySelector(".natal-topbar-sep").hidden = !url;
}

function hero(doc, main) {
  const sec = main.querySelector(":scope > div > section.hero");
  if (!sec) return;
  if (!sec.querySelector(".natal-sparkles")) {
    const box = el(doc, "div", { class: "natal-sparkles", "aria-hidden": "true" });
    for (let i = 0; i < 16; i += 1) box.append(doc.createElement("i"));
    sec.append(box);
  }
  ensureAfter(doc, sec);
}

function colecao(doc, main) {
  const body = main.querySelector("#catalogo");
  if (!body) return;
  const home = !!main.querySelector("section.hero");
  if (home && !body.querySelector(".natal-collection-head")) {
    body.prepend(el(doc, "div", { class: "natal-collection-head" },
      el(doc, "h2", { class: "natal-collection-title" }, TEXTOS.titulo),
      el(doc, "p", { class: "natal-collection-sub" }, TEXTOS.subtitulo)));
  }
  // O cabeçalho simples "Coleção" é substituído visualmente pelo título natalino (texto original preservado no DOM).
  if (home) body.querySelectorAll(".section-head").forEach((head) => { if (head.textContent.trim() === "Coleção") head.classList.add("natal-replaced"); });
  body.querySelectorAll(".pcard-media").forEach((media) => {
    if (!media.querySelector(".natal-badge")) media.append(el(doc, "span", { class: "natal-badge" }, TEXTOS.selo));
  });
  const vazio = [...body.querySelectorAll(".state")].find((s) => s.querySelector("h2")?.textContent.trim() === TEXTOS.vazioTitulo);
  if (vazio) {
    if (!vazio.classList.contains("natal-empty")) {
      vazio.classList.add("natal-empty");
      vazio.prepend(arranjo(doc, "natal-empty-icon", "./assets/christmas/sprig-real.webp"));
      const p = vazio.querySelector("p");
      if (p) p.textContent = TEXTOS.vazio;
      vazio.append(el(doc, "a", { class: "btn natal-empty-btn", target: "_blank", rel: "noopener noreferrer", hidden: "" },
        TEXTOS.vazioBotao, el(doc, "span", { class: "sr-only" }, " (abre em nova aba)")));
    }
    const btn = vazio.querySelector(".natal-empty-btn");
    const url = linkWhatsApp(doc);
    if (url && btn.getAttribute("href") !== url) btn.setAttribute("href", url);
    btn.hidden = !url;
  }
  // Divisor entre a coleção e o "Como comprar" da home (a página própria de Como comprar não tem #catalogo).
  if (home && main.querySelector(".how")) ensureAfter(doc, body);
}

function rodape(doc, app) {
  const wrap = app.querySelector(".site-footer > .wrap");
  if (!wrap || wrap.querySelector(".natal-footer-line")) return;
  const [a, b] = TEXTOS.rodape;
  wrap.prepend(el(doc, "p", { class: "natal-footer-line" }, `${a} `, el(doc, "span", { "aria-hidden": "true" }, "✦"), ` ${b}`));
}

export function decorar(doc = document) {
  const app = doc.getElementById("app");
  if (!app) return;
  faixa(doc, app);
  rodape(doc, app);
  const main = app.querySelector("main");
  if (main) { hero(doc, main); colecao(doc, main); }
}

export function instalarTemaNatal({ doc = document, now = Date.now() } = {}) {
  if (!temaNatalAtivo(now)) return null;
  const app = doc.getElementById("app");
  if (!app) return null;
  doc.body.classList.add("tema-natal");
  let agendado = false;
  // As views trocam o conteúdo a cada rota; reaplica os enfeites (idempotente) no próximo quadro.
  const observer = new MutationObserver(() => {
    if (agendado) return;
    agendado = true;
    queueMicrotask(() => { agendado = false; decorar(doc); });
  });
  decorar(doc);
  observer.observe(app, { childList: true, subtree: true });
  return () => observer.disconnect();
}

if (typeof window !== "undefined" && typeof document !== "undefined" && document.getElementById("app")) instalarTemaNatal();
