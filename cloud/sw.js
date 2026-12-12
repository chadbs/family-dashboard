/* The Solanyk House — service worker.

   It does one job: show the notifications the server pushes (reminders and
   notes) and open the app when one is tapped. It deliberately caches
   nothing, so the app is always the latest build, exactly as before.

   iOS only delivers push to a page added to the Home Screen (iOS 16.4+),
   and requires that every push shows a notification — this always does. */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let msg = {};
  try {
    msg = event.data ? event.data.json() : {};
  } catch (e) {
    msg = { body: event.data ? event.data.text() : "" };
  }
  const title = msg.title || "The Solanyk House";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: msg.body || "",
      tag: msg.tag || undefined,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      data: { url: msg.url || "/" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if ("focus" in w) {
          w.postMessage({ type: "open", url: url });
          return w.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
