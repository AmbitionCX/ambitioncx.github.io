# Personal Homepage

- Personal homepage for Xuan Chen.

## Running this repo locally

- Install environment:
  1. Install Ruby with `sudo apt install ruby-dev ruby-bundler`.
  2. You may need to change the path of bundle install: `bundle config path ./bundle_packages`.
  3. Install needed Ruby packages by running `bundle install`.
  4. Re-run the previous command if you ever add new plugins.
  5. Start the site with `bundle exec jekyll serve --open-url --livereload --trace`.
  6. Re-run the previous command if you make changes to `_config.yml`.

## Updating the homepage

- The intro text is in `_pages/about.md`; keep `layout: home`, `permalink: /`, and the `email` front matter.
- The site title, author name, and Chinese name are configured in `_config.yml` (`title`, `author.name`, `author.name_zh`).
- Awards are listed in `_data/awards.yml`. `date` can be `YYYY-MM-DD` or `YYYY-MM`; `title`, `event`, and the optional `presentation` are displayed.
- The homepage shows the papers marked `featured: true` and reveals the rest with the Expand divider; Collapse returns to the featured list and scrolls back to the Publications heading. The `View all publications →` link opens `/publications/`.
- Navigation links are defined in `_data/navigation.yml`. Entries with a `collection` key are hidden automatically while that collection has no published items.

## Adding or updating a publication

1. To add a paper, copy a Markdown file in `_publications/` and give it a new filename and a unique `permalink`. To update a paper, edit its existing file and keep the permalink so previously shared links continue to work.
2. Update the YAML header (see the fields and example below). Set `category` to `manuscripts` for a journal article, `conferences` for a conference paper, or `books` for a book.
3. Put the abstract below the YAML header. If you have a local PDF, place it in `files/` and set `paperurl` to `/files/<filename>.pdf`. Omit `paperurl` when there is no download.
4. Run `bundle exec jekyll serve` from the repository root. Check the entry at `/`, `/publications/`, and `/cv/`, then open the paper page and its PDF link.

### Publication metadata

- `title`, `venue`, `category`, `permalink`, `date`, `link`, `citation`, `paperurl`, `slidesurl`, `share` work as before.
- `authors`: comma-separated author names, e.g. `"Xuan Chen, Kien Nguyen, Hiroo Sekiya"`. The homepage boldfaces the author name `Xuan Chen`.
- `featured: true`: show the paper on the homepage without expanding the list.
- `venue_short`: short label used on homepage cards and in the accepted-paper note, e.g. `"VINCI"`, `"IoT-J"`, or `"PacificVis 2027, TVCG Track"`.
- `figure`, `figure_alt`: card figure path (for example `/images/publications/example.png`) and its alternative text.
  For a raster figure, also create `<name>-480.webp` and `<name>-720.webp` next to the original; the homepage serves them through `<picture>` and keeps the original as a fallback:
  ```sh
  magick example.png -resize 480x -quality 80 example-480.webp
  magick example.png -resize 720x -quality 80 example-720.webp
  ```
  SVG figures are used directly and do not need WebP variants.
- `status: accepted`: for an accepted paper, set this and **omit** `date`. The homepage and publication page will show "Accepted for publication ..." and the page will not emit a publication date. Once a date is available, remove `status` and add `date`.
- `arxiv`: full arXiv URL. Set it to an empty string (`arxiv: ""`) to show "arXiv (coming soon)", or omit the field to hide it.
- `share: false`: keep the default to disable share buttons on the paper page.

Example YAML header:

```yaml
---
title: "Example Paper Title"
collection: publications
category: conferences
permalink: /publication/2025-example
date: 2025-06-01
venue: "Conference Name"
venue_short: "CONF"
authors: "Xuan Chen, Coauthor Name"
featured: true
figure: /images/publications/example.png
figure_alt: "Short description of the figure."
link: "https://example.com/paper"
paperurl: /files/example.pdf
citation: '<strong>X. Chen</strong> and C. Name, "Example Paper Title," Conference Name, 2025.'
share: false
---
```

For an accepted paper, replace `date: 2025-06-01` with `status: accepted` and set `figure`, `link`, or `paperurl` only when available.

For bulk imports, run the generators from `markdown_generator/`. For TSV input, replace the sample rows in `publications.tsv`, install `pandas`, and run `python3 publications.py`. For BibTeX input, provide `proceedings.bib` and `pubs.bib`, install `pybtex`, and run `python3 pubsFromBib.py`. Both generators
write to `_publications/` and overwrite files with matching names.

Visit **[ambitioncx.github.io](https://ambitioncx.github.io)** 🚀

_Built with [academicpages.github.io](https://github.com/academicpages/academicpages.github.io), which is forked from the [Minimal Mistakes theme](https://mmistakes.github.io/minimal-mistakes/docs/quick-start-guide/)_
