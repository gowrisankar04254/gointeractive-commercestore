 import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

export const app=initializeApp({
  apiKey:"AIzaSyAx05UX3fDoZrf3S5AIkd54w1MU6TwcOZA",
  authDomain:"gointeractive-ecommersestore.firebaseapp.com",
  projectId:"gointeractive-ecommersestore",
  storageBucket:"gointeractive-ecommersestore.firebasestorage.app",
  messagingSenderId:"942748464365",
  appId:"1:942748464365:web:ff77d308ee3259dba4c8e4",
  measurementId:"G-1GV117JV5S"
});

// Analytics loads separately, so if it fails the store still works
import("https://www.gstatic.com/firebasejs/13.5.0/firebase-analytics.js")
  .then(m=>m.isSupported().then(ok=>{if(ok)m.getAnalytics(app)}))
  .catch(()=>{});
