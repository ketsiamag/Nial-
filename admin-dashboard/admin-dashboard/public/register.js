import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const form = document.getElementById("registerForm");

// Basic UI helpers
function setBusy(el, busy = true) {
  el.disabled = busy;
  el.style.opacity = busy ? "0.7" : "1";
  el.style.pointerEvents = busy ? "none" : "auto";
}
function showToast(msg) {
  alert(msg); 

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = form.querySelector("button[type='submit']");
  setBusy(submitBtn, true);

  // Get values
  const role = document.getElementById("role").value;
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value.trim();

  // Artisan-specific
  const bio = (document.getElementById("bio")?.value || "").trim();
  const portfolio = (document.getElementById("portfolio")?.value || "").trim();
  const ecoFriendly =
    document.getElementById("ecoFriendly")?.value === "yes" ? true : false;

  // Validations
  if (!role) {
    showToast("Please select a role (Buyer or Artisan).");
    setBusy(submitBtn, false);
    return;
  }
  if (password.length < 6) {
    showToast("Password must be at least 6 characters.");
    setBusy(submitBtn, false);
    return;
  }
  if (role === "artisan" && !ecoFriendly) {
    showToast("Only eco-friendly & sustainable artisans can register.");
    setBusy(submitBtn, false);
    return;
  }

  try {
    // 1. Create Firebase Auth user
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const uid = userCredential.user.uid;

    // 2. Save details in Firestore
    const userData = {
      name,
      email,
      phone,
      role,
      createdAt: new Date(),
    };

    if (role === "artisan") {
      userData.bio = bio;
      userData.portfolio = portfolio;
      userData.ecoFriendly = ecoFriendly;
    }

    await setDoc(doc(db, "users", uid), userData);

    showToast("✅ Registration successful! Please log in.");
    window.location.href = "login.html";
  } catch (err) {
    let message = err.message || "Registration failed.";
    if (err.code === "auth/email-already-in-use") {
      message = "That email is already in use.";
    } else if (err.code === "auth/invalid-email") {
      message = "Please enter a valid email.";
    } else if (err.code === "auth/weak-password") {
      message = "Password is too weak (min 6 characters).";
    }
    showToast("❌ Error: " + message);
  } finally {
    setBusy(submitBtn, false);
  }
});}
