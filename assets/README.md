# Assets Directory

This directory contains all static assets for the Edomics Academy website.

## Structure

```
assets/
├── images/          # Website images
│   ├── logo.png
│   ├── banner.jpg
│   └── icons/
├── fonts/           # Custom fonts (if not using CDN)
├── videos/          # Video files
└── docs/            # Documentation files
```

## Image Guidelines

### Optimization
- Use optimized PNG for logos and icons
- Use JPG/WebP for photographs
- Keep file sizes under 500KB
- Maintain aspect ratios

### Naming Convention
- Use lowercase with hyphens: `hero-image.jpg`
- Be descriptive: `team-members-photo.jpg`
- Include dimensions for responsive images: `banner-1920x1080.jpg`

## Adding Images

1. Place images in appropriate subfolder
2. Reference in HTML:
   ```html
   <img src="assets/images/logo.png" alt="Edomics Academy Logo">
   ```

3. For responsive images:
   ```html
   <picture>
     <source media="(max-width: 768px)" srcset="assets/images/mobile-banner.jpg">
     <img src="assets/images/desktop-banner.jpg" alt="Banner">
   </picture>
   ```

## Font Management

- Google Fonts imported in `css/styles.css`
- Add custom fonts here if needed
- Update CSS `@font-face` declarations

## Current Assets

- Using Unsplash images via CDN (free license)
- Font Awesome icons via CDN
- Google Fonts via CDN

## Best Practices

✅ Do:
- Optimize images before uploading
- Use descriptive alt text
- Maintain consistent naming
- Document custom assets
- Use relative paths

❌ Don't:
- Upload large unoptimized files
- Use generic names like "image1.jpg"
- Reference absolute paths
- Mix CDN and local assets unnecessarily

---

*Remember to update this file when adding new assets.*
