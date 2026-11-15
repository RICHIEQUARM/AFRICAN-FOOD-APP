// eslint-disable-next-line no-undef
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js",
);
// eslint-disable-next-line no-undef
importScripts(
  "https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js",
);

/* global firebase */

firebase.initializeApp({
  apiKey: "AIzaSyC01noxVJVW9bGeotO-1gUhm1MofEKMyx0",
  authDomain: "foodapp-3653e.firebaseapp.comx",
  projectId: "foodapp-3653e",
  storageBucket: "foodapp-3653e.firebasestorage.app",
  messagingSenderId: "712288712411",
  appId: "1:712288712411:web:e8ca406db498ba44f2fefe",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "/food1.png",
  });
});
