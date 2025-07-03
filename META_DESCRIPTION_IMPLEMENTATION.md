# Meta Description Implementation

This document describes the comprehensive meta description and SEO solution implemented for the Schrecklinger Steinarbeiten Eleventy website.

## Overview

The implementation provides:
- **Automatic meta description generation** for all pages
- **Open Graph tags** for social media sharing
- **Twitter Card support** for Twitter sharing
- **Structured data (JSON-LD)** for search engines
- **Canonical URLs** to prevent duplicate content
- **Sitemap generation** for better indexing
- **Robots.txt** for search engine crawling

## Files Modified/Created

### Core Layout
- `src/_includes/layouts/base.njk` - Updated with comprehensive meta tags

### Configuration
- `src/_data/settings.yaml` - Added default SEO settings
- `src/_data/helpers.js` - Added helper functions for meta generation
- `.eleventy.js` - Added SEO filters

### Data Files
- `src/projekte/projekte.11tydata.js` - Automatic meta generation for projects
- `src/projekte/projekte.json` - Project template defaults

### SEO Files
- `src/sitemap.njk` - XML sitemap generation
- `src/robots.txt` - Search engine crawling instructions

### Content Updates
- `src/index.md` - Added homepage meta descriptions
- `src/projekte.md` - Added projects page meta descriptions
- `src/impressum.md` - Added legal page meta descriptions
- `src/datenschutz.md` - Added privacy page meta descriptions
- Project pages - Added meta descriptions to key projects

## How It Works

### 1. Automatic Meta Description Generation

For project pages without explicit meta descriptions, the system automatically generates them from:
- Page content (first 160 characters)
- Project categories
- Project title

### 2. Manual Override

You can override automatic generation by adding to front matter:
```yaml
---
title: "Custom Title"
description: "Custom meta description"
keywords: "custom, keywords"
ogImage: "/custom/image.jpg"
---
```

### 3. Fallback System

If no description is provided, the system uses:
- Default description from settings
- Generated description from content
- Generic fallback description

## Meta Tags Included

### Basic SEO
- `<title>` - Page title
- `<meta name="description">` - Meta description
- `<meta name="keywords">` - Keywords
- `<meta name="author">` - Author
- `<link rel="canonical">` - Canonical URL

### Open Graph (Facebook)
- `og:type` - Content type
- `og:url` - Page URL
- `og:title` - Page title
- `og:description` - Meta description
- `og:image` - Social media image
- `og:site_name` - Site name
- `og:locale` - Language/locale

### Twitter Cards
- `twitter:card` - Card type
- `twitter:url` - Page URL
- `twitter:title` - Page title
- `twitter:description` - Meta description
- `twitter:image` - Social media image

### Structured Data (JSON-LD)
- Schema.org markup for better search engine understanding
- Different types for articles vs. website pages
- Author and publisher information

## Usage Examples

### Adding Meta Description to New Page
```yaml
---
title: "Page Title"
description: "Custom meta description for this page"
keywords: "relevant, keywords"
ogImage: "/path/to/image.jpg"
---
```

### Automatic Generation (No Front Matter Needed)
For project pages, meta descriptions are automatically generated from content and categories.

### Custom Open Graph Type
```yaml
---
ogType: "article"  # Default is "website"
---
```

## Settings Configuration

Default values are set in `src/_data/settings.yaml`:
- Site name and URL
- Default description and keywords
- Default Open Graph image
- Author information

## Testing

To test the implementation:
1. Build the site: `npm run build`
2. Check generated HTML for meta tags
3. Validate structured data with Google's Rich Results Test
4. Test social media sharing with Facebook Debugger and Twitter Card Validator

## Maintenance

### Adding New Project Pages
1. Create project folder in `src/projekte/`
2. Add `index.md` with front matter
3. Meta descriptions will be generated automatically
4. Optionally add custom meta descriptions in front matter

### Updating Default Settings
Edit `src/_data/settings.yaml` to update:
- Default meta descriptions
- Site information
- Default images

### Customizing Meta Generation
Edit `src/_data/helpers.js` to modify:
- Description generation logic
- Keyword generation rules
- Image path generation

## SEO Best Practices Implemented

1. **Unique titles** for each page
2. **Descriptive meta descriptions** (150-160 characters)
3. **Relevant keywords** without stuffing
4. **Canonical URLs** to prevent duplicate content
5. **Structured data** for rich snippets
6. **Social media optimization** with Open Graph and Twitter Cards
7. **XML sitemap** for search engine indexing
8. **Robots.txt** for crawling instructions 