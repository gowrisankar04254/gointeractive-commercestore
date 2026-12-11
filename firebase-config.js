import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "మీ_API_KEY",
  authDomain: "మీ_PROJECT.firebaseapp.com",
  projectId: "మీ_PROJECT_ID",
  storageBucket: "మీ_PROJECT.appspot.com",
  messagingSenderId: "మీ_SENDER_ID",
  appId: "మీ_APP_ID"
};

export const app = initializeApp(firebaseConfig);
