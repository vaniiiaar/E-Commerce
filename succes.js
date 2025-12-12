const order = JSON.parse(localStorage.getItem("order"));

document.getElementById("name").textContent = order.name;
document.getElementById("phone").textContent = order.phone;
document.getElementById("address").textContent = order.address;
document.getElementById("total").textContent = order.total;

localStorage.removeItem("order");
