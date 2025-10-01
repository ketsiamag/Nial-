// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAtFMRhtBGg9ZXjguD9rftIgptkCtMbd3I",
  authDomain: "niale-b67f3.firebaseapp.com",
  databaseURL: "https://niale-b67f3-default-rtdb.firebaseio.com",
  projectId: "niale-b67f3",
  storageBucket: "niale-b67f3.firebasestorage.app",
  messagingSenderId: "348888673026",
  appId: "1:348888673026:web:2e17aa153ed2684751b01b",
  measurementId: "G-HF2J31QKG5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);