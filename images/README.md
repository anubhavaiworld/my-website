# /images/ Directory — Asset Replacement Guide

Welcome to your website's image asset repository. This folder stores all visual assets for your portfolio.

Currently, this folder contains high-end **SVG vector placeholders** so that your portfolio looks visually stunning, complete, and dark/cinematic right out of the box when previewed or deployed to Vercel.

---

## How to Replace Placeholders With Your Own Photos & Videos

When you are ready to upload your real fashion photos, AI runway renders, and videos:

1. **Export your photos** as high-quality `.jpg`, `.png`, or `.webp` files.
2. **Drop your photos into this `/images/` folder**.
3. **Update the file names** (or rename your photos to match the list below, and update the extension from `.svg` to `.jpg` or `.png` in the corresponding HTML files).

---

## Exact File Names & Recommended Dimensions

| Filename | Where It Appears | Recommended Ratio / Dimensions | Description |
| :--- | :--- | :--- | :--- |
| **`hero-fashion.svg`** | `/index.html` (Hero Section) | 4:5 Portrait (1200 x 1500 px) | Main hero fashion look / AI couture showcase |
| **`atelier-philosophy.svg`** | `/index.html` (Philosophy Section) | 4:3 (1200 x 900 px) | Digital atelier, draping, or pattern design visual |
| **`portrait-anubhav.svg`** | `/about/index.html` (About Hero) | 4:5 Portrait (1200 x 1500 px) | Your portrait or editorial studio silhouette |
| **`work-1-preview.svg`** | `/index.html`, `/works/`, `/works/cyber-drapery/` | 16:9 Cinematic (1920 x 1080 px) | Cyber-Drapery 2027 hero runway video poster |
| **`work-1-still-1.svg`** | `/works/cyber-drapery/` (Gallery) | 4:3 (1200 x 900 px) | Lookbook still 01 (Bodice detail) |
| **`work-1-still-2.svg`** | `/works/cyber-drapery/` (Gallery) | 4:3 (1200 x 900 px) | Lookbook still 02 (Fluid train motion) |
| **`work-2-preview.svg`** | `/index.html`, `/works/`, `/works/neo-silk-road/` | 4:3 (1200 x 900 px) | Neo-Silk Road menswear capsule cover |
| **`work-2-still-1.svg`** | `/works/neo-silk-road/` (Gallery) | 4:3 (1200 x 900 px) | Look 01 (Structural trench coat) |
| **`work-2-still-2.svg`** | `/works/neo-silk-road/` (Gallery) | 4:3 (1200 x 900 px) | Look 02 (Metallic textile close-up) |
| **`work-3-preview.svg`** | `/index.html`, `/works/`, `/works/aura-lumina/` | 4:3 (1200 x 900 px) | Aura Lumina avatar editorial cover |
| **`work-3-still-1.svg`** | `/works/aura-lumina/` (Gallery) | 4:3 (1200 x 900 px) | Look 01 (Bioluminescent corset) |
| **`work-3-still-2.svg`** | `/works/aura-lumina/` (Gallery) | 4:3 (1200 x 900 px) | Look 02 (Volumetric veil) |

---

## Embedding Real MP4 Videos

In the `/works/cyber-drapery/index.html` page, you can replace the `<img src="/images/work-1-preview.svg">` with a real video tag:

```html
<video autoplay loop muted playsinline poster="/images/work-1-preview.jpg" style="width: 100%; height: 100%; object-fit: cover;">
  <source src="/images/cyber-drapery-runway.mp4" type="video/mp4">
</video>
```
Or insert a YouTube / Vimeo `<iframe>` embed if you prefer video hosting.
