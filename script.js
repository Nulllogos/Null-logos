// =========================
// Null logos v9
// =========================

const overlay = document.querySelector(".overlay");

// Menu
const menu = document.querySelector(".side-menu");
const menuBtn = document.querySelector(".menu-btn");
const closeMenu = document.querySelector(".close-menu");

// Cart
const cart = document.querySelector(".cart");
const cartBtn = document.querySelector(".cart-btn");
const closeCart = document.querySelector("#close-cart");
const cartItemsContainer = document.querySelector("#cart-items");
const subtotalPrice = document.querySelector("#subtotal-price");

// Buy
const buyBtn = document.querySelector("#buy-btn");
const cartCount = document.querySelector("#cart-count");

let count = 0;
const itemPrice = 7000;

// --------------------
// Menu & Cart 開閉
// --------------------
function closeAll() {
  menu.classList.remove("open");
  cart.classList.remove("open");
  overlay.classList.remove("show");
}

menuBtn.onclick = () => {
  menu.classList.add("open");
  overlay.classList.add("show");
};

cartBtn.onclick = () => {
  cart.classList.add("open");
  overlay.classList.add("show");
};

closeMenu.onclick = closeAll;
closeCart.onclick = closeAll;
overlay.onclick = closeAll;

// --------------------
// カート追加・表示更新
// --------------------
function updateCart() {
  cartCount.textContent = count;
  const total = count * itemPrice;
  subtotalPrice.textContent = `¥${total.toLocaleString()}`;

  if (count === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">カートは空です</p>`;
  } else {
    cartItemsContainer.innerHTML = `
      <div class="cart-item">
        <img src="shirt.PNG" alt="Seahorse">
        <div>
          <h3>Seahorse</h3>
          <p>size : M × ${count}</p>
          <p>¥${total.toLocaleString()}</p>
        </div>
      </div>
    `;
  }
}

buyBtn.onclick = () => {
  count++;
  updateCart();
  cart.classList.add("open");
  overlay.classList.add("show");
};

// --------------------
// 画像スライダー（ドット＆横スワイプ）
// --------------------
const slider = document.querySelector("#slider");
const images = document.querySelectorAll(".slider img");
const dots = document.querySelectorAll(".dots span");
let current = 0;

function showImage(index) {
  images.forEach(img => img.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));
  images[index].classList.add("active");
  dots[index].classList.add("active");
}

dots.forEach((dot, index) => {
  dot.onclick = () => {
    current = index;
    showImage(current);
  };
});

// スマホでの横スワイプ操作
let startX = 0;
slider.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = startX - endX;

  if (diff > 40) {
    // 左にスワイプ（次の画像）
    current = (current + 1) % images.length;
    showImage(current);
  } else if (diff < -40) {
    // 右にスワイプ（前の画像）
    current = (current - 1 + images.length) % images.length;
    showImage(current);
  }
});
