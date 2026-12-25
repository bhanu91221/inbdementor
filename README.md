# INBDE Mentor

The website for INBDE Mentor. It is a static site that GitHub Pages builds by itself with Jekyll.

## What to edit

| To change | Edit |
|---|---|
| Booking link, launch line, photo | `_data/settings.yml` |
| Words on the home page | `_data/home.yml` |
| Daily questions, one file each | `_questions/` |
| Menu | `_data/nav.yml` |
| Colors and layout | `assets/css/site.css` |

A question shows a "Draft" label until its file says `reviewed: true`.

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
