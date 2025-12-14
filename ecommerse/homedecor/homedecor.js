const products = [
  { name: "Decorative Vase", img: "vase.jfif" },
  { name: "Wall Art Frame", img: "wallart.jfif" },
  { name: "Table Lamp", img: "tablelamp.jfif" },
  { name: "Indoor Planter", img: "planter.jfif" },
  { name: "Cushion Cover", img: "cushioncover.jfif" },
  { name: "Throw Blanket", img: "blanket.jfif" },
  { name: "Decorative Mirror", img: "decormirror.jfif" },
  { name: "Ceramic Showpiece", img: "showpiece.jfif" },
  { name: "Wall Clock", img: "wallclock.jfif" },
  { name: "Scented Candle Set", img: "candelset.jfif" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || {};
const productList = document.getElementById("productList");

function renderProducts() {
  productList.innerHTML = "";

  products.forEach(p => {
    cart[p.name] = cart[p.name] || 0;

    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <div class="product-img">
        <img src="../images/${p.img}" alt="${p.name}">
      </div>

      <h3>${p.name}</h3>
      <p>₹999</p>

      <div class="controls">
        <button onclick="changeQty('${p.name}', -1)">−</button>
        <span id="qty-${p.name}">${cart[p.name]}</span>
        <button onclick="changeQty('${p.name}', 1)">+</button>
      </div>

      <button onclick="addToCart()">Add to Cart</button>
    `;

    productList.appendChild(div);
  });
}

function changeQty(name, val) {
  cart[name] = Math.max(0, cart[name] + val);
  document.getElementById(`qty-${name}`).innerText = cart[name];
}

function addToCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function goToCheckout() {
  if (!Object.values(cart).some(q => q > 0)) {
    alert("Your cart is empty");
    return;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "../checkout/checkout.html";
}

renderProducts();
