importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCIHqDLDqP74bw-iRrbiJi9e5kkik_HHNI",
  authDomain: "eb-forum.firebaseapp.com",
  databaseURL: "https://eb-forum-default-rtdb.firebaseio.com",
  projectId: "eb-forum",
  storageBucket: "eb-forum.appspot.com",
  messagingSenderId: "673323293078",
  appId: "1:673323293078:web:eaaf8b19d37eb92584e5b7"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      icon: '/icon.png'
    }
  );
});
