# NovaDocs — Hugo Documentation Template

NovaDocs is a self-hosted, static documentation website template built with Hugo. Its demo uses fictional NovaTech Solutions and the NovaCore Platform. Edit Markdown and the central configuration to make it yours; no hosted service, JavaScript framework, or paid dependency is required.

## Quick start

1. Install Hugo **extended** (see [CUSTOMER-GUIDE.md](CUSTOMER-GUIDE.md)).
2. From this folder, run `hugo server` and open the local address Hugo prints.
3. Edit pages under `content/docs/` and settings in `config/_default/hugo.toml`.
4. Run `hugo --minify` to create the production site in `public/`.

## What’s included

- Three populated documentation categories: Business & IT KT, NovaCore REST API, and Technical Documentation.
- Responsive nested navigation, breadcrumbs, generated TOC, previous/next links, local search (including Ctrl/Cmd+K), persistent light/dark themes, syntax-highlighted copyable code, reading progress and back-to-top.
- Reusable `endpoint` and `callout` shortcodes, architecture diagrams, SEO metadata, sitemap and static-hosting guides.

See [CUSTOMER-GUIDE.md](CUSTOMER-GUIDE.md) for plain-language customization and deployment instructions. All names, hosts and data in the demo are fictional. The example API is documentation only and is not a live service.

## Requirements

Hugo Extended 0.125 or newer. No Node or Go installation is needed to build the site.
