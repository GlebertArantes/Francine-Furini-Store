import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { anoNovoAtivo, textos, ANO_NOVO_INICIO, ANO_NOVO_FIM } from "../../storefront/js/ano-novo.js";
import { NATAL_FIM } from "../../storefront/js/natal.js";
import { homeLimpa } from "../../storefront/js/lib/christmas.js";

const ler = (p) => readFileSync(new URL(`../../storefront/${p}`, import.meta.url), "utf8");
const css = ler("css/ano-novo.css");
const html = ler("index.html");

test("Ano Novo começa quando o Natal termina e se desliga depois de 06/01 (Brasília)", () => {
  assert.equal(ANO_NOVO_INICIO, NATAL_FIM);
  assert.equal(anoNovoAtivo(ANO_NOVO_INICIO - 1), false);
  assert.equal(anoNovoAtivo(ANO_NOVO_INICIO), true);
  assert.equal(anoNovoAtivo(new Date("2027-01-06T23:59:59-03:00")), true);
  assert.equal(anoNovoAtivo(ANO_NOVO_FIM), false);
  assert.equal(anoNovoAtivo(new Date("2027-12-30T12:00:00-03:00")), false);
});

test("textos trocam sozinhos à meia-noite da virada", () => {
  assert.equal(textos(new Date("2026-12-31T23:59:59-03:00")).titulo, "Looks para a virada");
  assert.equal(textos(new Date("2027-01-01T00:00:00-03:00")).titulo, "Looks para começar 2027");
});

test("abertura só na home limpa, sem interromper peça, busca, carrinho ou pedido", () => {
  for (const u of ["/", "/#/", "/?utm_source=instagram&fbclid=a"]) assert.equal(homeLimpa(new URL(u, "https://loja.test")), true, u);
  for (const u of ["/#/produto/x", "/#/carrinho", "/#/checkout", "/#/pedido", "/#/?q=saia", "/#/?cat=saias", "/?produto=x"]) assert.equal(homeLimpa(new URL(u, "https://loja.test")), false, u);
});

test("todo o CSS depende de body.tema-ano-novo e as artes existem", () => {
  const body = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, "");
  const seletores = [...body.matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim()).filter((s) => !s.startsWith("@"));
  assert.ok(seletores.length > 20);
  for (const grupo of seletores) for (const s of grupo.split(",")) assert.match(s.trim(), /^(body)?\.tema-ano-novo\b/, s);
  assert.equal(html.split('<script type="module" src="./js/ano-novo.js"></script>').length, 2);
  assert.match(html, /<link rel="stylesheet" href="\.\/css\/ano-novo\.css">/);
  for (const f of ["cenario", "brinde", "flores"]) assert.ok(existsSync(new URL(`../../storefront/assets/ano-novo/${f}.v1.webp`, import.meta.url)), f);
});
