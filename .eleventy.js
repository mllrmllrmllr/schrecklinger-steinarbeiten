const htmlmin = require("html-minifier");
const { format } = require("date-fns");
const sortByDisplayOrder = require("./src/utils/sort-by-display-order.js");
const createFilterMenu = require("./src/utils/create-filter-menu.js");
const createGallery = require("./src/utils/create-gallery.js");
const Image = require("@11ty/eleventy-img");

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
