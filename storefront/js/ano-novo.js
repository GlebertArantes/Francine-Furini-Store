/*
 * TEMA DE ANO NOVO (site inteiro) — Francine Furini Store
 *
 * Entra em ANO_NOVO_INICIO, no lugar do tema de Natal (js/natal.js termina no mesmo instante),
 * e se desliga sozinho em ANO_NOVO_FIM, inclusive em abas que ficaram abertas.
 * COMO DESATIVAR ANTES: apague, no storefront/index.html, a linha
 *   <script type="module" src="./js/ano-novo.js"></script>
 *
 * Só acrescenta enfeites ao que a loja já renderizou. Não mexe em produtos, preços, carrinho,
 * filtros nem pedido; o WhatsApp usado é o MESMO link que a loja já mostra.
 */
import { h } from "./lib/dom.js";
import { homeLimpa } from "./lib/christmas.js";
import { linkWhatsApp } from "./natal.js";

export const ANO_NOVO_INICIO = Date.parse("2026-12-30T00:00:00-03:00");
export const VIRADA = Date.parse("2027-01-01T00:00:00-03:00");
export const ANO_NOVO_FIM = Date.parse("2027-01-07T00:00:00-03:00");
export const anoNovoAtivo = (now = Date.now()) => +now >= ANO_NOVO_INICIO && +now < ANO_NOVO_FIM;

export const SAUDACAO = "Feliz Ano Novo";
export const DESEJO = "Que 2027 seja leve, bonito e cheio de encanto.";
const VAZIO_ORIGINAL = "Novidades em breve";

/** Os textos mudam sozinhos na virada: antes falam da festa, depois do ano que começou. */
export const textos = (now = Date.now()) => +now < VIRADA
  ? { faixa: "Looks para a virada", titulo: "Looks para a virada", subtitulo: "Peças para receber 2027 com elegância." }
  : { faixa: "Feliz 2027", titulo: "Looks para começar 2027", subtitulo: "Peças para viver o novo ano com elegância." };

const CLASSE = "tema-ano-novo";
const ARTE = "./assets/ano-novo/";

// Só escreve quando muda: o observador abaixo reage a qualquer alteração do DOM.
const escrever = (node, texto) => { if (node.textContent !== texto) node.textContent = texto; };

const divisor = () => h("div", { class: "an-enfeite an-divisor", "aria-hidden": "true" },
  h("img", { src: `${ARTE}flores.v1.webp`, alt: "", width: 240, height: 240, loading: "lazy", decoding: "async" }));
const divisorDepois = (node) => { if (!node.nextElementSibling?.classList.contains("an-divisor")) node.after(divisor()); };

function faixa(doc, app, t) {
  let barra = app.querySelector(":scope > .an-faixa");
  if (!barra) {
    const header = app.querySelector(":scope > .site-header");
    if (!header) return;
    barra = h("div", { class: "an-enfeite an-faixa", role: "region", "aria-label": "Aviso de Ano Novo" }, h("p", {},
      h("span", { class: "an-faixa-texto" }),
      h("a", { class: "an-faixa-link hidden", target: "_blank", rel: "noopener noreferrer" }, "Fale com a Fran", h("span", { class: "sr-only" }, " (abre o WhatsApp em nova aba)"))));
    header.before(barra);
  }
  escrever(barra.querySelector(".an-faixa-texto"), t.faixa);
  ligarWhatsApp(doc, barra.querySelector("a"));
}

function ligarWhatsApp(doc, link) {
  const url = linkWhatsApp(doc);
  if (url && link.getAttribute("href") !== url) link.setAttribute("href", url);
  link.classList.toggle("hidden", !url);
}

function capa(main) {
  const hero = main.querySelector("section.hero");
  if (!hero) return;
  if (!hero.querySelector(".an-saudacao")) {
    hero.querySelector(".wrap")?.prepend(h("p", { class: "an-enfeite an-saudacao" }, SAUDACAO));
    hero.append(h("div", { class: "an-enfeite an-bolhas", "aria-hidden": "true" }, Array.from({ length: 12 }, () => h("i", {}))));
  }
  divisorDepois(hero);
}

function colecao(doc, main, t) {
  const catalogo = main.querySelector("#catalogo");
  if (!catalogo) return;
  if (main.querySelector("section.hero")) {
    if (!catalogo.querySelector(".an-colecao")) {
      catalogo.prepend(h("div", { class: "an-enfeite an-colecao" }, h("h2", {}), h("p", {})));
      // O título simples "Coleção" some só na aparência, enquanto o tema está ligado.
      catalogo.querySelectorAll(".section-head").forEach((head) => { if (head.textContent.trim() === "Coleção") head.classList.add("an-trocado"); });
    }
    escrever(catalogo.querySelector(".an-colecao h2"), t.titulo);
    escrever(catalogo.querySelector(".an-colecao p"), t.subtitulo);
    if (main.querySelector(".how")) divisorDepois(catalogo);
  }
  const vazio = [...catalogo.querySelectorAll(".state")].find((s) => s.querySelector("h2")?.textContent.trim() === VAZIO_ORIGINAL);
  if (!vazio) return;
  if (!vazio.querySelector(".an-vazio-botao")) {
    vazio.append(h("a", { class: "an-enfeite btn an-vazio-botao hidden", target: "_blank", rel: "noopener noreferrer" },
      "Falar no WhatsApp", h("span", { class: "sr-only" }, " (abre em nova aba)")));
  }
  ligarWhatsApp(doc, vazio.querySelector(".an-vazio-botao"));
}

function rodape(app) {
  const wrap = app.querySelector(".site-footer > .wrap");
  if (wrap && !wrap.querySelector(".an-rodape")) wrap.prepend(h("p", { class: "an-enfeite an-rodape" }, DESEJO));
}

export function decorar(doc = document, now = Date.now()) {
  const app = doc.getElementById("app");
  if (!app) return;
  const t = textos(now);
  faixa(doc, app, t);
  rodape(app);
  const main = app.querySelector("main");
  if (main) { capa(main); colecao(doc, main, t); }
}

/** Abertura da home, com as mesmas regras da de Natal: nunca aparece em peça, busca, carrinho ou pedido. */
function criarAbertura(win, doc) {
  let dialog = null;
  const fechar = () => { if (dialog) { dialog.close(); dialog.remove(); dialog = null; } };
  const abrir = () => {
    if (!homeLimpa(win.location) || !anoNovoAtivo()) return fechar();
    if (dialog) return;
    dialog = h("dialog", { class: "an-abertura", "aria-labelledby": "an-abertura-titulo", "aria-describedby": "an-abertura-texto" },
      h("div", { class: "an-cartao" },
        h("img", { src: `${ARTE}brinde.v1.webp`, alt: "", width: 900, height: 951 }),
        h("div", { class: "an-cartao-texto" },
          h("p", { class: "an-cartao-marca" }, "Francine Furini Store"),
          h("h2", { id: "an-abertura-titulo" }, SAUDACAO),
          h("p", { id: "an-abertura-texto" }, DESEJO),
          h("button", { type: "button", class: "an-entrar", onclick: fechar }, "Entrar na loja")),
        h("button", { type: "button", class: "an-fechar", "aria-label": "Fechar mensagem de Ano Novo", onclick: fechar }, "×")));
    dialog.addEventListener("click", (e) => { if (e.target === dialog) fechar(); });
    dialog.addEventListener("cancel", (e) => { e.preventDefault(); fechar(); });
    doc.body.append(dialog);
    try { dialog.showModal(); dialog.querySelector(".an-entrar").focus(); } catch { fechar(); }
  };
  return { abrir, fechar };
}

export function instalarAnoNovo({ win = window, doc = document } = {}) {
  const app = doc.getElementById("app");
  if (!app || !anoNovoAtivo()) return;
  doc.body.classList.add(CLASSE);
  const abertura = criarAbertura(win, doc);
  // As telas trocam o conteúdo a cada rota; reaplica os enfeites (idempotente) em seguida.
  let agendado = false;
  const observer = new MutationObserver(() => {
    if (agendado) return;
    agendado = true;
    queueMicrotask(() => { agendado = false; if (anoNovoAtivo()) decorar(doc); });
  });
  const voltou = (e) => { if (e.persisted) abertura.abrir(); };
  const timer = win.setInterval(() => {
    if (anoNovoAtivo()) return decorar(doc);
    win.clearInterval(timer);
    observer.disconnect();
    win.removeEventListener("hashchange", abertura.abrir);
    win.removeEventListener("pageshow", voltou);
    abertura.fechar();
    doc.querySelectorAll(".an-enfeite").forEach((node) => node.remove());
    doc.body.classList.remove(CLASSE);
  }, 60000);
  win.addEventListener("hashchange", abertura.abrir);
  win.addEventListener("pageshow", voltou);
  decorar(doc);
  observer.observe(app, { childList: true, subtree: true });
  abertura.abrir();
}

if (typeof window !== "undefined" && typeof document !== "undefined" && document.getElementById("app")) instalarAnoNovo();
