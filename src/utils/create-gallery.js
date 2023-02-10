/**
 * Takes a YAML array of images and returns image gallery markup
 * Based on https://www.aleksandrhovhannisyan.com/blog/eleventy-image-plugin/
 *
 * @param {Array} images
 * @param {Array} url
 * @returns {Array} gallery markup
 */

const Image = require("@11ty/eleventy-img");

module.exports = (galleryImages, url) => {
// module.exports = (images, url) => {

  /** 
   * Helper: Maps a config of attribute-value pairs to an HTML string
   * representing those same attribute-value pairs.
   *    
   * // usage:
   * const attributes = stringifyAttributes({
   * attribute1: 'value1',
   * attribute2: 'value2',
   * // result: attribute1="value1" attribute2="value2"
});
   */
  const stringifyAttributes = (attributeMap) => {
    return Object.entries(attributeMap)
      .map(([attribute, value]) => {
        if (typeof value === 'undefined') return '';
        return `${attribute}="${value}"`;
      })
      .join(' ');
  };

  /**
   * Create gallery item with responive picture element and lightbox amrkup
   *
   * @param {*} src 
   * @param {*} alt 
   * @param {*} className 
   * @param {*} widths 
   * @param {*} formats 
   * @param {*} sizes 
   * @returns 
   */
  const galleryItem = async (
    src,
    alt,
    caption,
    className = undefined,
    widths = [400, 800, 1280],
    formats = ['webp', 'jpeg'],
    sizes = "(min-width: 30em) 50vw, 100vw"
  ) => {

    // generate images asynchronously and return an array of objects describing each image

    const imageMetadata = await Image(src, {
      widths: [...widths, null],
      formats: [...formats, null],      
      outputDir: 'dist/assets/images',
      urlPath: '/assets/images',
    });
  
    const getLargestImage = (format) => {
      const images = imageMetadata[format];
      return images[images.length - 1];
    }

    // create lightbox anchor with responsive images
    //
    // baguetteBox.js markup example: 
    // <a href="img/2-1.jpg"
    // data-at-450="img/thumbs/2-1.jpg"
    // data-at-800="img/small/2-1.jpg"
    // data-at-1366="img/medium/2-1.jpg"
    // data-at-1920="img/big/2-1.jpg">
    // <img src="img/thumbs/2-1.jpg">
    // </a>
    // 
    // 1. iterate array and look for jpg files only
    // 2. use largest jpg image as default
    // 3. create data-at-{width} attributes for available sizes

    const largestUnoptimizedJPG = getLargestImage(formats[1]).url;
    const anchorAttrs = imageMetadata["jpeg"].map(attrs => {      
      return  `data-at-${attrs.width}="${attrs.url}"`
    }).join(" ");
    let anchorOpen = `<a data-caption="${caption}" href="${largestUnoptimizedJPG}" ${anchorAttrs} >`;

    // create picture source tags

    const sourceHtmlString = Object.values(imageMetadata)
    // Map each format to the source HTML markup
    .map((images) => {
      // The first entry is representative of all the others
      // since they each have the same shape
      const { sourceType } = images[0];
      // Use our util from earlier to make our lives easier
      const sourceAttributes = stringifyAttributes({
        type: sourceType,
        // srcset needs to be a comma-separated attribute
        srcset: images.map((image) => image.srcset).join(', '),
        sizes,
      });
  
      // Return one <source> per format
      return `<source ${sourceAttributes}>`;
    })
    .join('\n');
  
    // create picture image tag

    // const getLargestImage = (format) => {
    //   const images = imageMetadata[format];
    //   return images[images.length - 1];
    // }
  
    const largestUnoptimizedImg = getLargestImage(formats[0]);
    const imgAttributes = stringifyAttributes({
      src: largestUnoptimizedImg.url,
      width: largestUnoptimizedImg.width,
      height: largestUnoptimizedImg.height,
      alt,
      loading: 'lazy',
      decoding: 'async',
    });
    const imgHtmlString = `<img ${imgAttributes}>`;
  
    // create picture tag

    const pictureAttributes = stringifyAttributes({
      class: className,
    });
    const picture = `<picture ${pictureAttributes}>
      ${sourceHtmlString}
      ${imgHtmlString}
    </picture>`;
  
    return `${anchorOpen}${picture}</a>`;
    // return `${anchor}${picture}</a>`;
    // return outdent`${picture}`;
  };

  // Iterable of Image promises used for Promise.all()
  // wich fulfills when all of the input's promises fulfill
  // i.e. all images are generated
  let asyncImages = [];  

  // use for...of statement for handling async functions 
  for (let obj of galleryImages) {
    let caption = obj["caption"] ? obj["caption"] : "";      
    // let caption = obj["caption"] ? `data-caption="${obj["caption"]}"` : "";      
    // path and alt for img tag (works with old and new syntax in yaml file)
    let path = obj["path"] ? obj["path"] : obj["img"];
    let alt = obj["alt"] ? obj["alt"] : "";      
  
    // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${path}"><img class="max-w-none w-full" ${alt} src="${url}${path}"/></a></li>`;
    // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${images[key]["img"]}"><img class="max-w-none w-full" src="${url}${images[key]["img"]}"/></a></li>`;
      
    currentPath = './src' + url + 'img/' + path;
    
    asyncImages.push(galleryItem(currentPath, alt, caption).then(value=>{        
      return value
    }))          
    // asyncImages.push(galleryItem(currentPath, alt, "(min-width: 30em) 50vw, 100vw").then(value=>{        
    //   return value
    // }))          
  }
  
  return Promise.all(asyncImages).then((results) => {        
    gallery = results.map(result => `<li class="c-masonry__item">${result}</li>`).join("");

    return gallery;
  });
};

// -------------------------------------
// no gallery version
// -------------------------------------


// /**
//  * Takes a YAML array of images and returns image gallery markup
//  *
//  * @param {Array} images
//  * @param {Array} url
//  * @returns {Array} gallery markup
//  */

// const Image = require("@11ty/eleventy-img");

// module.exports = (images, url) => {

//   async function galleryShortcode(src, alt, sizes) {
//     let metadata = await Image(src, {
//       widths: [465, 930, 1300, 2600],
//       formats: ["webp", "jpeg"],
//       outputDir: 'dist/assets/images',
//       urlPath: '/assets/images',
//     });
  
//     let imageAttributes = {
//       alt,
//       sizes,
//       loading: "lazy",
//       decoding: "async",
//     };
  
//     // You bet we throw an error on missing alt in `imageAttributes` (alt="" works okay)
//     return Image.generateHTML(metadata, imageAttributes);
//   }

//   let asyncImages = [];  

//   // use for...of statement for handling async functions 
//   for (let obj of images) {
//     let caption = obj["caption"] ? `data-caption="${obj["caption"]}"` : "";      
    
//     // path and alt for img tag
//     // works with old and new syntax in yaml file
//     let path = obj["path"] ? obj["path"] : obj["img"];
//     let alt = obj["alt"] ? obj["alt"] : "";      
  
//     // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${path}"><img class="max-w-none w-full" ${alt} src="${url}${path}"/></a></li>`;
//     // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${images[key]["img"]}"><img class="max-w-none w-full" src="${url}${images[key]["img"]}"/></a></li>`;
      
//     currentPath = './src' + url + 'img/' + path;
    
//     asyncImages.push(galleryShortcode(currentPath, alt, "(min-width: 30em) 50vw, 100vw").then(value=>{        
//       return value
//     }))      
//   }
  
//   return Promise.all(asyncImages).then((results) => {        
//     gallery = results.map(result => `<li class="c-masonry__item">${result}</li>`).join("");

//     return gallery;
//   });
// }; 