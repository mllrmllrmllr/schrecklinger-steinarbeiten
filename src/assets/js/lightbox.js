// ----------------------------------------
// lightbox.js
// ----------------------------------------

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOMContentLoaded");
  // create lightbox for <a> children of container with data-lightbox="true" attribute

  // use [data-lightbox^="true-"] as selector:
  // every lightbox trigger must be unique (i.e. data-lightbox="true-3453453453"])
  // if not, baguettebox will include all links in one single lightbox

  baguetteBox.run('[data-lightbox^="true"]', {
    captions: true,
    noScrollbars: false,
    animation: "fadeIn",
    overlayBackgroundColor: "rgba(64, 64, 64, 1)",
  });
});
