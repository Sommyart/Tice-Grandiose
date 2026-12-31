# Tice Grandiose

Showroom and consultation website for Tice Grandiose, Heritage Demi Couture, Port Harcourt. Plain HTML, CSS and JavaScript with no build step. Vercel deploys `main`.

## Everyday changes

- **WhatsApp number or form address:** edit `CONFIG` at the top of `site.js`. While `preview` is true the form sends nothing and says so. With `preview:false` and neither set, it ends with a copyable request and a link to Instagram.
- **Going official:** set `preview:false` in `site.js`, remove the `robots` line in `index.html` and the `X-Robots-Tag` rule in `vercel.json`, and change the concept line in the footer.
- **Lookbook pieces:** edit `PIECES` in `site.js`. Each piece needs a 3:4 card picture `media/<id>.webp` (1080 x 1440) and gallery photos `media/<id>-1.webp`, `-2.webp` and so on, with `n` set to how many. For a film, add `film:true`, `<id>.mp4` (card loop, 3:4), `<id>-film.mp4` and `<id>-film.webp`.
- **Text:** edit `index.html`.
- **Type:** fonts, weights and letter-spacing are variables at the top of `style.css`.

## View it locally

    python3 -m http.server

Then open http://localhost:8000.
