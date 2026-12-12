// Independente dos módulos da loja: mantém uma saída visível se a inicialização falhar.
(() => {
  const panel = document.getElementById("store-startup");
  if (!panel) return;
  const title = document.getElementById("store-startup-title");
  const message = document.getElementById("store-startup-message");
  const retry = document.getElementById("store-startup-retry");
  const failed = () => {
    if (!panel.isConnected) return;
    title.textContent = "Não foi possível abrir a loja";
    message.textContent = "O carregamento demorou ou foi interrompido. Tente novamente.";
    panel.setAttribute("role", "alert");
    retry.hidden = false;
    retry.className = "btn";
  };
  retry.addEventListener("click", () => window.location.reload());
  // Falha no script principal ou em um import não pode deixar uma tela vazia.
  window.addEventListener("error", failed, true);
  window.addEventListener("unhandledrejection", failed);
  window.setTimeout(failed, 15000);
})();
