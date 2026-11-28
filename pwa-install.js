(() => {
  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pwa-install-button';
  button.setAttribute('aria-label', 'Instalar IPV Digital en este dispositivo');
  button.title = 'Instalar IPV Digital';
  button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 16v4h14v-4"/></svg><span>Instalar app</span>';
  document.body.appendChild(button);

  const style = document.createElement('style');
  style.textContent = `
    .pwa-install-button{position:fixed;right:18px;bottom:18px;z-index:110;display:flex;align-items:center;gap:9px;padding:12px 16px;border:0;border-radius:999px;background:#0f766e;color:#fff;font:600 14px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;box-shadow:0 6px 18px rgba(15,118,110,.32);cursor:pointer;transition:transform .15s,background .15s}
    .pwa-install-button:hover{background:#115e59;transform:translateY(-2px)}
    .pwa-install-button:focus-visible{outline:3px solid #f59e0b;outline-offset:3px}
    .pwa-install-button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    @media print{.pwa-install-button{display:none!important}}
  `;
  document.head.appendChild(style);

  let installPrompt;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
  });

  button.addEventListener('click', async () => {
    if (!installPrompt) {
      const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const instructions = isAppleMobile
        ? 'En Safari, toca Compartir y luego “Añadir a pantalla de inicio”.'
        : 'Abre el menú del navegador y elige “Instalar aplicación” o “Añadir a pantalla de inicio”.';
      if (typeof window.showToast === 'function') window.showToast(instructions);
      else window.alert(instructions);
      return;
    }

    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') button.remove();
    installPrompt = null;
  });

  window.addEventListener('appinstalled', () => button.remove());

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch((error) => {
        console.error('No se pudo activar el modo sin conexión:', error);
      });
    }, { once: true });
  }
})();
