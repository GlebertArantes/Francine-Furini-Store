// Campanha exclusiva da Francine. Horários absolutos equivalentes ao fuso de Brasília.
export const CHRISTMAS_START = Date.parse("2026-12-01T00:00:00-03:00");
export const CHRISTMAS_END = Date.parse("2026-12-26T00:00:00-03:00");
export const christmasActive = (now = Date.now()) => +now >= CHRISTMAS_START && +now < CHRISTMAS_END;

export function christmasHomeEligible(location, now = Date.now()) {
  if (!christmasActive(now) || !/^\/(?:index\.html)?$/.test(location.pathname)) return false;
  if (!["", "#", "#/"].includes(location.hash)) return false;
  return [...new URLSearchParams(location.search).keys()].every(key => /^(utm_[\w]+|fbclid|gclid|igshid)$/i.test(key));
}

export function installChristmas({ win = window, doc = document } = {}) {
  let dialog = null;
  const close = () => { if (dialog) { dialog.close(); dialog.remove(); dialog = null; } };
  const sync = () => {
    const active = christmasActive();
    doc.body.classList.toggle("ff-christmas", active);
    if (!active) doc.querySelectorAll(".ff-christmas-greeting").forEach(node => node.remove());
    if (!christmasHomeEligible(win.location)) close();
  };
  const enter = () => {
    sync();
    if (dialog || !christmasHomeEligible(win.location)) return;
    dialog = doc.createElement("dialog");
    dialog.className = "ff-christmas-opening";
    dialog.setAttribute("aria-labelledby", "ff-christmas-title");
    dialog.setAttribute("aria-describedby", "ff-christmas-message");
    // Só conteúdo fixo da campanha. Nenhum dado do catálogo entra em innerHTML.
    dialog.innerHTML = `<div class="ff-christmas-ribbon ff-christmas-ribbon-h" aria-hidden="true"></div>
      <div class="ff-christmas-ribbon ff-christmas-ribbon-v" aria-hidden="true"></div>
      <div class="ff-christmas-gift">
        <img class="ff-christmas-bow" src="./assets/christmas/gift.svg" alt="" width="660" height="640">
        <div class="ff-christmas-card">
          <p class="ff-christmas-brand">Francine Furini Store</p>
          <h2 id="ff-christmas-title">Feliz Natal</h2>
          <p id="ff-christmas-message">Que seu fim de ano seja<br>cheio de encanto.</p>
          <button type="button" class="ff-christmas-enter">Entrar na loja</button>
        </div>
      </div>
      <button type="button" class="ff-christmas-close" aria-label="Fechar mensagem de Natal">×</button>`;
    dialog.querySelectorAll("button").forEach(button => button.addEventListener("click", close));
    dialog.addEventListener("click", event => { if (event.target === dialog) close(); });
    dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
    doc.body.append(dialog);
    try { dialog.showModal(); } catch { close(); }
  };
  enter();
  // Home por hash é uma entrada; busca/produto/carrinho nunca mostram a abertura.
  win.addEventListener("hashchange", enter);
  win.addEventListener("pageshow", event => { if (event.persisted) enter(); });
  const timer = win.setInterval(sync, 60000);
  return () => { close(); win.clearInterval(timer); win.removeEventListener("hashchange", enter); };
}
