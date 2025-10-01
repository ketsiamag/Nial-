import { auth, db } from "../firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

document.getElementById('artisanRegisterForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const phone = document.getElementById('phone').value.trim();
  const bio = document.getElementById('bio').value.trim();
  const portfolio = document.getElementById('portfolio').value.trim();

  if (!name || !email || !password || !phone || !bio) {
    alert("Please fill in all required fields.");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return;
  }

  if (!/^\d{7,15}$/.test(phone)) {
    alert("Please enter a valid phone number (numbers only).");
    return;
  }

  if (bio.length < 10) {
    alert("Bio should be at least 10 characters long.");
    return;
  }

  if (portfolio && !/^https?:\/\/.+\..+/.test(portfolio)) {
    alert("Please enter a valid portfolio URL (starting with http or https).");
    return;
  }

  try {
    // Firebase user creation
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Firestore user profile storage
    await setDoc(doc(db, "artisans", user.uid), {
      name,
      email,
      phone,
      bio,
      portfolio,
      role: 'artisan',
      createdAt: serverTimestamp()
    });

    alert("✅ Registration successful!");
    window.location.href = "login.html"; 

  } catch (error) {
    console.error("Registration Error:", error.message);
    alert("❌ " + error.message);
  }
});
