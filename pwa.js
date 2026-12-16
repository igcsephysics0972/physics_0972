(() => {
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
  }
  let installPrompt;
  const button = document.getElementById('install-app');
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); installPrompt = event; button.hidden = false;
  });
  button.addEventListener('click', async () => {
    if (!installPrompt) return;
    const prompt = installPrompt; installPrompt = null; button.hidden = true;
    await prompt.prompt();
  });
  window.addEventListener('appinstalled', () => {button.hidden = true; installPrompt = null;});
})();