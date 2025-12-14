const products = [
  { name: "Classic Tee", img: "classictee.jfif"},
  { name: "Oversized Hoodie", img: "oversizedhoodie.jfif" },
  { name: "Summer Dress", img: "summerdress.jfif" },
  { name: "Denim Jacket", img: "denimjacket.jfif" },
  { name: "Athleisure Top", img: "athleisure.jfif" },
  { name: "Yoga Pants", img: "yogapants.jfif" },
  { name: "Casual Shirt", img: "shirtcas.jfif" },
  { name: "Crop Top", img: "croptop.jfif" },
  { name: "Sweatshirt", img: "sweatshirt.jfif" },
  { name: "Formal Blouse", img: "formalblouse.jfif" },
  { name: "Printed Kurti", img: "kurti.jfif" },
  { name: "Linen Shirt", img: "leninshirt.jfif" },
  { name: "Winter Coat", img: "wintercoat.jfif" },
  { name: "Tank Top", img: "tanktop.jfif" },
  { name: "Evening Top", img: "evening top.jfif" }
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
 


let cart = {};

function renderProducts(filter = "") {
  productList.innerHTML = "";

  products
    .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(product => {
      cart[product.name] = cart[product.name] || 0;

      const div = document.createElement("div");
      div.className = "product";

      div.innerHTML = `
        <div class="product-img">
          <img src="images/${product.img}" alt="${product.name}">
        </div>
        <h3>${product.name}</h3>
        <p>₹${Math.floor(Math.random() * 2000 + 999)}</p>

        <div class="controls">
          <button onclick="changeQty('${product.name}', -1)">−</button>
          <span id="qty-${product.name}">${cart[product.name]}</span>
          <button onclick="changeQty('${product.name}', 1)">+</button>
        </div>

        <button class="add-btn" onclick="addToCart('${product.name}')">
          Add to Cart
        </button>
      `;

      productList.appendChild(div);
    });
}

function changeQty(name, amount) {
  cart[name] = Math.max(0, cart[name] + amount);
  document.getElementById(`qty-${name}`).innerText = cart[name];
}

function addToCart(name) {
  if (cart[name] === 0) {
    alert("Select quantity first");
    return;
  }
  updateCartCount();

}

function updateCartCount() {
  cartCount.innerText = Object.values(cart).reduce((a, b) => a + b, 0);
}

searchInput.addEventListener("input", e => {
  renderProducts(e.target.value);
});

renderProducts();
function goToCheckout() {
  if (!Object.values(cart).some(qty => qty > 0)) {
    alert("Your cart is empty");
    return;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "checkout/checkout.html";
}

