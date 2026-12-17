# COSINE Lab

Computing and Storage for Intelligence at Peking University Shenzhen Graduate School.
The site uses React, TypeScript and Vite.

## Updating the site

- Edit the research overview and openings in `src/components/Home/`.
- Update people, teaching and service in the JSON files under `src/data/`.
- Put images and downloads in `public/`.

## Publications

Add articles and proceedings to `src/data/publications.bib` in any order. Both appear
on one timeline, newest first. Set `date = {YYYY-MM-DD}` to the online publication
date when available. For a conference paper with only a known proceedings month,
use `date = {YYYY-MM}`. Keep `year` as the bibliographic year so a later issue year
can be displayed alongside the venue.

If `date` is missing, the page uses `year`, then `month` and `day` when known.
Entries with the same date keep their file order. An explicit `url` takes priority over
a `doi` link. Use `code` for the source repository, `#` for co-first authors and
`*` for corresponding authors.

## Development

Use Node.js 22.18 or later for native TypeScript support in the tests.

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
npm run preview
```

## Deployment

Pushing to `main` runs the GitHub Pages workflow for [wangsc1912.github.io](https://wangsc1912.github.io/).

## Original site

The design is based on the [original SCL website](https://github.com/SCL-ND/scl-nd.github.io/tree/338d28c8e85528246ff6505e238ff4361854f59f).
The previous site documentation listed these redirects.

- https://www3.nd.edu/~scl/
- https://academicweb.nd.edu/scl/
- https://academicweb.nd.edu/~scl/
