import { test } from "node:test";
import assert from "node:assert/strict";
import { createApi } from "../../storefront/js/lib/api.js";

const config = { supabaseUrl: "https://fixture.invalid", key: "fixture" };
test("catálogo sem resposta termina e cancela a requisição", { timeout: 1000 }, async () => {
  let signal;
  const api = createApi(config, (_url, init) => { signal = init.signal; return new Promise(() => {}); }, { timeoutMs: 10 });
  await assert.rejects(api.getProducts(), /api_timeout/);
  assert.equal(signal.aborted, true);
});
test("limite cobre também um corpo de resposta que nunca termina", { timeout: 1000 }, async () => {
  const api = createApi(config, async () => ({ ok: true, json: () => new Promise(() => {}) }), { timeoutMs: 10 });
  await assert.rejects(api.getProducts(), /api_timeout/);
});
test("nova tentativa após timeout consegue carregar sem reutilizar sinal cancelado", async () => {
  const signals = [];
  const api = createApi(config, async (_url, init) => {
    signals.push(init.signal);
    if (signals.length === 1) return new Promise(() => {});
    return { ok: true, json: async () => [] };
  }, { timeoutMs: 10 });
  await assert.rejects(api.getProducts(), /api_timeout/);
  assert.deepEqual(await api.getProducts(), []);
  assert.equal(signals[0].aborted, true);
  assert.equal(signals[1].aborted, false);
});
test("erro HTTP original continua visível", async () => {
  const api = createApi(config, async () => ({ ok: false, status: 503 }));
  await assert.rejects(api.getProducts(), /api_503/);
});
