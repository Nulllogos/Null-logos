// =========================
// Null logos v8
// =========================

// Hero
const hero = document.querySelector(".hero");

// Header
const header = document.querySelector("header");

// Overlay
const overlay = document.querySelector(".overlay");

// Menu
const menu = document.querySelector(".side-menu");
const menuBtn = document.querySelector(".menu-btn");
const closeMenu = document.querySelector(".close-menu");

// Cart
const cart = document.querySelector(".cart");
const cartBtn = document.querySelector(".cart-btn");
const closeCart = document.querySelector("#close-cart");

// Buy
const buyBtn = document.querySelector("#buy-btn");
const cartCount = document.querySelector("#cart-count");

let count = 0;

// --------------------
// Scroll
// --------------------

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        hero.classList.add("hide");

        header.classList.add("show");

    }else{

        hero.classList.remove("hide");

        header.classList.remove("show");

    }

});

// --------------------
// Menu
// --------------------

menuBtn.onclick = () => {

    menu.classList.add("open");

    overlay.classList.add("show");

}

closeMenu.onclick = () => {

    menu.classList.remove("open");

    overlay.classList.remove("show");

}

// --------------------
// Cart
// --------------------

cartBtn.onclick = () => {

    cart.classList.add("open");

    overlay.classList.add("show");

}

closeCart.onclick = () => {

    cart.classList.remove("open");

    overlay.classList.remove("show");

}

// --------------------
// Overlay
// --------------------

overlay.onclick = () => {

    cart.classList.remove("open");

    menu.classList.remove("open");

    overlay.classList.remove("show");

}

// --------------------
// Buy
// --------------------

buyBtn.onclick = () => {

    count++;

    cartCount.textContent = count;

    cart.classList.add("open");

    overlay.classList.add("show");

}

// --------------------
// Image Slider
// --------------------

const images = document.querySelectorAll(".slider img");

const dots = document.querySelectorAll(".dots span");

let current = 0;

function showImage(index){

    images.forEach(img => img.classList.remove("active"));

    dots.forEach(dot => dot.classList.remove("active"));

    images[index].classList.add("active");

    dots[index].classList.add("active");

}

dots.forEach((dot,index)=>{

    dot.onclick = ()=>{

        current = index;

        showImage(current);

    }

});
