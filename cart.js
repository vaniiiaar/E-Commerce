let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function renderCart() {
    const list = document.getElementById("cart-items");
    list.innerHTML = "";

    let total = 0;

    cart.forEach((item, i) => {
        total += item.price * item.qty;

        list.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <div>
                    <h3>${item.name}</h3>
                    <p>Rp ${item.price.toLocaleString()}</p>

                    <div class="qty-box">
                        <button class="qty-btn" onclick="changeQty(${i}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById("total-price").innerText = total.toLocaleString();
}

function changeQty(i, d) {
    cart[i].qty += d;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    save();
    renderCart();
}

function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// CHECKOUT
document.getElementById("checkout-form").addEventListener("submit", function(e) {
    e.preventDefault();

    localStorage.setItem("order", JSON.stringify({
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        total: document.getElementById("total-price").innerText
    }));

    // kosongkan cart
    localStorage.removeItem("cart");

    window.location.href = "success.html";
});

renderCart();
