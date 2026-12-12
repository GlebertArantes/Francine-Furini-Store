import { test } from "node:test";
import assert from "node:assert/strict";
import { christmasActive, christmasHomeEligible } from "../../storefront/js/lib/christmas.js";

test("Natal começa e termina à meia-noite de Brasília, incluindo toda a noite de 25/12", () => {
  assert.equal(christmasActive(new Date("2026-12-01T02:59:59Z")), false);
  assert.equal(christmasActive(new Date("2026-12-01T03:00:00Z")), true);
  assert.equal(christmasActive(new Date("2026-12-26T02:59:59Z")), true);
  assert.equal(christmasActive(new Date("2026-12-26T03:00:00Z")), false);
  assert.equal(christmasActive(new Date("2027-12-12T12:00:00Z")), false);
});

test("abertura aceita home com origem de anúncio, preserva links de peça, carrinho e filtros", () => {
  const now = new Date("2026-12-12T12:00:00-03:00");
  const allowed = ["https://loja.test/", "https://loja.test/#/", "https://loja.test/index.html?utm_source=instagram&fbclid=abc"];
  const blocked = ["https://loja.test/#/produto/vestido", "https://loja.test/#/carrinho", "https://loja.test/#/checkout", "https://loja.test/#/?q=vestido", "https://loja.test/#/?cat=natal", "https://loja.test/#catalogo", "https://loja.test/?produto=vestido", "https://loja.test/admin/"];
  allowed.forEach(url => assert.equal(christmasHomeEligible(new URL(url), now), true, url));
  blocked.forEach(url => assert.equal(christmasHomeEligible(new URL(url), now), false, url));
});
