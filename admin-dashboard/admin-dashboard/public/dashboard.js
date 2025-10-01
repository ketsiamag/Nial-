const mockData = {
  artisans: [
    { id: "artisan1", name: "Dialungana Kiangu", email: "dialungana@example.com", phone: "+243700111222", location: "Kinshasa, DRC", craft: "Master Carpenter" },
    { id: "artisan2", name: "Wanjiru Mwangi", email: "wanjiru@example.com", phone: "+254712345678", location: "Nairobi, Kenya", craft: "Ceramicist" },
    { id: "artisan3", name: "Fatima El Mansouri", email: "fatima@example.com", phone: "+212600998877", location: "Marrakech, Morocco", craft: "Textile Artist" }
  ],
  products: [
    { id: "prod1", name: "Hand-Carved Wooden Chair", artisan: "Dialungana Kiangu", description: "Elegant reclaimed wood chair with Congolese patterns.", price: 15000, location: "Kinshasa, DRC", bestseller: true },
    { id: "prod2", name: "Clay Water Pot", artisan: "Wanjiru Mwangi", description: "Traditional Kikuyu pottery blending utility & heritage.", price: 3500, location: "Nairobi, Kenya", bestseller: true },
    { id: "prod3", name: "Handwoven Moroccan Rug", artisan: "Fatima El Mansouri", description: "Colorful wool rug inspired by Berber traditions.", price: 28000, location: "Marrakech, Morocco", bestseller: true }
  ],
  orders: [ { id: "order1", userId: "Ketsia Mageni", productId: "prod1", quantity: 2, price: 15000, total: 30000, status: "pending", createdAt: new Date() }
  ],
  payments: [{ id: "pay1", transactionId: "MPESA123", orderId: "order1", userId: "Ketsia Mageni", amount: 30000, method: "M-Pesa", status: "paid", paidAt: new Date() }
  ]
};


const firebaseConfig = {
 apiKey: "AIzaSyAtFMRhtBGg9ZXjguD9rftIgptkCtMbd3I",
  authDomain: "niale-b67f3.firebaseapp.com",
  databaseURL: "https://niale-b67f3-default-rtdb.firebaseio.com",
  projectId: "niale-b67f3",
  storageBucket: "niale-b67f3.appspot.com",
  appId: "1:348888673026:web:2e17aa153ed2684751b01b",
  
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// --- DOM Elements ---
const artisanCountEl = document.getElementById('artisanCount');
const productCountEl = document.getElementById('productCount');
const orderCountEl = document.getElementById('orderCount');
const paymentCountEl = document.getElementById('paymentCount');
const artisanTableBody = document.getElementById("artisanTableBody");
const productTableBody = document.getElementById("productTableBody");
const orderTableBody = document.getElementById("orderTableBody");
const paymentTableBody = document.getElementById("paymentTableBody");
const searchArtisan = document.getElementById("searchArtisan");
const searchProduct = document.getElementById("searchProduct");

// --- Render Dashboard ---
function renderDashboard(data) {
  const { artisans, products, orders, payments } = data;

  // Update counts
  artisanCountEl.textContent = artisans.length;
  productCountEl.textContent = products.length;
  orderCountEl.textContent = orders.length;
  paymentCountEl.textContent = payments.length;

  // Render artisans
  artisanTableBody.innerHTML = '';
  artisans.forEach(a => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${a.name}</td>
      <td>${a.email}</td>
      <td>${a.phone}</td>
      <td>${a.location}</td>
      <td>${a.craft}</td>
      <td><button onclick="alert('Viewing ${a.name}')">View</button></td>
    `;
    artisanTableBody.appendChild(tr);
  });

  // Render products
  productTableBody.innerHTML = '';
  products.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${p.artisan}</td>
      <td>${p.description}</td>
      <td>KSh ${p.price.toLocaleString()}</td>
      <td>${p.location}</td>
      <td>${p.bestseller ? '✔️' : '-'}</td>
    `;
    productTableBody.appendChild(tr);
  });

  // Render orders
  orderTableBody.innerHTML = '';
  orders.forEach(o => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${o.id}</td>
      <td>${o.userId || '-'}</td>
      <td>${o.productId || '-'}</td>
      <td>${o.quantity || '-'}</td>
      <td>KSh ${o.price || '-'}</td>
      <td>KSh ${o.total || '-'}</td>
      <td>${o.status || '-'}</td>
      <td>${o.createdAt ? new Date(o.createdAt.seconds*1000).toLocaleDateString() : '-'}</td>
    `;
    orderTableBody.appendChild(tr);
  });

  // Render payments
  paymentTableBody.innerHTML = '';
  payments.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.transactionId || '-'}</td>
      <td>${p.orderId || '-'}</td>
      <td>${p.userId || '-'}</td>
      <td>KSh ${p.amount || '-'}</td>
      <td>${p.method || '-'}</td>
      <td>${p.status || '-'}</td>
      <td>${p.paidAt ? new Date(p.paidAt.seconds*1000).toLocaleDateString() : '-'}</td>
    `;
    paymentTableBody.appendChild(tr);
  });
}

// --- Fetch Firebase Data ---
async function fetchData() {
  try {
    const [artSnap, prodSnap, orderSnap, paySnap] = await Promise.all([
      db.collection("users").where("role","==","artisan").get(),
      db.collection("products").get(),
      db.collection("orders").get(),
      db.collection("payments").get()
    ]);

    const data = {
      artisans: artSnap.docs.map(d => ({ id:d.id, ...d.data() })),
      products: prodSnap.docs.map(d => ({ id:d.id, ...d.data() })),
      orders: orderSnap.docs.map(d => ({ id:d.id, ...d.data() })),
      payments: paySnap.docs.map(d => ({ id:d.id, ...d.data() }))
    };

    renderDashboard(data);
  } catch(err) {
    console.error("Firebase fetch failed, using mock data:", err);
    renderDashboard(mockData); // fallback
  }
}

// --- Search functionality ---
searchArtisan?.addEventListener("input", function () {
  const value = this.value.toLowerCase();
  artisanTableBody.querySelectorAll("tr").forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(value) ? "" : "none";
  });
});

searchProduct?.addEventListener("input", function () {
  const value = this.value.toLowerCase();
  productTableBody.querySelectorAll("tr").forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(value) ? "" : "none";
  });
});

// --- Logout ---
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  // Optionally clear session/auth here
  window.location.href = "/niale-frontend/login.html";
});

// --- Initialize ---
fetchData();
