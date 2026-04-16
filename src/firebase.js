import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";

// 🔑 config ของคุณ (ถูกแล้ว)
const firebaseConfig = {
  apiKey: "AIzaSyBzgaOIGZ9po5UiA0p6hDc6GQ-WDZBNwP8",
  authDomain: "moviemood-aad0a.firebaseapp.com",
  projectId: "moviemood-aad0a",
  storageBucket: "moviemood-aad0a.firebasestorage.app",
  messagingSenderId: "800679457355",
  appId: "1:800679457355:web:b23b65efa264646e71d3ce",
};

// 🚀 init app
const app = initializeApp(firebaseConfig);

// 🔥 ใช้ Firestore
export const db = getFirestore(app);

// 📦 reference collection
export const watchlistRef = collection(db, "watchlist");

// ✅ export function ที่ต้องใช้
export { addDoc, getDocs };