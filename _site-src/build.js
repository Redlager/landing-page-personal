const fs = require('node:fs');
const path = require('node:path');
const { projects, services, overview } = require('./content');
const origin = 'https://coderneural.com.ar';
const template = name => fs.readFileSync(path.join(__dirname, name + '.html'), 'utf8').trim();
const esc = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const whatsapp = message => 'https://wa.me/5493764983924?text=' + encodeURIComponent(message);
const contact = whatsapp('Hola, quisiera saber más sobre los servicios de CoderNeural.');
const home = {
  url: '/', name: 'Inicio', title: 'Desarrollo de software e IA en Posadas, Misiones | CoderNeural',
  description: 'Desde Posadas, Misiones, desarrollamos sitios web, aplicaciones, APIs y asistentes con inteligencia artificial para pymes y empresas de Argentina.'
};
const portfolio = {
  url: '/proyectos/', name: 'Proyectos', title: 'Proyectos de software, desarrollo web e IA | CoderNeural',
  h1: 'Proyectos de CoderNeural',
  description: 'Explorá los proyectos de CoderNeural, desde la agenda Planuki y la herramienta para Android PocketTune hasta el bot de WhatsApp y el sitio de S&V Abogadas.'
};
overview.url = '/servicios/';
for (const [parent, children] of [[portfolio, projects], [overview, services]]) {
  for (const item of children) {
    item.parent = parent;
    item.url = parent.url + item.slug + '/';
  }
}

const links = [home, overview, portfolio, { url: '/#sobre-mi', name: 'Quiénes somos' },
  { url: '/#stack', name: 'Tecnologías' }, { url: '/#contacto', name: 'Contacto' }]
  .map(p => `<a class="nav-link" href="${p.url}">${esc(p.name)}</a>`).join('\n          ');

function metadata(p, crumbs) {
  if (p.error) return '<title>Página no encontrada | CoderNeural</title>\n    <meta name="robots" content="noindex" />';
  const url = origin + p.url;
  const image = origin + '/assets/' + (p.image || 'coderneural.webp');
  const title = esc(p.title);
  const description = esc(p.description);
  const org = { '@id': origin + '/#organization' };
  const site = { '@id': origin + '/#website' };
  const page = { '@type': 'WebPage', '@id': url + '#webpage', url, name: p.title,
    description: p.description, inLanguage: 'es-AR', isPartOf: site, image };
  const graph = [
    { ...org, '@type': 'Organization', name: 'CoderNeural', url: origin + '/',
      logo: origin + '/assets/marca.webp',
      email: 'contacto@coderneural.com.ar', telephone: '+5493764983924',
      location: { '@type': 'Place', name: 'Posadas, Misiones, Argentina' } },
    { ...site, '@type': 'WebSite', name: 'CoderNeural', url: origin + '/', publisher: org, inLanguage: 'es-AR' },
    page
  ];
  if (crumbs.length) {
    page.breadcrumb = { '@id': url + '#breadcrumb' };
    graph.push({ ...page.breadcrumb, '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: origin + c.url })) });
  }
  if (p.parent) {
    const service = p.parent === overview;
    page.mainEntity = { '@id': url + (service ? '#service' : '#work') };
    graph.push({ ...page.mainEntity, name: p.name, description: p.description, url,
      ...(service ? { '@type': 'Service', provider: org, areaServed: 'Argentina' }
        : { '@type': 'CreativeWork', creator: org, image }) });
  }
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="CoderNeural" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${esc(p.alt || 'CoderNeural')}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${esc(p.alt || 'CoderNeural')}" />
    <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replaceAll('<', '\\u003c')}
    </script>`;
}

const urls = [];
function render(p, body) {
  const crumbs = p === home ? [] : [home, p.parent, p].filter(Boolean);
  const trail = crumbs.map(c => c === p ? `<span aria-current="page">${esc(c.name)}</span>` :
    `<a class="more" href="${c.url}">${c.name}</a>`).join(' <span aria-hidden="true">/</span> ');
  const content = trail ? `<div class="max-w-5xl mx-auto px-6 md:px-8 pt-8 pb-20">
      <nav aria-label="Migas de pan" class="text-sm mb-10 text-white/80">${trail}</nav>
      ${body}
    </div>` : body;
  const html = `<!DOCTYPE html>
<html lang="es-AR">
  <head>
    ${template('head')}
    ${metadata(p, crumbs)}
  </head>
  <body class="bg-gray-900 text-white antialiased pt-16">
    ${template('header')}
    <main>
      ${content}
    </main>
    ${template('footer')}
    <script src="/script.js"></script>
  </body>
</html>
`.replace('{{float}}', p === home ? 'flex' : 'hidden xl:flex').replaceAll('{{links}}', links).replaceAll('{{whatsapp}}', contact);
  const file = '.' + p.url + (p.url.endsWith('/') ? 'index.html' : '');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!p.error) urls.push(origin + p.url);
}

const intro = p => `<header class="max-w-3xl mb-10 fade-in">
  <p class="uppercase tracking-widest text-sm text-pink-300 mb-3">${p.category || p.name}</p>
  <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-5">${esc(p.h1)}</h1>
  <p class="text-lg leading-relaxed text-white/80">${esc(p.description)}</p>
</header>`;
const section = (heading, html) => `<section class="mt-12 fade-in">
  <h2 class="section-title mb-4">${heading}</h2>
  ${html}
</section>`;
const paragraph = text => `<p class="card-text leading-relaxed max-w-3xl">${esc(text)}</p>`;
const list = items => `<ul class="list-disc pl-5 space-y-3 marker:text-pink-400 card-text">${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const related = (title, items) => section(title, `<div class="flex flex-wrap gap-5">${items.map(x =>
  `<a class="more" href="${x.url}">${esc(x.name)} →</a>`).join('')}</div>`);
const cta = (label, message) => `<div class="mt-14"><a class="btn-primary" href="${whatsapp(message)}"><i aria-hidden="true" class="fa-brands fa-whatsapp mr-2"></i>${label}</a></div>`;
const tags = p => `<div class="flex gap-2 flex-wrap my-3">${p.tech.map(t =>
  `<span class="rounded-full bg-white/10 text-sm py-1 px-3">${esc(t)}</span>`).join('')}</div>`;
const external = p => p.action ? `<a class="more" target="_blank" rel="noopener noreferrer" href="${esc(p.external || contact)}">${esc(p.action)} ↗</a>` : '';
const picture = (p, lazy) => `<img src="/assets/${p.image}" width="1200" height="630" alt="${esc(p.alt)}"
  class="w-full rounded-lg object-cover ${lazy ? 'aspect-[1200/630] mb-4' : 'max-w-3xl mb-5'}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} />`;

function cards(heading, lazy) {
  return `<div class="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
    ${projects.map((p, i) => `<article class="card flex flex-col fade-in">
      ${picture(p, lazy || i > 1)}
      <${heading} class="card-title">${esc(p.name)}</${heading}>
      ${tags(p)}
      <p class="card-text mb-5">${esc(p.summary)}</p>
      <div class="flex flex-wrap items-center gap-4 mt-auto">
        <a class="btn-secondary" aria-label="Ver proyecto de ${esc(p.name)}" href="${p.url}">Ver proyecto</a>
${external(p)}
      </div>
    </article>`).join('\n')}
  </div>`;
}

render(home, template('home').replace('{{projects}}', cards('h3', true)));
render(portfolio, intro(portfolio) + cards('h2', false));
for (const p of projects) {
  render(p, intro(p) + picture(p, false) + external(p)
    + section('Contexto', paragraph(p.context))
    + section('El problema', paragraph(p.problem))
    + section('La solución', paragraph(p.solution))
    + section('Funcionalidades principales', list(p.features))
    + section('Tecnologías utilizadas', tags(p) + (p.stack ? list(p.stack) : ''))
    + section('Resultado', paragraph(p.result))
    + related('Servicios relacionados', services.filter(s => p.services.includes(s.slug)))
    + related('Otros proyectos', projects.filter(x => x !== p))
    + cta('Quiero desarrollar algo similar', 'Hola, me interesa desarrollar algo similar a ' + p.name + '.'));
}

const catalog = `<div class="grid md:grid-cols-3 gap-5">${services.map(s =>
  `<article class="card"><h3 class="card-title mb-3"><a class="more" href="${s.url}">${s.name} →</a></h3>${paragraph(s.description)}</article>`).join('')}</div>`;
for (const s of [overview, ...services]) {
  render(s, intro(s) + section('Qué problema resolvemos', paragraph(s.problem))
    + (s === overview ? section('Elegí un servicio', catalog) : section('Qué incluye el servicio', list(s.items)))
    + section('Un ejemplo de uso', paragraph(s.use))
    + section('Cómo trabajamos', paragraph(s.method))
    + section('Tecnologías', paragraph(s.tech))
    + related('Proyectos relacionados', projects.filter(p => s === overview || p.services.includes(s.slug)))
    + section('Preguntas frecuentes', s.faq.map(([q, a]) =>
      `<details class="border-b border-white/10 py-4"><summary class="cursor-pointer font-semibold mb-2">${q}</summary>${paragraph(a)}</details>`).join(''))
    + (s === overview ? '' : related('Otros servicios', services.filter(x => x !== s)))
    + cta('Consultar por WhatsApp', 'Hola, quisiera consultar por ' + s.name.toLowerCase() + '.'));
}
render({ url: '/politica-de-privacidad.html', name: 'Privacidad', title: 'Política de privacidad | CoderNeural',
  description: 'Conocé qué datos de navegación recoge CoderNeural, para qué usamos Google Analytics y Microsoft Clarity y cómo contactarnos por consultas de privacidad.' }, template('privacy'));
render({ url: '/404.html', error: true, name: 'Error 404' },
  `<h1 class="text-4xl font-extrabold mb-5"><span class="text-pink-400">404</span> · No encontramos esa página</h1>
  <p class="card-text">Puede que el enlace haya cambiado. Podés seguir explorando desde acá.</p>
  <div class="flex flex-wrap gap-4 mt-8"><a class="btn-primary" href="/">Volver al inicio</a><a class="btn-secondary" href="/proyectos/">Explorar proyectos</a></div>`);
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);
