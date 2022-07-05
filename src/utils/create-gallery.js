/**
 * Takes a YAML array of images and returns image gallery markup
 *
 * @param {Array} images
 * @param {Array} url
 * @returns {Array} gallery markup
 */
module.exports = (images, url) => {
  let galleryMarkup = "<ul data-lightbox='true' class='masonry sm:masonry-2 md:masonry-3'>";
  for (key in images) {
    if (images.hasOwnProperty(key)) {
      let caption = images[key]["caption"] ? `data-caption="${images[key]["caption"]}"` : "";
      galleryMarkup += `<li><a ${caption} href="${url}${images[key]["img"]}"><img class="max-w-none w-full" src="${url}${images[key]["img"]}"/></a></li>`;
    }
  }
  galleryMarkup += "</ul>";

  return galleryMarkup;
};
