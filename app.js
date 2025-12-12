// DATA PRODUK
const products = [
    { id: 1, name: "Running Shoes", price: 2600000, img: "https://static-id.zacdn.com/p/nike-1568.jpg" },
    { id: 2, name: "Backpack", price: 1500000, img: "https://static-id.nike.com/img/backpack.png" },
    { id: 3, name: "Oversize Tee", price: 319000, img: "https://static-id.zacdn.com/p/tee.jpg" },
];

// CART & LIKE DATA
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let liked = JSON.parse(localStorage.getItem("liked") || "[]");

// SHOW TOAST
function showToast(msg) {
    const t = document.getElementById("toast");
    t.innerText = msg;
    t.style.display = "block";
    setTimeout(() => t.style.display = "none", 1800);
}

// RENDER PRODUK
function renderProducts() {
    const list = document.getElementById("product-list");

    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";

        const isLike = liked.includes(p.id);
        const heartIcon = isLike ? "heart-fill.svg" : "heart.svg";

        card.innerHTML = `
            <div style="position: relative;">
                <img src="${p.img}">
                <img onclick="toggleLike(${p.id})" class="like-icon" src="assets/icons/${heartIcon}">
            </div>
            <h3>${p.name}</h3>
            <p>Rp ${p.price.toLocaleString()}</p>
            <button onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
        `;

        list.appendChild(card);
    });
}

// LIKE PRODUK
function toggleLike(id) {
    if (liked.includes(id)) {
        liked = liked.filter(x => x !== id);
        showToast("Dihapus dari favorit");
    } else {
        liked.push(id);
        showToast("Ditambahkan ke favorit");
    }
    localStorage.setItem("liked", JSON.stringify(liked));
    location.reload();
}

// ADD ITEM TO CART
function addToCart(id) {
    let item = cart.find(x => x.id === id);
    if (item) item.qty++;
    else cart.push({ ...products.find(p => p.id === id), qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
    showToast("Produk ditambahkan!");
}

// UPDATE BADGE JUMLAH
function updateBadge() {
    document.getElementById("cart-count").innerText =
        cart.reduce((a, b) => a + b.qty, 0);
}

function goToCart() {
    window.location.href = "cart.html";
}

// INIT
renderProducts();
updateBadge();
