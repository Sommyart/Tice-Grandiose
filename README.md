# Tice Grandiose

Showroom and consultation website for Tice Grandiose, Heritage Demi Couture, Port Harcourt. Plain HTML, CSS and JavaScript with no build step. Vercel deploys `main`.

## Everyday changes

- **WhatsApp number or form address:** edit `CONFIG` at the top of `site.js`. With neither set, the form ends with a copyable request and a link to Instagram.
- **Lookbook pieces:** edit `PIECES` in `site.js`. Each piece needs `media/<id>.webp` in a 3:4 shape (1080 x 1440). For a film, add `film:true` and `media/<id>.mp4`.
- **Text:** edit `index.html`.

## View it locally

    python3 -m http.server

Then open http://localhost:8000.
