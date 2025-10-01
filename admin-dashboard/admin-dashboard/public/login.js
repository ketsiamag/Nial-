import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");

function setBusy(el, busy = true) {
  el.disabled = busy;
  el.style.opacity = busy ? "0.7" : "1";
  el.style.pointerEvents = busy ? "none" : "auto";
}

function showToast(msg, type = "info") {
  alert(msg);
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = loginForm.querySelector("button[type='submit']");
  setBusy(submitBtn, true);

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    showToast("Please enter both email and password.", "error");
    setBusy(submitBtn, false);
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    // Fetch role from Firestore
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) throw new Error("User profile missing!");

    const userData = snap.data();

    // Save session in localStorage
    localStorage.setItem("user", JSON.stringify({
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      role: userData.role
    }));

    // Redirect based on role
    if (userData.role === "admin") {
      window.location.href = "/admin-dashboard/admin-dashboard/public/dashboard.html";
    } else if (userData.role === "artisan") {
      window.location.href = "/admin-dashboard/artisan-dashboard/public/artisan-dashboard.html";
    } else {
      window.location.href = "checkout.html";
    }

  } catch (err) {
    const code = err.code || "";
    let message = err.message || "Login failed.";
    if (code.includes("auth/user-not-found")) {
      message = "No account found with that email.";
    } else if (code.includes("auth/wrong-password")) {
      message = "Incorrect password.";
    } else if (code.includes("auth/invalid-email")) {
      message = "Invalid email address.";
    }
    showToast("❌ " + message, "error");
  } finally {
    setBusy(submitBtn, false);
  }
});
