// lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDKdJCmFdJFslFBfT1IzVdRwBIo_qR7HWs",
  authDomain: "romantic-haven.firebaseapp.com",
  projectId: "romantic-haven",
  storageBucket: "romantic-haven.firebasestorage.app",
  messagingSenderId: "824160967958",
  appId: "1:824160967958:web:1a5754133ad68007f48437",
  measurementId: "G-C7F1E114F6",
};

// Initialize Firebase app if none exists, else use existing one
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore
const db = getFirestore(app);

export { db };
