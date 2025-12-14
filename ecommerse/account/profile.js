const user = JSON.parse(localStorage.getItem("currentUser"));
const users = JSON.parse(localStorage.getItem("users")) || [];

if (!user) {
  window.location.href = "login.html";
}

welcome.innerText = `Welcome, ${user.name}`;

function renderOrders() {
  if (!user.orders.length) {
    orders.innerHTML = "<p>No orders yet.</p>";
    return;
  }

  let html = "";
  user.orders.forEach((o, i) => {
    html += `<p>Order ${i + 1} – ₹${o.total}</p>`;
  });

  orders.innerHTML = html;
}

renderOrders();

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
