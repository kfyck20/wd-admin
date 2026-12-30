// Refresh only a previously installed garden worker before the first visit from the map.
(async () => {
  if (!('serviceWorker' in navigator)) return;
  const scope = new URL('./eunhye-original/', location.href).href;
  const registration = await navigator.serviceWorker.getRegistration(scope);
  if (registration?.scope === scope && registration.active?.scriptURL === scope + 'sw.js') {
    await registration.update();
  }
})().catch(() => {}); // Offline map access must remain available.
