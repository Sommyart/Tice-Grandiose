# Tice Grandiose

Showroom and consultation website for Tice Grandiose, Heritage Demi Couture, Port Harcourt. Plain HTML, CSS and JavaScript with no build step. Vercel deploys `main`.

## Everyday changes

- **WhatsApp number or form address:** edit `CONFIG` at the top of `site.js`. The WhatsApp and phone links beside the form and in the footer are written in `index.html`, so change them there too. While `preview` is true the form sends nothing and says so. With `preview:false`, the form ends with a button that opens WhatsApp with the request written out. With no number or form address set, it ends with a copyable request and a link to Instagram.
- **Going official:** set `preview:false` in `site.js`, remove the `robots` line in `index.html` and the `X-Robots-Tag` rule in `vercel.json`, and change the concept line in the footer.
- **Lookbook pieces:** edit `PIECES` in `site.js`. Each piece needs a 3:4 card picture `media/<id>.webp` (1080 x 1440) and gallery photos `media/<id>-1.webp`, `-2.webp` and so on, with `n` set to how many. For a film, add `film:true`, `<id>.mp4` (card loop, 3:4), `<id>-film.mp4` and `<id>-film.webp`.
- **Light and dark:** both themes are the two blocks of colour variables at the top of `style.css`. Dark is the default, and the site remembers a visitor's choice.
- **Motion:** a queen's card plays a film when her entry in `QUEENS` has `film`. Pause motion stops the films, the beads and the scroll effects. Visitors whose device asks for reduced motion get a still page.
- **Text:** edit `index.html`.
- **Type:** fonts, weights and letter-spacing are variables at the top of `style.css`.

## View it locally

    python3 -m http.server

Then open http://localhost:8000.

## Tice Queens and the opening order

The queens are listed in `QUEENS` at the top of `site.js`; each needs a 9:14 photo in `media/`. `MORE_QUEENS` holds women named in the press whose photos have not been supplied or approved yet.

The page opens with Tice Queens, then the coral intro, then the collections.
