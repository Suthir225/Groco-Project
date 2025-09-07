// Search toggle
let searchForm = document.querySelector(".search-form");
document.querySelector("#search-btn").onclick = () => {
  searchForm.classList.toggle("active");
};

// Cart toggle
let shoppingCart = document.querySelector(".shopping-cart");
document.querySelector("#cart-btn").onclick = () => {
  shoppingCart.classList.toggle("active");
};

// Login form toggle
let loginForm = document.querySelector(".login-form");
document.querySelector("#login-btn").onclick = () => {
  loginForm.classList.toggle("active");
};

// Dynamic Cart System
let cartItems = [];
const cartBox = document.querySelector(".shopping-cart");
const totalEl = document.createElement("div");
totalEl.className = "total";
cartBox.appendChild(totalEl);

function updateCartUI() {
  const boxes = cartBox.querySelectorAll(".box");
  boxes.forEach((box) => box.remove());

  let total = 0;

  cartItems.forEach((item, index) => {
    const box = document.createElement("div");
    box.className = "box";

    const deleteBtn = document.createElement("i");
    deleteBtn.className = "fa fa-trash";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.onclick = () => {
      cartItems.splice(index, 1);
      updateCartUI();
    };

    const img = document.createElement("img");
    img.src = item.img;

    const content = document.createElement("div");
    content.className = "content";
    content.innerHTML = `
      <h3>${item.name}</h3>
      <span class="price">Rs.${item.price}/-</span>
      <span class="Quantity">qty : ${item.qty}</span>
    `;

    box.appendChild(deleteBtn);
    box.appendChild(img);
    box.appendChild(content);
    cartBox.insertBefore(box, totalEl);

    total += item.price * item.qty;
  });

  totalEl.textContent = `Total: Rs.${total}`;
}

// Add to Cart buttons
const addToCartBtns = document.querySelectorAll(".features .box .btn");
addToCartBtns.forEach((btn) => {
  btn.onclick = (e) => {
    const box = e.target.closest(".box");
    e.preventDefault();
    const name = box.querySelector("h1").textContent;
    const price = parseInt(
      box.querySelector("p").textContent.replace(/\D/g, "")
    );
    const img = box.querySelector("img").src;

    // Check if already in cart
    const existing = cartItems.find((item) => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cartItems.push({ name, price, img, qty: 1 });
    }

    updateCartUI();
  };
});
