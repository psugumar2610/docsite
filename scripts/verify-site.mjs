import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public');
const walk = async dir => (await Promise.all((await readdir(dir, { withFileTypes: true })).map(async entry => {
  const target = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(target) : [target];
}))).flat();
const files = await walk(output);
const htmlFiles = files.filter(file => file.endsWith('.html'));
const html = new Map(await Promise.all(htmlFiles.map(async file => [file, await readFile(file, 'utf8')])));
const homeBody = html.get(path.join(output, 'index.html'));
const canonicalMatch = homeBody.match(/rel=canonical href=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/);
const basePath = new URL(canonicalMatch?.[1] ?? canonicalMatch?.[2] ?? canonicalMatch?.[3] ?? 'https://local.test/').pathname;
const resolveLink = (source, href) => {
  if (href.startsWith('#')) return { target: source, hash: decodeURIComponent(href.slice(1)) };
  const parsed = new URL(href, 'https://local.test');
  if (parsed.origin !== 'https://local.test') return null;
  const outputPath = basePath !== '/' && decodeURIComponent(parsed.pathname).startsWith(basePath)
    ? decodeURIComponent(parsed.pathname).slice(basePath.length - 1)
    : decodeURIComponent(parsed.pathname);
  let target = outputPath.startsWith('/')
    ? path.resolve(output, `.${outputPath}`)
    : path.resolve(path.dirname(source), outputPath);
  if (!parsed.pathname) target = source;
  else if (outputPath.endsWith('/')) target = path.join(target, 'index.html');
  return { target, hash: parsed.hash.slice(1) };
};

let checkedLinks = 0;
for (const [source, body] of html) {
  assert.match(body, /<title(?:\s|>)/, `Page title missing in ${path.relative(output, source)}`);
  assert.match(body, /name=description|name="description"/, `SEO description missing in ${path.relative(output, source)}`);
  assert.match(body, /rel=canonical|rel="canonical"/, `Canonical URL missing in ${path.relative(output, source)}`);
  for (const match of body.matchAll(/\b(?:href|src)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)) {
    const href = (match[1] ?? match[2] ?? match[3]).replaceAll('&amp;', '&');
    if (/^(mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    const resolved = resolveLink(source, href);
    if (!resolved) continue;
    assert.ok(resolved.target.startsWith(output), `Link escapes output in ${source}: ${href}`);
    assert.ok(files.includes(resolved.target), `Broken local link in ${path.relative(output, source)}: ${href}`);
    if (resolved.hash && resolved.target.endsWith('.html')) {
      const targetBody = html.get(resolved.target) ?? await readFile(resolved.target, 'utf8');
      const escapedHash = resolved.hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.match(targetBody, new RegExp(`(?:id|name)=(?:"${escapedHash}"|'${escapedHash}'|${escapedHash}(?=[\\s>]))`), `Missing anchor in ${href}`);
    }
    checkedLinks++;
  }
}

const index = JSON.parse(await readFile(path.join(output, 'index.json'), 'utf8'));
assert.ok(index.pages.length >= 30, `Expected 30+ indexed docs pages, got ${index.pages.length}`);
for (const section of ['Business & IT KT', 'NovaCore REST API', 'Technical Documentation']) {
  assert.ok(index.pages.some(page => page.section === section), `Search index missing ${section}`);
}
assert.ok(index.pages.every(page => page.title && page.description && page.url && page.content), 'Search records need title, description, URL, and content');

const endpoints = html.get(path.join(output, 'docs', 'api', 'endpoints', 'index.html'));
assert.ok(endpoints, 'API endpoint reference page was not generated');
assert.equal((endpoints.match(/class="method-badge/g) ?? []).length, 8, 'Expected eight rendered API endpoints');
assert.ok(endpoints.includes('productId') && endpoints.includes('prd_demo_team'), 'Expected formatted JSON request examples');
assert.ok(files.includes(path.join(output, 'sitemap.xml')), 'Sitemap missing');
assert.ok(files.includes(path.join(output, 'robots.txt')), 'robots.txt missing');

const js = await readFile(path.join(root, 'static', 'js', 'site.js'), 'utf8');
const css = await readFile(path.join(root, 'static', 'css', 'site.css'), 'utf8');
for (const feature of ['novadocs-theme', 'showModal', 'navigator.clipboard', 'reading-progress', 'IntersectionObserver']) assert.ok(js.includes(feature), `Client feature missing: ${feature}`);
for (const feature of ['@media(max-width:720px)', 'prefers-reduced-motion', '.sidebar.is-open']) assert.ok(css.includes(feature), `Responsive/accessibility style missing: ${feature}`);

console.log(`Verified ${htmlFiles.length} HTML pages, ${checkedLinks} local links, ${index.pages.length} search records, eight API endpoints, sitemap, and client feature hooks.`);
