// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-analytics.js";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBAAGHTFmM3JQcvBAQiZcb2lDx-lG_1TxE",
  authDomain: "e-commerce-102f7.firebaseapp.com",
  projectId: "e-commerce-102f7",
  storageBucket: "e-commerce-102f7.firebasestorage.app",
  messagingSenderId: "1024270082006",
  appId: "1:1024270082006:web:fe9ae101e2b6e8a52e4e77",
  measurementId: "G-38Y20PSYTT"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
