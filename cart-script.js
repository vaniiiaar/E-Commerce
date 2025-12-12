let cart = JSON.parse(localStorage.getItem("cart") || "[]");

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");

// -------------------- RENDER CART --------------------
function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, i) => {
        total += item.price * item.qty;

        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}">
            <div class="info">
                <h3>${item.name}</h3>
                <p>Rp ${item.price.toLocaleString()}</p>

                <div class="qty">
                    <button onclick="changeQty(${i}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${i}, +1)">+</button>
                </div>
            </div>

            <button class="remove" onclick="removeItem(${i})">❌</button>
        </div>
        `;
    });

    totalPrice.textContent = total.toLocaleString();
}

renderCart();

// -------------------- QTY --------------------
function changeQty(i, val) {
    cart[i].qty += val;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    save();
    renderCart();
}

// -------------------- REMOVE --------------------
function removeItem(i) {
    cart.splice(i, 1);
    save();
    renderCart();
}

// -------------------- CLEAR CART --------------------
document.getElementById("clear-cart").onclick = () => {
    if (confirm("Kosongkan keranjang?")) {
        cart = [];
        save();
        renderCart();
    }
};

// -------------------- CHECKOUT --------------------
document.getElementById("checkout-btn").onclick = () => {
    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !address || !phone) {
        alert("Harap isi semua data checkout!");
        return;
    }

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    // simpan order
    localStorage.setItem("order_data", JSON.stringify({
        name,
        address,
        phone,
        items: cart,
        total: totalPrice.textContent
    }));

    // kosongkan keranjang
    cart = [];
    save();

    window.location.href = "order-success.html";
};

function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
