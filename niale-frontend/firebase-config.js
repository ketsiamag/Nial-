
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyAtFMRhtBGg9ZXjguD9rftIgptkCtMbd3I",
  authDomain: "niale-b67f3.firebaseapp.com",
  databaseURL: "https://niale-b67f3-default-rtdb.firebaseio.com",
  projectId: "niale-b67f3",
  storageBucket: "niale-b67f3.appspot.com",
  appId: "1:348888673026:web:2e17aa153ed2684751b01b",
  
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
