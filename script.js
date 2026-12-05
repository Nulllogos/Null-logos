const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if(window.scrollY > 30){

        hero.classList.add("hide");

    }else{

        hero.classList.remove("hide");

    }

});
