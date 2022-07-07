// ----------------------------------------
// slider.js
// ----------------------------------------

document.addEventListener("DOMContentLoaded", function () {
  // init swiperjs hero-slider
  const swiper = new Swiper(".c-slider.c-slider--hero.swiper", {
    autoplay: {
      delay: 7000,
    },
    loop: true,
    effect: "fade",
    pagination: {
      el: ".swiper-pagination",
    },
  });
});
