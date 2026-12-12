import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../../storefront/js/startup.js", import.meta.url), "utf8");
function page() {
  const nodes = Object.fromEntries(["store-startup", "store-startup-title", "store-startup-message", "store-startup-retry"].map(id => [id, {
    textContent: "Carregando", hidden: true, isConnected: true, attrs: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener(_type, fn) { this.click = fn; },
  }]));
  const events = {};
  let timeout;
  let reloads = 0;
  runInNewContext(source, {
    document: { getElementById: id => nodes[id] },
    window: {
      addEventListener: (name, fn) => { events[name] = fn; },
      setTimeout: (fn, ms) => { assert.equal(ms, 15000); timeout = fn; },
      location: { reload: () => { reloads++; } },
    },
  });
  return { nodes, events, timeout: () => timeout(), reloads: () => reloads };
}
test("falha ao carregar módulo mostra aviso e botão de nova tentativa", () => {
  const p = page();
  p.events.error();
  assert.equal(p.nodes["store-startup"].attrs.role, "alert");
  assert.match(p.nodes["store-startup-title"].textContent, /Não foi possível/);
  assert.equal(p.nodes["store-startup-retry"].hidden, false);
  p.nodes["store-startup-retry"].click();
  assert.equal(p.reloads(), 1);
});
test("script que nunca termina também oferece recuperação", () => {
  const p = page();
  p.timeout();
  assert.equal(p.nodes["store-startup-retry"].hidden, false);
});
test("erro posterior não substitui loja já montada nem revela recuperação antiga", () => {
  const p = page();
  p.nodes["store-startup"].isConnected = false;
  p.timeout();
  p.events.unhandledrejection();
  assert.equal(p.nodes["store-startup-retry"].hidden, true);
});
