/**
 * Takes a YAML array of images and returns image gallery markup
 *
 * @param {Array} images
 * @param {Array} url
 * @returns {Array} gallery markup
 */
module.exports = (images, url) => {
  let galleryMarkup = "";  
  for (key in images) {
    if (images.hasOwnProperty(key)) {
      
      // caption for lightbox

      let caption = images[key]["caption"] ? `data-caption="${images[key]["caption"]}"` : "";
      
      // path and alt for img tag
      // works with old and new syntax in yaml file

      let path = images[key]["path"] ? images[key]["path"] : images[key]["img"];
      let alt = images[key]["alt"] ? `alt="${images[key]["alt"]}"` : "";      
      
      galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${path}"><img class="max-w-none w-full" ${alt} src="${url}${path}"/></a></li>`;
      // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${images[key]["img"]}"><img class="max-w-none w-full" src="${url}${images[key]["img"]}"/></a></li>`;
    }
  }

  return galleryMarkup;
};
