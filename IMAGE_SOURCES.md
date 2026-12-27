# Image sources

The site no longer hot-links stock photography. Every image the demo renders is a local
vector illustration in `public/photos/`, drawn from the site palette:

- no identifiable people, and nothing that looks like a photograph of a specific hotel,
  beach or vehicle;
- ten images per trip and per hotel, each with a caption that becomes its alt text;
- the illustrations are placeholders. They do not count towards the ten-photo
  requirement the owner has to meet with his own photography.

`src/lib/images.ts` is now hand-maintained and maps each image key to an illustration.
`scripts/fetch-images.mjs` pulled freely licensed Wikimedia Commons photographs and wrote
that file; it is kept for reference only and refuses to run.

When the owner supplies his own photographs they go to the Supabase `media` bucket and
replace the illustration URLs in the trip and hotel rows. Wikimedia Commons attribution is
no longer required anywhere on the site.
