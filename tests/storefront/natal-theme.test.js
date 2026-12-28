import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { temaNatalAtivo, NATAL_FIM, TEXTOS } from "../../storefront/js/natal.js";

const css = readFileSync(new URL("../../storefront/css/natal.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../../storefront/index.html", import.meta.url), "utf8");

test("tema de Natal fica ativo até 29/12 inclusive (meia-noite de Brasília) e dá lugar ao Ano Novo", () => {
  assert.equal(temaNatalAtivo(new Date("2026-12-12T12:00:00-03:00")), true);
  assert.equal(temaNatalAtivo(new Date("2026-12-29T23:59:59-03:00")), true);
  assert.equal(temaNatalAtivo(NATAL_FIM), false);
});

test("desligar = remover uma linha: todo o natal.css depende de body.tema-natal", () => {
  const body = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, "");
  const selectors = [...body.matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim()).filter((s) => !s.startsWith("@"));
  assert.ok(selectors.length > 20);
  for (const group of selectors) for (const sel of group.split(",")) assert.match(sel.trim(), /^(body)?\.tema-natal\b/, sel);
  assert.equal((html.match(/<script type="module" src="\.\/js\/natal\.js"><\/script>/g) ?? []).length, 1);
  assert.match(html, /<link rel="stylesheet" href="\.\/css\/natal\.css">/);
});

test("textos do tema conforme aprovado; aviso do Como comprar não é alterado", () => {
  assert.equal(TEXTOS.faixa, "Looks para Natal e Ano Novo");
  assert.equal(TEXTOS.faixaLink, "Fale com a Fran");
  assert.equal(TEXTOS.titulo, "Looks para as festas");
  assert.equal(TEXTOS.vazio, "Nossa seleção de Natal está chegando. Fale com a Francine e garanta seu look para as festas.");
  assert.equal(TEXTOS.vazioBotao, "Falar no WhatsApp");
  assert.deepEqual(TEXTOS.rodape, ["Boas festas", "Francine Furini Store"]);
  assert.doesNotMatch(readFileSync(new URL("../../storefront/js/natal.js", import.meta.url), "utf8"), /NOTICE|how-note|innerHTML/);
});
