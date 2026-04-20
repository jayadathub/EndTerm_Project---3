import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// EcoSync Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBULyetpAc9EPmyKJV-KBgs9OVMEN-Jfz8",
  authDomain: "ecosync-c3f1c.firebaseapp.com",
  projectId: "ecosync-c3f1c",
  storageBucket: "ecosync-c3f1c.firebasestorage.app",
  messagingSenderId: "271742707002",
  appId: "1:271742707002:web:0971a0efc8e6812eb59c03",
  measurementId: "G-FDTNEGXDPP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("🔥 Firebase initialized for project:", firebaseConfig.projectId);

export default app;
