# Luong Duc Nhat

Personal academic and professional website for Luong Duc Nhat, a robotics researcher with a Ph.D. in Systems and Control Engineering.

The site is built with [Jekyll](https://jekyllrb.com/) and the [Just the Docs](https://just-the-docs.github.io/just-the-docs/) theme, and is published through GitHub Pages at [nhat-14.github.io](https://nhat-14.github.io).

## Local development

Install Ruby and Bundler, then install the project dependencies:

```sh
bundle install
```

Start the local Jekyll server:

```sh
bundle exec jekyll serve
```

Open <http://localhost:4000> in a browser. Jekyll will rebuild the site as files change.

## Repository structure

- `index.md` - Homepage content
- `docs/resume.html` - Standalone HTML resume
- `docs/experience/` - Education, research, and professional experience pages
- `assets/images/` - Images and favicon assets
- `assets/pdf/` - Downloadable documents
- `_config.yml` - Jekyll and theme configuration
- `404.md` - Custom not-found page

Experience pages use `period`, `affiliation`, and `affiliation_logo` in their
front matter to populate the experience overview. Logo images are loaded from
external sites.

## Languages

The language selector switches between English and Japanese and saves the choice
in the browser. English remains available when JavaScript is disabled. Experience
pages use the `bilingual` layout and have a matching Japanese Markdown file in
`_includes/ja/`; navigation and affiliation translations live in `_data/ja.yml`.
Keep both versions up to date when changing a page. Publication citations retain
their original titles in both languages.

Run the language-setting checks with `node --test tests/language.test.js`.

## License

This project is distributed under the Apache License 2.0. See [LICENSE](LICENSE) for the complete license text.
