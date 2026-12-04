
const products = [
  { id: 1, name: "Headphones", price: 799, category: "Electronics", image: "🎧" },
  { id: 2, name: "Smart Watch", price: 1299, category: "Electronics", image: "⌚" },
  { id: 3, name: "Sneakers", price: 1499, category: "Fashion", image: "👟" },
  { id: 4, name: "Backpack", price: 699, category: "Fashion", image: "🎒" },
  { id: 5, name: "Notebook", price: 120, category: "Stationery", image: "📓" },
  { id: 6, name: "Desk Lamp", price: 650, category: "Home", image: "💡" },
  { id: 7, name: "Coffee Mug", price: 199, category: "Home", image: "☕" },
  { id: 8, name: "Keyboard", price: 999, category: "Electronics", image: "⌨️" }
];

let cart = JSON.parse(localStorage.getItem("cart") || "{}");

function money(amount) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

// Display all products
function renderProducts() {
  const container = document.getElementById("product-list");

  container.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">${product.image}</div>
      <h3>${product.name}</h3>
      <p>${money(product.price)}</p>
      <small>${product.category}</small>
      <br>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

// Add product to cart
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
}

// Change quantity
function changeQuantity(id, delta) {
  cart[id] = (cart[id] || 0) + delta;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  saveCart();
}

// Remove product
function removeItem(id) {
  delete cart[id];
  saveCart();
}

// Calculate subtotal and delivery
function calculateTotals() {
  const subtotal = Object.keys(cart).reduce((sum, id) => {
    const product = products.find(p => p.id === Number(id));
    return sum + product.price * cart[id];
  }, 0);

  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

  return {
    subtotal,
    delivery,
    total: subtotal + delivery
  };
}

// Save cart in localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Display cart
function renderCart() {
  const container = document.getElementById("cart-items");

  const ids = Object.keys(cart);

  document.getElementById("cart-count").textContent =
    Object.values(cart).reduce((a, b) => a + b, 0);

  if (ids.length === 0) {
    container.innerHTML = '<p class="empty">Your cart is empty. Start shopping!</p>';
  } else {
    container.innerHTML = ids.map(id => {
      const product = products.find(p => p.id === Number(id));
      const quantity = cart[id];

      return `
        <div class="cart-row">
          <div>
            <strong>${product.image} ${product.name}</strong>
            <p>${money(product.price)} each</p>
          </div>

          <div>
            <button onclick="changeQuantity(${id}, -1)">−</button>
            <strong>${quantity}</strong>
            <button onclick="changeQuantity(${id}, 1)">+</button>
          </div>

          <div>
            <strong>${money(product.price * quantity)}</strong>
            <button onclick="removeItem(${id})">Remove</button>
          </div>
        </div>
      `;
    }).join("");
  }

  const totals = calculateTotals();

  document.getElementById("subtotal").textContent =
    money(totals.subtotal);

  document.getElementById("delivery").textContent =
    money(totals.delivery);

  document.getElementById("total").textContent =
    money(totals.total);

  document.getElementById("checkout-btn").disabled =
    ids.length === 0;
}

// Checkout preview
const modal = document.getElementById("checkout-modal");

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (Object.keys(cart).length === 0) return;

  const details = Object.keys(cart).map(id => {
    const product = products.find(p => p.id === Number(id));

    return `<p>${product.name} × ${cart[id]}</p>`;
  }).join("");

  const totals = calculateTotals();

  document.getElementById("checkout-details").innerHTML = details;

  document.getElementById("checkout-total").textContent =
    "Grand Total: " + money(totals.total);

  modal.showModal();
});

// Close checkout
document.getElementById("close-btn").addEventListener("click", () => {
  modal.close();
});

// Confirm demo order
document.getElementById("confirm-btn").addEventListener("click", () => {
  alert("Demo order confirmed! No payment was taken.");

  cart = {};
  saveCart();
  modal.close();
});

// Initial display
renderProducts();
renderCart();
