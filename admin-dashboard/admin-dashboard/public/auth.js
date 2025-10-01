// auth.js
import { auth, db } from "./firebase-config.js";
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut 
} from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore.js";

// Register new user
export async function registerUser(email, password, role) {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCred.user;

  // Save role in Firestore
  await setDoc(doc(db, "users", user.uid), {
    email: email,
    role: role,
    createdAt: new Date()
  });

  return user;
}

// Login existing user
export async function loginUser(email, password) {
  const userCred = await signInWithEmailAndPassword(auth, email, password);
  return userCred.user;
}

// Get role of logged-in user
export async function getUserRole(uid) {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists() ? docSnap.data().role : null;
}

// Logout
export async function logoutUser() {
  await signOut(auth);
}
