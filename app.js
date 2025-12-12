import { app } from "./firebase.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore(app);

const productList = document.getElementById("product-list");

async function loadProducts() {
  const productCol = collection(db, "products");
  const snapshot = await getDocs(productCol);

  productList.innerHTML = ""; // reset

  snapshot.forEach(doc => {
    const p = doc.data();

    productList.innerHTML += `
        <div class="product">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>Rp ${p.price.toLocaleString()}</p>
            <button>Tambah ke Keranjang</button>
        </div>
    `;
  });
}

loadProducts();
