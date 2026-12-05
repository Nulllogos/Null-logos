const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const scroll = window.scrollY;

    hero.style.transform = `translateY(-${scroll}px)`;

    hero.style.opacity = 1 - scroll / 300;

});
