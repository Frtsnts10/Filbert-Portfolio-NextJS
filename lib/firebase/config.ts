import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDwGNazWvWCQhHtC36EvOAkcIYvW2hOxME",
  authDomain: "personal-projects-b048f.firebaseapp.com",
  projectId: "personal-projects-b048f",
  storageBucket: "personal-projects-b048f.firebasestorage.app",
  messagingSenderId: "604119320578",
  appId: "1:604119320578:web:29c574db1d42360fe73f1b",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
