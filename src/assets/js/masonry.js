// ----------------------------------------
// masonry.js
// ----------------------------------------

document.addEventListener("DOMContentLoaded", function () {
  imagesLoaded(document.querySelector("#gallery"), function (instance) {
    console.log("all images are loaded");
    var elem = document.querySelector("#gallery");
    var msnry = new Masonry(elem, {
      itemSelector: ".c-masonry__item",
      columnWidth: ".c-masonry__gutter-sizer",
      percentPosition: true,
    });
  });
});
