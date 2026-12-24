// Reçoit la pastille quand la page est fermée. Aucun nom de client dans la notification.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let n = 1; try { n = Math.max(1, e.data.json().n | 0); } catch { /* message vide */ }
  e.waitUntil(Promise.all([
    self.registration.showNotification('Ton planning a changé', { body: n > 1 ? n + ' missions ont changé.' : 'Une mission a changé.', tag: 'planning', icon: 'icones/icone-192.png', lang: 'fr' }),
    self.navigator.setAppBadge?.(n).catch(() => {}),
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./')));
});
