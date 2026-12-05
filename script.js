const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        hero.classList.add("hide");

    }else{

        hero.classList.remove("hide");

    }

});
