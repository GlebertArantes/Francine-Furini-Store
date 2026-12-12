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
export const NATAL_FIM = Date.parse("2027-01-07T00:00:00-03:00");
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

const SVG = {
  divisor: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 34" width="260" height="34"><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M10 17h78M172 17h78" stroke-width=".8" opacity=".75"/><path d="M92 17c9 0 17-1 24-4M168 17c-9 0-17-1-24-4" stroke-width="1"/><path d="M98 17l-3-5M104 16.6l-3-5.4M110 15.6l-2.6-5.6M98 17l-3 4.6M104 17l-2.6 5M162 17l3-5M156 16.6l3-5.4M150 15.6l2.6-5.6M162 17l3 4.6M156 17l2.6 5" stroke-width=".9" opacity=".85"/></g><g fill="currentColor"><path d="M130 5.5l2.6 8.9 8.9 2.6-8.9 2.6-2.6 8.9-2.6-8.9-8.9-2.6 8.9-2.6z"/><circle cx="117" cy="20.5" r="2.6"/><circle cx="143" cy="20.5" r="2.6"/><circle cx="111.5" cy="22.5" r="1.7" opacity=".8"/><circle cx="148.5" cy="22.5" r="1.7" opacity=".8"/><circle cx="8" cy="17" r="1.2"/><circle cx="252" cy="17" r="1.2"/></g></svg>`,
  ramo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120" width="140" height="120"><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M136 6C112 24 86 46 56 76" stroke-width="1.4"/><path d="M128 13l-3-12M128 13l12 1M118 21l-4-13M118 21l14 2M108 30l-5-13M108 30l14 3M98 39l-5-13M98 39l14 4M88 48l-5-12M88 48l13 4M78 57l-5-12M78 57l12 4M68 66l-4-11M68 66l11 5" stroke-width="1"/><path d="M104 34c-10 4-22 6-34 4M84 52c-8 6-18 10-30 10" stroke-width="1.1"/><path d="M96 37l-4-8M90 38l-3-9M84 38l-2-9M76 39l-1-8M96 37l1 9M90 38l1 9M84 38l2 9M76 39l2 8M76 55l-4-7M70 58l-3-8M64 60l-2-8M76 55l1 9M70 58l2 8M64 60l2 8" stroke-width=".9" opacity=".85"/></g><g fill="currentColor"><circle cx="60" cy="40" r="4.2"/><circle cx="52" cy="66" r="3.4"/><circle cx="110" cy="42" r="2.8"/></g></svg>`,
  estrelas: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><g fill="currentColor"><path d="M40 30l1.6 5.4 5.4 1.6-5.4 1.6-1.6 5.4-1.6-5.4-5.4-1.6 5.4-1.6z"/><path d="M170 160l1.2 4 4 1.2-4 1.2-1.2 4-1.2-4-4-1.2 4-1.2z"/><path d="M300 24l1.4 4.6 4.6 1.4-4.6 1.4-1.4 4.6-1.4-4.6-4.6-1.4 4.6-1.4z"/><path d="M360 150l1.2 4 4 1.2-4 1.2-1.2 4-1.2-4-4-1.2 4-1.2z"/><path d="M230 92l1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1z"/><circle cx="110" cy="70" r="1.4"/><circle cx="260" cy="176" r="1.2"/><circle cx="20" cy="140" r="1.2"/><circle cx="335" cy="80" r="1.3"/></g></svg>`,
  presente: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="10" y="26" width="44" height="30" rx="1.5"/><rect x="7" y="18" width="50" height="9" rx="1.5"/><path d="M32 18v38"/><path d="M32 18c-4-9-15-12-17-6-2 5 8 7 17 6zM32 18c4-9 15-12 17-6 2 5-8 7-17 6z"/><path d="M32 18l-6 8M32 18l6 8" opacity=".7"/></g></svg>`,
};

function svgEl(doc, markup, className) {
  const parsed = new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
  const node = doc.importNode(parsed, true);
  node.setAttribute("aria-hidden", "true");
  node.setAttribute("focusable", "false");
  const wrap = doc.createElement(className === "natal-divider" ? "div" : "span");
  wrap.className = className;
  wrap.setAttribute("aria-hidden", "true");
  wrap.append(node);
  return wrap;
}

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

const divisor = (doc) => svgEl(doc, SVG.divisor, "natal-divider");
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

function vip(doc, main) {
  const sec = main.querySelector(".vip-invite");
  if (!sec) return;
  const panel = sec.querySelector(".vip-invite-panel");
  if (panel && !panel.querySelector(".natal-vip-ramo")) {
    panel.prepend(svgEl(doc, SVG.estrelas, "natal-vip-estrelas"), svgEl(doc, SVG.ramo, "natal-vip-ramo"));
    panel.querySelector(".vip-invite-copy")?.prepend(el(doc, "p", { class: "natal-vip-selo" }, TEXTOS.seloVip));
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
      vazio.prepend(svgEl(doc, SVG.presente, "natal-empty-icon"));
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
  if (main) { hero(doc, main); vip(doc, main); colecao(doc, main); }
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
