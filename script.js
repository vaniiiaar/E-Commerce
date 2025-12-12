const products = [
    { id: 1, name: "Running Shoes", price: 2600000, img: "https://dynamic.zacdn.com/u4yirjwMYBjhlYGXc56IHZYE0L8=/filters:quality(70):format(webp)/https://static-id.zacdn.com/p/nike-1568-4412672-1.jpg" },
    { id: 2, name: "Backpack", price: 1500000, img: "https://static.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/p1/11/2024/11/29/Nike-backpack-1028693679.png" },
    { id: 3, name: "Oversize Tee", price: 319000, img: "https://dynamic.zacdn.com/06qta_qS4uLYZGEALCwsMTt4wtw=/filters:quality(70):format(webp)/https://static-id.zacdn.com/p/nike-3483-4446794-1.jpg" },
    { id: 4, name: "Kaus Kaki", price: 190000, img: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-174478717/nike_nike_unisex_sportswear_everyday_essential_crew_socks_3_pairs_kaos_kaki_olahraga_-dx5025-100-_full03_faex6cji.jpg" },
    { id: 5, name: "Nike Dunk Low", price: 1549000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdUaTC5wOSzgBP63wsnJ_U-TD0yPUfolYbrw&s" },
    { id: 6, name: "Training Pants", price: 1079000, img: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/5e48e432-9db2-4f28-a556-1e655435b445/AS+M+NK+DF+PNT+TAPER+FA+SWSH.png" },
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

let cart = [];

function loadProducts() {
    products.forEach((p) => {
        productList.innerHTML += `
        <div class="product">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>Rp ${p.price.toLocaleString()}</p>
            <button onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
        </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);

    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
        <li>
            ${item.name} - Rp ${item.price.toLocaleString()}
            <button onclick="removeFromCart(${index})">❌</button>
        </li>`;
    });

    cartCount.textContent = cart.length;
    totalPrice.textContent = total.toLocaleString();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("hidden");
}

loadProducts();

document.getElementById("checkout-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;

    let total = 0;
    cart.forEach(item => total += item.price);

    // simpan data ke localStorage untuk halaman berikutnya
    localStorage.setItem("order_name", name);
    localStorage.setItem("order_address", address);
    localStorage.setItem("order_phone", phone);
    localStorage.setItem("order_total", total.toLocaleString());

    // kosongkan keranjang
    clearCart();

    // pindah halaman
    window.location.href = "order-succes.html";
});

