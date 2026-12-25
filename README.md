# INBDE Mentor

The website for INBDE Mentor. It is a static site that GitHub Pages builds by itself with Jekyll.

## Editing

Use the editing page at `/admin`. See [ADMIN-GUIDE.md](ADMIN-GUIDE.md).

| Content | File |
|---|---|
| Booking link, photo, launch line, message form | `_data/settings.yml` |
| Words on each page | `_data/*.yml` |
| Daily questions, one file each | `_questions/` |
| Practice cases on the Free resources page | `_practice/` |
| Testimonials, one file each, shown only with permission | `_testimonials/` |
| Menu | `_data/nav.yml` |
| Colors and layout | `assets/css/site.css` |
| Fields shown on the editing page | `admin/config.yml` |

A question shows a "Draft" label until its file says `reviewed: true`.

The editing page is [Sveltia CMS](https://github.com/sveltia/sveltia-cms) 5.7.3 (MIT license), stored in `admin/cms` so that no outside script runs next to the token. `admin/index.html` has a security policy that lets the page send data only to GitHub.

The sharing image is `assets/img/share.png` (1200 x 630).

## Rules for content

- No invented testimonials, student numbers, pass rates or scores.
- No promise of a pass.
- No real or remembered exam questions. The JCNDE prohibits sharing them.
- No personal phone number or home address.

## Domain

See [DOMAIN-SETUP.md](DOMAIN-SETUP.md).

## Preview on a computer

```bash
gem install jekyll -v 3.10.0 && gem install jekyll-sitemap webrick kramdown-parser-gfm
```

```bash
jekyll serve
```
