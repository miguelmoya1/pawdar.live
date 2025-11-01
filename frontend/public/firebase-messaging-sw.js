/* Firebase Cloud Messaging Service Worker */
// This file must be served at the root (no redirects). Ensure hosting serves it directly.
importScripts('https://www.gstatic.com/firebasejs/10.14.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.0/firebase-messaging-compat.js');

firebase.initializeApp({
  projectId: 'pawdar-6379f',
  appId: '1:532914901023:web:f8c5faf887982000c9452a',
  storageBucket: 'pawdar-6379f.firebasestorage.app',
  apiKey: 'AIzaSyAfGGhEACySwEhUYD3ZAamJNplB8AMBjIg',
  authDomain: 'pawdar-6379f.firebaseapp.com',
  messagingSenderId: '532914901023',
  measurementId: 'G-TPN9E0PMR5'
});

const messaging = firebase.messaging();

// Optional: background message handler (adjust as needed)
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Pawdar';
  const options = {
    body: payload.notification?.body,
    icon: '/imgs/pawdar.webp',
    data: payload.data || {}
  };
  return self.registration.showNotification(title, options);
});
