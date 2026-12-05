const hero = document.querySelector(".hero");

const cart = document.querySelector(".cart");

const cartIcon = document.querySelector(".cart-icon");

const closeCart = document.querySelector("#close-cart");

const buyBtn = document.querySelector("#buy-btn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>30){

        hero.classList.add("hide");

    }else{

        hero.classList.remove("hide");

    }

});

cartIcon.onclick=()=>{

    cart.classList.add("open");

}

closeCart.onclick=()=>{

    cart.classList.remove("open");

}

buyBtn.onclick=()=>{

    cart.classList.add("open");

}

const cartCount = document.querySelector("#cart-count");

let count = 0;

buyBtn.onclick = () => {

    count++;

    cartCount.textContent = count;

    cart.classList.add("open");

}
