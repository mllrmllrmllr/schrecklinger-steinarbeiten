const htmlmin = require("html-minifier");
const { format } = require("date-fns");
const sortByDisplayOrder = require("./src/utils/sort-by-display-order.js");
const createFilterMenu = require("./src/utils/create-filter-menu.js");
const createGallery = require("./src/utils/create-gallery.js");
const Image = require("@11ty/eleventy-img");
const helpers = require("./src/_data/helpers.js");
const imageShortcode = require("./src/utils/image-shortcode.js");

module.exports = (eleventyConfig) => {
  // Disable automatic use of your .gitignore
  eleventyConfig.setUseGitIgnore(false);
  
  // Merge data instead of overriding
  eleventyConfig.setDataDeepMerge(true);

  // Minify HTML
  eleventyConfig.addTransform("htmlmin", function (content, outputPath) {
    if (!outputPath.endsWith(".html")) return content;

    return htmlmin.minify(content, {
      useShortDoctype: true,
      removeComments: true,
      collapseWhitespace: true,
    });
  });

  // Shortcode for Image Plugin
  eleventyConfig.addAsyncShortcode("image", imageShortcode);

  // Collections
  // -----------------------------------------------------

  // Collection returns projects, sorted by display order
  eleventyConfig.addCollection("projects", (collection) => {
    return sortByDisplayOrder(collection.getFilteredByGlob("./src/projekte/**/*.md"));
  });

  // Shortcodes
  // -----------------------------------------------------
  
  eleventyConfig.addAsyncShortcode("projectGallery", async function (images, url) {
    return await createGallery(images, url);
  });

  eleventyConfig.addShortcode("filterMenu", function (collection) {
    return createFilterMenu(collection);
  });

  eleventyConfig.addShortcode("version", function () {
    return String(Date.now());
  });

  // Filters
  // -----------------------------------------------------
  eleventyConfig.addFilter("datefmt", (contentDate) => {
    return format(contentDate, "LLL do, yyyy");
  });

  // URL handling filter to fix double slash issue
  eleventyConfig.addFilter("concatUrl", (baseUrl, path) => {
    if (!baseUrl) return path;
    if (!path) return baseUrl;
    
    // Remove trailing slash from baseUrl and leading slash from path
    const cleanBase = baseUrl.replace(/\/$/, '');
    const cleanPath = path.replace(/^\//, '');
    
    return `${cleanBase}/${cleanPath}`;
  });

  // SEO Filters
  eleventyConfig.addFilter("generateDescription", (content, maxLength = 160) => {
    return helpers.generateDescription(content, maxLength);
  });

  eleventyConfig.addFilter("generateKeywords", (categories, title, baseKeywords = []) => {
    return helpers.generateKeywords(categories, title, baseKeywords);
  });

  eleventyConfig.addFilter("generateOgImage", (projectPath) => {
    return helpers.generateOgImage(projectPath);
  });

  // Passthroughs
  // -----------------------------------------------------
  eleventyConfig.addPassthroughCopy("src/assets/img");

  eleventyConfig.addPassthroughCopy("./src/projekte/**/teaser.jpg");

  eleventyConfig.addPassthroughCopy("src/assets/js");
  
  eleventyConfig.addPassthroughCopy("src/assets/favicon");

  eleventyConfig.addPassthroughCopy("src/assets/css/vendor");

  eleventyConfig.addPassthroughCopy("src/assets/webfonts");

  return {
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "dist",
    },
  };
};
