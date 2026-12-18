const fs = require('node:fs');
const assert = require('node:assert/strict');
const { projects, services } = require('./content');
const read = file => fs.readFileSync(file, 'utf8');
const origin = 'https://coderneural.com.ar';
const routes = ['/', '/politica-de-privacidad.html', '/proyectos/', '/servicios/',
  ...projects.map(p => '/proyectos/' + p.slug + '/'),
  ...services.map(s => '/servicios/' + s.slug + '/')];
const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
assert.equal(read('CNAME').trim(), new URL(origin).hostname);
assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).sort(),
  routes.map(url => origin + url).sort());
for (const p of projects) {
  assert(p.services.length && p.services.every(slug => services.some(s => s.slug === slug)), p.name);
}
const asset = url => assert(fs.existsSync('.' + decodeURI(url)), url);
for (const icon of JSON.parse(read('manifest.json')).icons) asset('/' + icon.src.replace(/^\//, ''));
const pages = new Map([...routes, '/404.html'].map(url =>
  [url, read('.' + url + (url.endsWith('/') ? 'index.html' : ''))]));
const edges = new Map();
const titles = new Set(), descriptions = new Set();
for (const [url, html] of pages) {
  edges.set(url, []);
  assert(!/coderneural\.com(?!\.ar)|\.ar\.ar|\{\{/.test(html), url);
  assert(html.includes('lang="es-AR"'), url);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  let level = 0;
  for (const [, n] of html.matchAll(/<h(\d)\b/g)) {
    assert(+n <= level + 1, url);
    level = +n;
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    for (const key of ['width', 'height', 'alt']) assert(img.includes(key + '="'), img);
  }
  for (const [, srcset] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const item of srcset.split(',')) asset(item.trim().split(/\s/)[0]);
  }
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (href.startsWith('https://wa.me/')) {
      const u = new URL(href);
      assert.equal(u.pathname, '/5493764983924');
      assert(u.searchParams.get('text'));
    }
    if (/^(https:|mailto:)/.test(href)) continue;
    const [target, hash] = href.split('#');
    const route = target || url;
    if (!pages.has(route)) {
      assert(!route.endsWith('/') && !route.endsWith('.html'), route);
      asset(route);
    } else {
      edges.get(url).push(route);
      if (hash) assert(pages.get(route).includes('id="' + hash + '"'), href);
    }
  }
  if (url === '/404.html') {
    assert(html.includes('noindex') && !html.includes('rel="canonical"'));
    continue;
  }
  const meta = key => {
    const value = html.match(new RegExp(`(?:property|name)="${key}" content="([^"]+)"`))?.[1];
    assert(value, url + ' ' + key);
    return value;
  };
  assert.equal(html.match(/<title>/g)?.length, 1, url);
  assert.equal(html.match(/name="description"/g)?.length, 1, url);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, url);
  const title = html.match(/<title>(.+)<\/title>/)[1];
  titles.add(title);
  descriptions.add(meta('description'));
  assert(html.includes(`rel="canonical" href="${origin}${url}"`));
  assert.equal(meta('og:url'), origin + url);
  for (const platform of ['og', 'twitter']) {
    assert.equal(meta(platform + ':title'), title);
    assert.equal(meta(platform + ':description'), meta('description'));
    const image = new URL(meta(platform + ':image'));
    assert.equal(image.origin, origin);
    asset(image.pathname);
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])['@graph'];
  assert(graph.some(x => x['@type'] === 'WebPage' && x.url === origin + url));
  if (url !== '/') assert.equal(graph.find(x => x['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, origin + url);
}
const reachable = new Set(['/']);
for (const url of reachable) for (const next of edges.get(url)) reachable.add(next);
assert.deepEqual(reachable, new Set(routes));
assert.equal(titles.size, routes.length);
assert.equal(descriptions.size, routes.length);
console.log(routes.length + ' páginas indexables y 404 verificadas.');
