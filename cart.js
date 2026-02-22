/* ==========================================
   KDB ACCESSORIES - CART PAGE SCRIPT
   Displays cart items, handles quantity,
   removes items, calculates total,
   and controls order button visibility.
========================================== */


/* ============================
   1. GET HTML ELEMENTS
============================ */

// Container where cart items appear
const cartContainer = document.getElementById("cart-container");

// Total price display
const cartTotal = document.getElementById("cart-total");

// Empty cart message
const emptyMessage = document.getElementById("empty-message");

// Order button
const orderBtn = document.getElementById("order-btn");


/* ============================
   2. LOAD CART FROM STORAGE
============================ */

// Load cart or start empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];


/* ============================
   3. SAVE CART FUNCTION
   Saves cart and refreshes UI
============================ */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


/* ============================
   4. REMOVE ITEM
============================ */
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
}


/* ============================
   5. INCREASE QUANTITY
============================ */
function increaseQty(index) {
  cart[index].quantity++;
  saveCart();
}


/* ============================
   6. DECREASE QUANTITY
============================ */
function decreaseQty(index) {

  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    removeItem(index);
  }

  saveCart();
}


/* ============================
   7. RENDER CART FUNCTION
   Controls everything visual
============================ */
function renderCart() {

  // Safety check: make sure required elements exist
  if (!cartContainer || !cartTotal || !emptyMessage) {
    console.error("Cart page elements missing in HTML.");
    return;
  }

  // Clear previous display
  cartContainer.innerHTML = "";

  // If cart is empty
  if (cart.length === 0) {
    emptyMessage.style.display = "block";
    cartTotal.textContent = "";

    // Hide order button if empty
    if (orderBtn) {
      orderBtn.style.display = "none";
    }

    return;
  }

  // Hide empty message if cart has items
  emptyMessage.style.display = "none";

  let total = 0;

  // Loop through cart items
  cart.forEach((item, index) => {

    // Add to total BEFORE displaying
    total += item.price * item.quantity;

    cartContainer.innerHTML += `
      <div class="cart-item">

        <div class="cart-details">
          <h3>${item.name}</h3>
          <p>$${item.price}</p>
        </div>

        <div class="quantity-controls">
          <button onclick="decreaseQty(${index})">−</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQty(${index})">+</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${index})">
          ❌ Remove
        </button>

      </div>
    `;
  });

  // Now display the correct total AFTER calculation
  cartTotal.textContent = `Total: $${total.toFixed(2)}`;

  // Show order button since cart has items
  if (orderBtn) {
    orderBtn.style.display = "inline-block";
  }
}


/* ============================
   8. ORDER BUTTON LOGIC
============================ */
if (orderBtn) {
  orderBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    // Show professional toast notification
    if (typeof showToast === "function") {
      showToast("🎉 Order placed successfully!", "success");
    }

    // Clear cart
    cart = [];
    localStorage.removeItem("cart");

    renderCart();
  });
}


/* ============================
   9. INITIALIZE PAGE
============================ */
renderCart();