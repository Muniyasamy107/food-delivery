// ================= SWIPER =================
var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

// ================= ELEMENTS =================
const cartTab = document.querySelector(".cart-tab");
const cartIcon = document.querySelector(".cart-icon");
const closeBtn = document.querySelector(".close-btn");
const addBtns = document.querySelectorAll(".add-to-cart");
const cartList = document.querySelector(".cart-list");
const cartCount = document.querySelector(".cart-value");
const totalDisplay = document.querySelectorAll(".cart-total");

// ================= CART DATA =================
let cart = {};

// ================= OPEN CART =================
cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.add("cart-tab-active");
});

// ================= CLOSE CART =================
closeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.remove("cart-tab-active");
});
// ================= ADD TO CART =================
addBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    alert("hi"); 

    const card = btn.closest(".order-card");
    const name = card.querySelector("h4").innerText;
    const price = parseInt(
      card.querySelector(".price").innerText.replace(/[^\d]/g, "")
    );
    const image = card.querySelector("img").src;

    if (cart[name]) {
      cart[name].qty += 1;
    } else {
      cart[name] = {
        name,
        price,
        image,
        qty: 1,
      };
    }

    renderCart();
  });
});

// ================= RENDER CART =================
function renderCart() {
  cartList.innerHTML = "";

  Object.values(cart).forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("item");

    div.innerHTML = `
      <div class="item-image">
        <img src="${item.image}" />
      </div>

      <div>
        <h4>${item.name}</h4>
        <h4 class="item-total">₹ ${item.price * item.qty}</h4>
      </div>

      <div class="flex">
        <button class="minus" data-name="${item.name}">-</button>
        <h4 class="quantity-value">${item.qty}</h4>
        <button class="plus" data-name="${item.name}">+</button>
      </div>

      <button class="remove" data-name="${item.name}">x</button>
    `;

    cartList.appendChild(div);
  });

  updateCart();
}

// ================= CART EVENTS (PLUS / MINUS / REMOVE) =================
cartList.addEventListener("click", (e) => {
  const name = e.target.dataset.name;
  if (!name) return;

  if (e.target.classList.contains("plus")) {
    cart[name].qty += 1;
  }

  if (e.target.classList.contains("minus")) {
    cart[name].qty -= 1;
    if (cart[name].qty <= 0) delete cart[name];
  }

  if (e.target.classList.contains("remove")) {
    delete cart[name];
  }

  renderCart();
});

// ================= UPDATE CART =================
function updateCart() {
  let total = 0;
  let count = 0;

  Object.values(cart).forEach((item) => {
    total += item.price * item.qty;
    count += item.qty;
  });

  cartCount.innerText = count;

  totalDisplay.forEach((el) => {
    el.innerText = "₹ " + total;
  });

  if (Object.keys(cart).length === 0) {
    cartList.innerHTML = `<p style="text-align:center">Cart is empty</p>`;
  }
}

// ================= INIT =================
updateCart();