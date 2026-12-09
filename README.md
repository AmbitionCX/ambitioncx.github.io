# Personal Homepage
- This is a personal home page for Ambition Chen (Chen Xuan)

## Running this repo locally

- Install environment:
  1. Install Ruby with `sudo apt install ruby-dev ruby-bundler`
  2. You may need to change the path of bundle install: `bundle config path ./bundle_packages`
  3. Install needed Ruby packages by running `bundle install`.
  4. Re-run the previous command if you ever add new plugins.
  5. Start the site by running bundle exec `bundle exec jekyll serve --open-url --livereload --trace`.
  6. Re-run the previous command if you make changes to _config.yaml.

## Adding or updating a publication

1. To add a paper, copy a Markdown file in `_publications/` and give it a new filename and a unique `permalink`. To update a paper, edit its existing file and keep the permalink so previously shared links continue to work.
2. Update `title`, `date`, `venue`, `link`, and `citation` in the YAML header. Set `category` to `manuscripts` for a journal article, `conferences` for a conference paper, or `books` for a book.
3. Put the abstract below the YAML header. If you have a local PDF, place it in `files/` and set `paperurl` to `/files/<filename>.pdf`. Omit `paperurl` when there is no download.
4. Run `bundle exec jekyll serve` from the repository root. Check the entry at `/publications/` and `/cv/`, then open the paper page and its PDF link.

For bulk imports, run the generators from `markdown_generator/`. For TSV input, replace the sample rows in `publications.tsv`, install `pandas`, and run `python3 publications.py`. For BibTeX input, provide `proceedings.bib` and `pubs.bib`, install `pybtex`, and run `python3 pubsFromBib.py`. Both generators
write to `_publications/` and overwrite files with matching names.

Visit **[ambitioncx.github.io](https://ambitioncx.github.io)** 🚀

This website 

_Built with [academicpages.github.io](https://github.com/academicpages/academicpages.github.io), which is forked from the [Minimal Mistakes theme](https://mmistakes.github.io/minimal-mistakes/docs/quick-start-guide/)_
