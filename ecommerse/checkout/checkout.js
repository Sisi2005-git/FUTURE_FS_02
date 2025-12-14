const cart = JSON.parse(localStorage.getItem("cart")) || {};
const summary = document.getElementById("orderSummary");
const form = document.getElementById("checkoutForm");

// ---------- ORDER SUMMARY ----------
function renderSummary() {
  let html = "";
  let total = 0;

  for (let item in cart) {
    if (cart[item] > 0) {
      html += `<p>${item} × ${cart[item]}</p>`;
      total += cart[item] * 999; // mock price
    }
  }

  if (!html) {
    summary.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  html += `<strong>Total: ₹${total}</strong>`;
  summary.innerHTML = html;
}

renderSummary();

// ---------- FORM VALIDATION ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;
  document.querySelectorAll(".error").forEach(e => e.innerText = "");

  valid &= validate("name", "Enter valid name", /^[a-zA-Z ]+$/);
  valid &= validate("email", "Enter valid email", /.+@.+\..+/);
  valid &= validate("phone", "Enter 10-digit phone", /^\d{10}$/);
  valid &= validate("address", "Address required", /.+/);

  if (!Object.values(cart).some(q => q > 0)) {
    alert("Cart is empty");
    return;
  }

  if (valid) {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    form.reset();
    summary.innerHTML = "<p>Thank you for your order!</p>";
  }
});

function validate(id, msg, regex) {
  const el = document.getElementById(id);
  if (!regex.test(el.value.trim())) {
    document.getElementById(id + "Error").innerText = msg;
    return false;
  }
  return true;
}
const users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
  const total = Object.values(cart).reduce((a,b)=>a+b,0) * 999;

  const userIndex = users.findIndex(u => u.email === currentUser.email);

  users[userIndex].orders.push({
    items: cart,
    total,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(users[userIndex]));
}

