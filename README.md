# Voltline (Astro)

Needs Node 22.12 or newer.

    npm install
    npm run dev      # local preview
    npm run build    # output in dist/

## Editing content

All text, lists and images are edited in [Pages CMS](https://app.pagescms.org), configured by `.pages.yml`.

| Pages CMS section | Files |
| --- | --- |
| Home page | `src/data/home.json` |
| Case studies | `src/data/work.json` |
| Services | `src/content/services/` |
| Articles | `src/content/insights/` |
| Header, footer and site settings | `src/data/global.json` |

Uploaded images go to `public/uploads/`. Before handing the site to the client, run `npm run images` once to replace the remaining Unsplash links with local copies, then commit the result.

If you add a field to a data file, add it to `.pages.yml` too: Pages CMS drops keys it doesn't know about when it saves.

Page sections are in `src/components`, styles in `src/styles/global.css`, behaviour in `src/scripts/main.js`. The contact form address (`ENDPOINT`) is set in `main.js`.
