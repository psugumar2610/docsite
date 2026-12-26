# Customer Guide

This guide is for the person who will replace the NovaTech demo with their own documentation. You can edit the Markdown and configuration files without changing Hugo templates, HTML, CSS, or JavaScript.

## 1. Install Hugo

Install **Hugo Extended 0.125 or newer** using the official instructions at [gohugo.io/installation](https://gohugo.io/installation/). The Extended build is recommended for compatibility with future theme customization. This template itself has no package install step and does not require Node or Go.

Check the installation in a terminal:

```text
hugo version
```

The output should include the word `extended`.

## 2. Run the website

1. Open a terminal in the folder containing this guide.
2. Run `hugo server`.
3. Open the local address printed by Hugo (usually `http://localhost:1313/`).
4. Leave the terminal running while you edit Markdown. Hugo refreshes the preview.

Press Ctrl+C in the terminal to stop the preview server. Draft pages can be previewed with `hugo server -D`.

## 3. Change company name and website title

Open `config/_default/hugo.toml` in a text editor.

- Change `title` to the name displayed in the header and browser tab.
- Change `[params].companyName` to your company name.
- Update `description`, `version`, `contactEmail`, and `copyright`.
- Change `baseURL` to the final public address of your website, including the ending slash. For a preview, keep the example address.

Keep the quotation marks around text values. Hugo reads this TOML file when it builds the site.

## 4. Replace the logo and favicon

The default files are `static/images/novacore-mark.svg` and `static/images/favicon.svg`. Replace either file with your own image using the same filename. SVG and PNG are suitable. If you want to use other filenames, change `logo` and `favicon` in the `[params]` section of `config/_default/hugo.toml`.

Use a simple square logo for best results. The small header mark is 30 pixels wide; the home-page mark is 52 pixels wide. Keep important artwork near the center.

## 5. Change the brand color

Change the `primaryColor` value in `config/_default/hugo.toml` to a six-digit color such as `'#3156a6'`. Save and refresh the preview to see the new accent color on links, buttons, and active navigation.

## 6. Edit documentation

All demo documentation lives in `content/docs/`. Each Markdown file starts with YAML front matter between two lines containing three dashes:

```yaml
---
title: "A clear page title"
description: "A short sentence describing this page."
weight: 25
---
```

Below the front matter, write normal Markdown: headings, paragraphs, lists, tables, links, and fenced code blocks. Keep one main topic on each page. Use a unique `weight` number to control order within a category; smaller numbers appear first.

## 7. Create a page

The easiest route is to copy `archetypes/docs.md` to a new Markdown file under the category folder you want. Give the file a short lowercase name with hyphens, for example `content/docs/technical/webhooks.md`. Update its title, description, and weight, then write the page below the front matter. The page appears in the sidebar automatically.

To use Hugo's page archetype from the terminal, run:

```text
hugo new content/docs/technical/webhooks.md
```

The new page may be a draft. Set `draft: false` in its front matter when it is ready to publish.

## 8. Delete or rename a page

To remove a page, delete its Markdown file. The sidebar, search index, and previous/next links are rebuilt automatically.

To rename a page, rename its Markdown file and update its title. Hugo uses the file path for the URL, so changing the filename changes the page address. Update links to that page in other Markdown files. If an old public URL must continue to work, add a Hugo alias in the page front matter, for example `aliases: ["/docs/old-address/"]`.

## 9. Add API endpoints

Open `content/docs/api/endpoints.md` and copy an existing endpoint block. Update the HTTP method, path, summary, parameters, and examples:

```markdown
{{</* endpoint method="POST" path="/v1/widgets" summary="Create a widget." */>}}
Required fields: `name`. Response: `201`.

```json
{"name":"Sample widget"}
```

```json
{"data":{"id":"wid_example_01","name":"Sample widget"}}
```
{{</* /endpoint */>}}
```

Supported method badges are GET, POST, PATCH, and DELETE. Add a new endpoint to the API page or create a new Markdown page in `content/docs/api/`. Explain authentication, authorization, request fields, response status, errors, and retry behavior. JSON code blocks have a copy button.

## 10. Add code examples and callouts

Use fenced code blocks with a language name for highlighted examples:

```markdown
\`\`\`bash
curl --get "https://api.example.com/v1/items"
\`\`\`
```

Available callouts are note, tip, warning, and danger:

```markdown
{{</* callout type="warning" title="Before you deploy" */>}}
Verify the environment and access scope first.
{{</* /callout */>}}
```

## 11. Add images

Put image files in `static/images/`. In Markdown, refer to them from the site root:

```markdown
{{</* image src="images/system-overview.png" alt="Description of the diagram" */>}}
```

Use descriptive alt text so readers using screen readers can understand the image. Keep images reasonably small so pages load quickly. You can also use relative page resources by placing an image beside an `index.md` page and linking to its filename.

## 12. Update navigation and create categories

The sidebar is generated from the folders and page front matter in `content/docs/`. Add a page to a category folder and set its `weight` to choose its position. Edit the category's `_index.md` to change the category title, description, and weight.

To create a category, add a folder such as `content/docs/security/` and create `_index.md` inside it with a title, description, and weight. Add Markdown pages to that folder. No template edits are needed. Nested folders can group longer guides. Keep page paths lowercase and use hyphens.

## 13. Change SEO metadata and footer links

Set the public `baseURL` and site `title` in `config/_default/hugo.toml`. Each page's front matter `description` supplies its search and social summary. Change the GitHub and LinkedIn addresses in the `[params.social]` section; leave a value blank to hide that link. The site generates canonical links, Open Graph title and description, robots.txt, and sitemap.xml during a build.

Set `githubURL`, `privacyURL`, `termsURL`, `contactEmail`, `copyright`, and `version` in the same configuration. The GitHub address opens in a new tab. Use a full URL for GitHub; footer page links are local paths.

## 14. Build the production website

From the project folder, run:

```text
hugo --minify
```

Hugo writes the static website to `public/`. Preview the production output locally with `hugo server --environment production` or use a local static file server. Upload the contents of `public/` to your hosting provider. Do not upload your project folder as the public website.

## 15. Deploy the website

### Netlify

1. Create a site from your Git repository in Netlify.
2. Set the build command to `hugo --minify`.
3. Set the publish directory to `public`.
4. Set `baseURL` to your public domain and deploy.

This repository includes `netlify.toml` with the build command and publish directory.

### Cloudflare Pages

1. Create a Pages project connected to your Git repository.
2. Select **Hugo** as the framework, or set build command to `hugo --minify`.
3. Set build output directory to `public`.
4. Add `HUGO_VERSION` as an environment variable matching the Hugo version you use locally, then deploy.

### GitHub Pages

1. In repository Settings → Pages, choose **GitHub Actions** as the build source.
2. Commit and push to the `main` branch.
3. The included workflow builds the site and publishes the `public/` output.
4. For a project site at `username.github.io/repository`, set `baseURL` to that full URL and set `relativeURLs = true` in `config/_default/hugo.toml` if your hosting path requires relative assets.

For any host, preview the deployed site and check a category page, a code copy button, search, and mobile navigation. The template is static: it does not provide a hosted API or collect user accounts.
