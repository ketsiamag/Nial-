// artisan-dashboard.js
import { auth, db } from "./firebase-config.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import {
  collection, addDoc, getDocs, query, where,
  onSnapshot, serverTimestamp, updateDoc, doc, deleteDoc, getDoc
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Current Artisan
let currentArtisanId = null;

//  Check if logged in and role is artisan
onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentArtisanId = user.uid;
    console.log("Logged in as:", user.email);

    // Verify role in Firestore
    const userDoc = await getDoc(doc(db, "users", currentArtisanId));
    if (!userDoc.exists() || userDoc.data().role !== "artisan") {
      alert("⛔ Access denied. Only artisans can view this page.");
      window.location.href = "login.html";
      return;
    }

    loadProducts();
    loadOrders();
  } else {
    window.location.href = "login.html"; // redirect if not logged in
  }
});

// Logout
window.logout = async function () {
  await signOut(auth);
  window.location.href = "login.html";
};

//  Upload Product
document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const description = document.getElementById("productDescription").value.trim();
  const price = parseFloat(document.getElementById("productPrice").value);
  const stock = parseInt(document.getElementById("productStock").value);
  const imageUrl = document.getElementById("productImage").value.trim();

  if (!name || !description || isNaN(price) || isNaN(stock)) {
    alert("⚠️ Please fill in all product fields correctly.");
    return;
  }

  try {
    await addDoc(collection(db, "products"), {
      artisanId: currentArtisanId,
      name,
      description,
      price,
      stock,
      imageUrl: imageUrl || "images/default.jpg", // fallback image
      createdAt: serverTimestamp(),
    });
    alert(" Product uploaded!");
    document.getElementById("productForm").reset();
  } catch (err) {
    console.error("Error uploading product:", err);
  }
});

// Load Products
function loadProducts() {
  const q = query(collection(db, "products"), where("artisanId", "==", currentArtisanId));
  onSnapshot(q, (snapshot) => {
    const tbody = document.getElementById("productTableBody");
    tbody.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${data.name}</td>
        <td>${data.description}</td>
        <td>$${data.price}</td>
        <td>${data.stock}</td>
        <td><img src="${data.imageUrl}" class="product-img"></td>
        <td>${data.createdAt?.toDate().toLocaleDateString() || "N/A"}</td>
        <td>
          <button onclick="editProduct('${docSnap.id}')">✏️ Edit</button>
          <button onclick="deleteProduct('${docSnap.id}')">🗑️ Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  });
}

// Edit Product
window.editProduct = async function (id) {
  const newName = prompt("Enter new product name:");
  if (!newName) return;
  await updateDoc(doc(db, "products", id), { name: newName });
  alert("Product updated!");
};

// Delete Product
window.deleteProduct = async function (id) {
  if (confirm("Are you sure you want to delete this product?")) {
    await deleteDoc(doc(db, "products", id));
    alert("Product deleted!");
  }
};

//  Load Orders
function loadOrders() {
  const q = query(collection(db, "orders"), where("artisanId", "==", currentArtisanId));
  onSnapshot(q, (snapshot) => {
    const tbody = document.getElementById("ordersTableBody");
    tbody.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${docSnap.id}</td>
        <td>${data.productName}</td>
        <td>${data.quantity}</td>
        <td>$${data.total}</td>
        <td><span class="status-badge ${data.status}">${data.status}</span></td>
        <td>${data.createdAt?.toDate().toLocaleDateString() || "N/A"}</td>
      `;
      tbody.appendChild(tr);
    });
  });
}
