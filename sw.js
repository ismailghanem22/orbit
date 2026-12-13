/* Alerts for My Finances. Only shows a fixed note: the push carries no text, so nothing about money is on the lock screen.
   No caching: the app's files always come fresh from the site. */
self.addEventListener('push', function (e) {
  e.waitUntil(Promise.all([
    self.registration.showNotification('Malak', { body: 'New message', tag: 'msg', renotify: true, icon: 'apple-touch-icon.png', badge: 'favicon.png' }),
    self.navigator && self.navigator.setAppBadge ? self.navigator.setAppBadge().catch(function () {}) : null
  ]));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf(self.registration.scope) === 0 && 'focus' in l[i]) return l[i].focus();
    return self.clients.openWindow('./');
  }));
});
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
