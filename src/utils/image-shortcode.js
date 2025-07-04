const Image = require("@11ty/eleventy-img");

module.exports = async (
  src,
  alt,
  loading = "lazy",
  fetchpriority = undefined,
  className = undefined,
  widths = [400, 800, 1280],
  formats = ['webp', 'jpeg'],
  sizes = '100vw'
) => {
  const imageMetadata = await Image(src, {
      widths: [...widths, null],
      formats: [...formats, null],
      outputDir: 'dist/assets/images',
      urlPath: '/assets/images',
  });

  const imageAttributes = {
      alt,
      sizes,
      loading,
      decoding: "async",
  };
  if (fetchpriority) {
    imageAttributes.fetchpriority = fetchpriority;
  }

  return Image.generateHTML(imageMetadata, imageAttributes);
}