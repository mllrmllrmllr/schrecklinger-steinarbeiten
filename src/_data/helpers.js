exports.currentYear = function () {
  const today = new Date();
  return today.getFullYear();
};

/**
 * Returns back some attributes based on whether the
 * link is active or a parent of an active item
 *
 * @param {String} itemUrl The link in question
 * @param {String} pageUrl The page context
 * @returns {String} The attributes or empty
 */
exports.getLinkActiveState = function (itemUrl, pageUrl) {
  let response = "";
  if (itemUrl === pageUrl) {
    response = ' aria-current="page"';
  }
  if (itemUrl.length > 1 && pageUrl.indexOf(itemUrl) === 0) {
    response += ' data-state="active"';
  }
  return response;
};

// Generate meta description from content
exports.generateDescription = function(content, maxLength = 160) {
  if (!content) return '';
  
  // Remove HTML tags and extra whitespace
  const text = content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  
  if (text.length <= maxLength) return text;
  
  // Truncate at word boundary
  const truncated = text.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return lastSpace > 0 ? truncated.substring(0, lastSpace) + '...' : truncated + '...';
};

// Generate keywords from categories and title
exports.generateKeywords = function(categories, title, baseKeywords = []) {
  const keywords = [...baseKeywords];
  
  if (categories && Array.isArray(categories)) {
    keywords.push(...categories);
  }
  
  if (title) {
    // Add title words as keywords (excluding common words)
    const titleWords = title.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(' ')
      .filter(word => word.length > 3 && !['und', 'der', 'die', 'das', 'von', 'für', 'mit'].includes(word));
    keywords.push(...titleWords);
  }
  
  return [...new Set(keywords)].join(', ');
};

// Generate Open Graph image path
exports.generateOgImage = function(projectPath) {
  if (projectPath && projectPath.includes('/projekte/')) {
    return `${projectPath}/teaser.jpg`;
  }
  return '/assets/img/hero/slides-1.jpg';
};
