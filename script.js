// ===== DATA PRODUK =====
const products = [
    { id: 1, name: "Running Shoes", price: 2600000, img: "https://dynamic.zacdn.com/u4yirjwMYBjhlYGXc56IHZYE0L8=/filters:quality(70):format(webp)/https://static-id.zacdn.com/p/nike-1568-4412672-1.jpg" },
    { id: 2, name: "Backpack", price: 1500000, img: "https://static.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/p1/11/2024/11/29/Nike-backpack-1028693679.png" },
    { id: 3, name: "Oversize Tee", price: 319000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6vKlYDi343aHYu9YyXlW9qIChmaA90UfpHw&s"},
    { id: 4, name: "Kaus Kaki", price: 190000, img: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-174478717/nike_nike_unisex_sportswear_everyday_essential_crew_socks_3_pairs_kaos_kaki_olahraga_-dx5025-100-_full03_faex6cji.jpg" },
    { id: 5, name: "Nike Dunk Low", price: 1549000, img: "https://atmos.co.id/cdn/shop/files/atmosnew-2025-06-27T004250.982_1360x.png?v=1750960053" },
    { id: 6, name: "Training Pants", price: 1079000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhIgWz_7DZafe9abe54VivVK3VCXnm4ZRhAA&s" },
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// ===== RENDER PRODUK =====
function loadProducts() {
    const list = document.getElementById("product-list");
    if (!list) return;

    list.innerHTML = "";

    products.forEach(p => {
        list.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <div class="product-info">
                    <h3 class="product-title">${p.name}</h3>
                    <p class="product-price">Rp ${p.price.toLocaleString()}</p>
                    <button class="add-btn" onclick="addToCart(${p.id})">
                        Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
    });
}

loadProducts();

// ===== ADD KE KERANJANG =====
function addToCart(id) {
    const p = products.find(x => x.id === id);
    const exist = cart.find(x => x.id === id);

    if (exist) exist.qty++;
    else cart.push({ ...p, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
    alert(`${p.name} ditambahkan ke keranjang!`);
}

// ===== TAMPILKAN KERANJANG DI CART.HTML =====
function loadCart() {
    const container = document.getElementById("cart-items");
    const totalText = document.getElementById("cart-total");

    if (!container) return; // Jika bukan di cart.html

    cart = JSON.parse(localStorage.getItem("cart") || "[]");

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = `<p>Keranjang kosong.</p>`;
        totalText.innerText = "Rp 0";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" class="cart-image">
                <div class="cart-info">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString()}</p>

                    <div class="qty-box">
                        <button onclick="changeQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    totalText.innerText = "Rp " + total.toLocaleString();
}

loadCart();

// ===== UBAH QUANTITY =====
function changeQty(id, amount) {
    const item = cart.find(x => x.id === id);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(x => x.id !== id);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateBadge();
}

// ===== CLEAR CART =====
function clearCart() {
    localStorage.removeItem("cart");
    cart = [];
    loadCart();
    updateBadge();
    alert("Keranjang berhasil dikosongkan!");
}

// ===== BADGE TOTAL =====
function updateBadge() {
    const badge = document.getElementById("cart-count");
    if (!badge) return;

    badge.innerText = cart.reduce((a, b) => a + b.qty, 0);
}

updateBadge();
