module.exports = (images, url) => {

    const p1 = new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log('The first promise has resolved');
          resolve(10);
        }, 1 * 1000);
      });
      const p2 = new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log('The second promise has resolved');
          resolve(20);
        }, 2 * 1000);
      });
      const p3 = new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log('The third promise has resolved');
          resolve(30);
        }, 3 * 1000);
      });
      
      Promise.all([p1, p2, p3]).then((results) => {
        const total = results.reduce((p, c) => p + c);
      
        console.log(`Results: ${results}`);
        console.log(`Total: ${total}`);

        return "ALL";
      });
    // myReturn = "myReturn";

    // console.log(`images: ${images}`);
    
    // for (let obj of images) {
    // // for (key in images) {
    //     // console.log(`key: ${key}`);
    //     // if (images.hasOwnProperty(key)) {
          
    //       // caption for lightbox
    
    //     //   let caption = images[key]["caption"] ? `data-caption="${images[key]["caption"]}"` : "";
          
    //       // path and alt for img tag
    //       // works with old and new syntax in yaml file
    
    //     //   let path = images[key]["path"] ? images[key]["path"] : images[key]["img"];
    //       let path = obj["path"] ? obj["path"] : obj["img"];
    //       console.log(`path: ${path}`);
    //       myReturn += path;
    //     //   let alt = images[key]["alt"] ? `alt="${images[key]["alt"]}"` : "";      
          
    //     //   galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${path}"><img class="max-w-none w-full" ${alt} src="${url}${path}"/></a></li>`;
    //       // galleryMarkup += `<li class="c-masonry__item"><a ${caption} href="${url}lightbox/${images[key]["img"]}"><img class="max-w-none w-full" src="${url}${images[key]["img"]}"/></a></li>`;
          
    //       // galleryMarkup += "FOO"
    //     //   currentPath = './src' + url + 'img/' + path;
    //       // console.log(`currentPath: ${currentPath}`);
    //     //   imageShortcode (currentPath, alt, "(min-width: 30em) 50vw, 100vw").then(value=>{
    //     //     // console.log("HELLO")
    //     //     console.log(`\nvalue: ${value}`)
    //     //     galleryMarkup += value
    //     //   })
    //       // imageShortcode (currentPath, alt, "(min-width: 30em) 50vw, 100vw").then(generatedHTML => {
    //         //   galleryMarkup += generatedHTML
    //         // })
    //     //   }
    // }

    // return myReturn; 
}; 
