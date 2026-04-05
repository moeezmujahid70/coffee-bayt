# Public Asset Guide

Replace files in this folder by keeping the same filenames.

![1775426129254](image/ASSET_GUIDE/1775426129254.png)![1775426135169](image/ASSET_GUIDE/1775426135169.png)## Logo
- `brand/logo.png`
  - Original uploaded raster logo
- `brand/logo-transparent.png`
  - Transparent-background PNG version generated from `logo.png`
- `brand/logo-mark.svg`
  - SVG wrapper generated from `logo.png`, used in the app
- `brand/logo-mark-light.svg`
  - Light-context SVG wrapper, used in the footer
- `brand/logo-transparent.svg`
  - SVG wrapper generated from the transparent PNG

## App Icons
- `src/app/icon.png`
  - Main favicon/app icon source for Next.js App Router
- `src/app/apple-icon.png`
  - Apple touch icon

## Homepage / About Photos
- `photos/hero/hero.png`
  - Main hero image currently used on the site
- `photos/interior/interior-1.jpg`
  - Primary about/interior image, currently mapped from `photos/coffeebayt.nuernberg/interior-wide.jpg`
- `photos/interior/interior-2.jpg`
  - Secondary about/lifestyle image, currently mapped from `photos/coffeebayt.nuernberg/interior-shelf-corner.jpg`

## Menu Photos
- `photos/menu/bagel-istanbul.jpg`
  - Currently mapped from `photos/coffeebayt.nuernberg/bagel-trio.jpg`
- `photos/menu/bagel-avocado.jpg`
  - Currently mapped from `photos/coffeebayt.nuernberg/avocado-toast.jpg`
- `photos/menu/waffle-bayts.jpg`
  - Currently mapped from `photos/coffeebayt.nuernberg/waffle-and-red-velvet.jpg`
- `photos/menu/waffle-chocy.jpg`
- `photos/menu/drink-matcha.jpg`
- `photos/menu/cake-redvelvet.jpg`
- `photos/menu/cake-blueberry.jpg`

## Imported Originals
- `photos/coffeebayt.nuernberg/cafe-interior.jpg`
- `photos/coffeebayt.nuernberg/interior-wide.jpg`
- `photos/coffeebayt.nuernberg/interior-shelf-corner.jpg`
- `photos/coffeebayt.nuernberg/bagel-trio.jpg`
- `photos/coffeebayt.nuernberg/avocado-toast.jpg`
- `photos/coffeebayt.nuernberg/overhead-brunch-spread.jpg`
- `photos/coffeebayt.nuernberg/waffle-and-red-velvet.jpg`
- `photos/coffeebayt.nuernberg/banana-loaf-slice.jpg`
- `photos/coffeebayt.nuernberg/chocolate-cake-slice.jpg`
- `photos/coffeebayt.nuernberg/*.mp4`
  - Raw Instagram exports kept for later selection or replacement

## Documents
- `documents/coffee-bayt-full-menu.pdf`
  - Full downloadable and embedded menu

## Recommended Replacement Rules
- Keep the same filename and extension unless code is updated too
- Prefer JPG for photos and SVG/PNG for logos
- Use reasonably compressed images to avoid slowing the site down
