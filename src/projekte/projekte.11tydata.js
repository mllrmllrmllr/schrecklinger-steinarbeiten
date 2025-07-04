module.exports = function() {
  return {
    layout: "layouts/projekt.njk",
    ogType: "article",
    eleventyComputed: {
      description: function(data) {
        // If description is already set in front matter, use it
        if (data.description) return data.description;
        
        // Otherwise generate from content
        if (data.content) {
          const helpers = require("../_data/helpers.js");
          return helpers.generateDescription(data.content);
        }
        
        // Fallback description
        return `Projekt: ${data.title} - Steinmetzarbeiten und Restaurierung von Schrecklinger Steinarbeiten.`;
      },
      
      keywords: function(data) {
        // If keywords are already set in front matter, use them
        if (data.keywords) return data.keywords;
        
        // Otherwise generate from categories and title
        const helpers = require("../_data/helpers.js");
        const baseKeywords = ["Steinmetz", "Projekt", "Schrecklinger Steinarbeiten"];
        return helpers.generateKeywords(data.cat, data.title, baseKeywords);
      },
      
      ogImage: function(data) {
        // If ogImage is already set in front matter, use it
        if (data.ogImage) return data.ogImage;
        
        // Otherwise generate from project path
        const helpers = require("../_data/helpers.js");
        return helpers.generateOgImage(data.page?.url);
      },
      
      title: function(data) {        
        return data.title;
      }
    }
  };
}; 