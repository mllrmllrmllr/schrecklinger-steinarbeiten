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
    // overlayBackgroundColor: "#4c4c4b",

    // add disabled attributes on buttons for first/last image

    onChange: (currentIndex, imagesCount) => {
      let isLast = currentIndex == imagesCount - 1 ? true : false;
      let isFirst = currentIndex == 0 ? true : false;
      let nextEle = document.getElementById("next-button");
      let prevEle = document.getElementById("previous-button");
      nextEle.removeAttribute("disabled");
      prevEle.removeAttribute("disabled");
      if (isLast) {
        nextEle.setAttribute("disabled", "");
      }
      if (isFirst) {
        prevEle.setAttribute("disabled", "");
      }
    },
  });
});
