// src/auth.js
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "./services/firebase";

const provider = new GoogleAuthProvider();

export const login = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user; // contains uid, displayName, email, photoURL
  } catch (err) {
    console.error(err);
  }
};

export const logout = async () => {
  await signOut(auth);
};
