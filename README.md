# Leevi Oksanen — Portfolio

## Website structure

- `index.html` — homepage
- `art-works.html` — featured artwork and Pinterest-style gallery
- `3d-works.html` — featured X-Wing project and 3D gallery
- `ui-ux.html` — UI / UX projects
- `game-projects.html` — game projects

## Stylesheets

All stylesheets are stored in `css/`.

- `global.css` — shared colours, typography, navigation, responsive menu, common layouts and image lightbox
- `home.css` — homepage sections and layout
- `art-works.css` — artwork featured project and masonry gallery
- `3d-works.css` — featured 3D project and masonry gallery
- `ui-ux.css` — UI / UX project layout
- `game-projects.css` — game project layout

Each HTML page loads `global.css` first and then its own stylesheet. This keeps the shared visual identity consistent while allowing each page to be edited independently.

## JavaScript

- `script.js` — mobile navigation, image lightbox, back-to-top behavior and homepage contact form

## Images and videos

All local media files are stored in `images/`.

Images are shown using `object-fit: contain` where appropriate, so artwork and screenshots remain visible without unwanted cropping. Gallery images open in a lightbox when clicked.

Videos have been re-encoded to reduce file size while keeping the original aspect ratios. The original source files were not modified.