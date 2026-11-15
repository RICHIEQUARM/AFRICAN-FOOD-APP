import { useEffect } from "react";
import { getToken, onMessage } from "firebase/messaging";
import { messaging, auth } from "../services/firebase";
import { onAuthStateChanged } from "firebase/auth";
import api from "../services/api";

const VAPID_KEY =
  "BBPi2TdSftLjAGM_b0C795HH_VhSo0VelalbjNyuZdIm-hInH3VVKtUgAXu_M9THTjpg859HeZqk8WcmivuOJY4";

export function useFcmToken() {
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (!user) return;

      try {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
          console.log("Notification permission denied");
          return;
        }

        const registration = await navigator.serviceWorker.register(
          "/firebase-messaging-sw.js",
        );

        const token = await getToken(messaging, {
          vapidKey: VAPID_KEY,
          serviceWorkerRegistration: registration,
        });

        if (token) {
          const idToken = await auth.currentUser.getIdToken();
          await api.post(
            "/api/notifications/register-device/",
            { registration_id: token },
            { headers: { Authorization: `Bearer ${idToken}` } },
          );
        }
      } catch (err) {
        console.error("FCM Error", err);
      }
    });

    //this side handles when a user is active on the app
    const unsubscribeMessage = onMessage(messaging, (payload) => {
      console.log("foreground message:", payload);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeMessage();
    };
  }, []);
}
