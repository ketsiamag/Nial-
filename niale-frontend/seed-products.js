import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

async function seedProducts() {
  const products = [
    {
      name: "Kente Throw Blanket",
      description: "Handwoven in Ghana with traditional patterns",
      imageUrl: "https://res.cloudinary.com/dgi1t9855/image/upload/v1755878642/Fabrics_mb2jj2.jpg",
      price: 89.99,
      category: "fabrics",
      rating: 4.7,
      bestseller: true,
      artisan: "Community Weavers (Ghana)",
      createdAt: serverTimestamp()
    },
    {
      name: "Reclaimed Wood Chair",
      description: "Hand-carved by Dialungana Kiangu (Kinshasa, DRC)",
      imageUrl: "https://res.cloudinary.com/dgi1t9855/image/upload/v1755878701/artisan1_oa7sts.jpg",
      price: 249.99,
      category: "furniture",
      rating: 4.8,
      artisan: "Dialungana Kiangu",
      createdAt: serverTimestamp()
    },
    {
      name: "Kikuyu Clay Pot",
      description: "By Wanjiru Mwangi (Nairobi, Kenya)",
      imageUrl: "https://res.cloudinary.com/dgi1t9855/image/upload/v1755879329/artisan3_ripdoo.jpg",
      price: 59.99,
      category: "home decor",
      rating: 4.6,
      artisan: "Wanjiru Mwangi",
      createdAt: serverTimestamp()
    },
    {
      name: "Amazigh Woven Shawl",
      description: "By Fatima Zahra (Marrakech, Morocco)",
      imageUrl: "https://res.cloudinary.com/dgi1t9855/image/upload/v1755878704/artisan2_pbwv02.jpg",
      price: 129.99,
      category: "fabrics",
      rating: 4.9,
      artisan: "Fatima Zahra",
      createdAt: serverTimestamp()
    }
  ];

  for (let p of products) {
    await addDoc(collection(db, "products"), p);
    console.log(`✅ Added: ${p.name}`);
  }
}

seedProducts().then(() => console.log(" Seeding complete"));
