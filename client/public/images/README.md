# Image Upload Instructions

This folder contains all the images used throughout your website. Replace the placeholder images with your own **JPG format** images following the guidelines below.

## 📌 IMPORTANT: Favicon & OG Image (Upload to public/ folder, NOT images/)

These go directly in `public/` folder (one level up):

| Filename | Location | Size | Use Case |
|----------|----------|------|----------|
| `favicon.svg` | `public/favicon.svg` | Scalable | Website tab icon (recommended SVG or 32x32px) |
| `favicon.png` | `public/favicon.png` | 192×192px | Fallback icon for browsers |
| `apple-touch-icon.png` | `public/apple-touch-icon.png` | 180×180px | iPhone/iPad home screen icon |
| `og-image.jpg` | `public/images/og-image.jpg` | 1200×630px | Social media share preview (Facebook, LinkedIn, etc.) |

**Quick setup:**
1. Create or convert your logo/icon to favicon.svg (best) or favicon.png
2. Create 180×180px version for apple-touch-icon.png
3. Create 1200×630px version for og-image.jpg (this appears when someone shares your link)

## Image List & Requirements

### Business Category Images (11 images)
These appear as thumbnail cards in the "Who we build for" section. Use the exact filenames:

| Filename | Aspect Ratio | Recommended Size | Use Case |
|----------|-------------|-----------------|----------|
| `salon.jpg` | 4:3 | 900×675px | Beauty & salon business |
| `gym.jpg` | 4:3 | 900×675px | Fitness & gym business |
| `restaurant.jpg` | 4:3 | 900×675px | Restaurant & dining |
| `cafe.jpg` | 4:3 | 900×675px | Coffee shop & café |
| `barber.jpg` | 4:3 | 900×675px | Barber shop & grooming |
| `spa.jpg` | 4:3 | 900×675px | Spa & wellness |
| `clinic.jpg` | 4:3 | 900×675px | Medical clinic & health |
| `car-wash.jpg` | 4:3 | 900×675px | Car wash & auto care |
| `clothing.jpg` | 4:3 | 900×675px | Clothing store & retail |
| `coaching.jpg` | 4:3 | 900×675px | Coaching & education |
| `photography.jpg` | 4:3 | 900×675px | Photography & creative |

### Portfolio/Example Images (3 images)
These are larger feature images in the "Selected direction" portfolio section:

| Filename | Aspect Ratio | Recommended Size | Use Case |
|----------|-------------|-----------------|----------|
| `spa-example.jpg` | 16:9 or wider | 1200×675px | Spa portfolio showcase |
| `cafe-example.jpg` | 16:9 or wider | 1200×675px | Café portfolio showcase |
| `gym-example.jpg` | 16:9 or wider | 1200×675px | Gym portfolio showcase |

### Team/About Image (1 image)
| Filename | Aspect Ratio | Recommended Size | Use Case |
|----------|-------------|-----------------|----------|
| `team-portrait.jpg` | 9:16 (portrait) | 1100×1800px | Team member or team photo |

## Tips for Best Results

1. **File Format**: Save all images as JPG (not PNG or WebP)
2. **Quality**: Use JPEG quality 85-90 for good balance of quality vs file size
3. **Aspect Ratios**: Stick to the recommended ratios for consistent layout
4. **Optimization**: Compress images before uploading to keep file sizes under 300KB each
5. **Color**: Use images that match your brand colors and style

## How to Upload Your Images

1. Convert your images to JPG format
2. Resize them to match the recommended sizes in the table above
3. Save them with the exact filenames provided
4. Place all JPG files in this `public/images/` folder
5. The website will automatically use them

## File Structure

```
public/
├── favicon.svg                    ← Site icon for browser tab
├── favicon.png                    ← Backup icon (192x192px)
├── apple-touch-icon.png           ← iPhone home screen icon (180x180px)
├── site.webmanifest               ← PWA manifest (auto-generated)
└── images/
    ├── og-image.jpg               ← Social share preview (1200x630px)
    ├── salon.jpg
    ├── gym.jpg
    ├── restaurant.jpg
    ├── cafe.jpg
    ├── barber.jpg
    ├── spa.jpg
    ├── clinic.jpg
    ├── car-wash.jpg
    ├── clothing.jpg
    ├── coaching.jpg
    ├── photography.jpg
    ├── spa-example.jpg
    ├── cafe-example.jpg
    ├── gym-example.jpg
    └── team-portrait.jpg
```

## Need Help?

- Images from Unsplash, Pexels, or Pixabay work great for professional business photos
- Use image editing tools like Photoshop, Figma, or online tools to resize and optimize
- Ensure your business logo and brand colors are reflected in these images for consistency
