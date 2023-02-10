/**
 * Takes a YAML array of images and returns image gallery markup
 *
 * @param {Array} images
 * @param {Array} url
 * @returns {Array} gallery markup
 */

const Image = require("@11ty/eleventy-img");

module.exports = (images, url) => {

  async function imageShortcode(src, alt, sizes) {
    let metadata = await Image(src, {
      widths: [465, 930, 1300, 2600],
      formats: ["webp", "jpeg"],
      outputDir: 'dist/assets/images',
      urlPath: '/assets/images',
    });
  
    let imageAttributes = {
      alt,
      sizes,
      loading: "lazy",
      decoding: "async",
    };
  
    // You bet we throw an error on missing alt in `imageAttributes` (alt="" works okay)
    return Image.generateHTML(metadata, imageAttributes);
  }

  let galleryMarkup = "";  
  // for (key of images) {
  for (key in images) {
    if (images.hasOwnProperty(key)) {
      
      // caption for lightbox

      let caption = images[key]["caption"] ? `data-caption="${images[key]["caption"]}"` : "";
      
      // path and alt for img tag
      // works with old and new syntax in yaml file

      let path = images[key]["path"] ? images[key]["path"] : images[key]["img"];
      let alt = images[key]["alt"] ? `alt="${images[key]["alt"]}"` : "";      
      // console.log(`path: ${path}`);
      
      galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${path}"><img class="max-w-none w-full" ${alt} src="${url}${path}"/></a></li>`;
      // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${images[key]["img"]}"><img class="max-w-none w-full" src="${url}${images[key]["img"]}"/></a></li>`;
      
      // galleryMarkup += "FOO"
      currentPath = './src' + url + 'img/' + path;
      // console.log(`currentPath: ${currentPath}`);
      imageShortcode (currentPath, alt, "(min-width: 30em) 50vw, 100vw").then(value=>{
        // console.log("HELLO")
        console.log(`\nvalue: ${value}`)
        galleryMarkup += value
      })
      // imageShortcode (currentPath, alt, "(min-width: 30em) 50vw, 100vw").then(generatedHTML => {
        //   galleryMarkup += generatedHTML
        // })
      }
    }
    console.log(`galleryMarkup inside create-gallery.js: ${galleryMarkup}`)
    
  return galleryMarkup; 
}; 
