import { iaGuides } from './ia.mjs';
import { toolPath, homePath } from '../i18n.mjs';
import { toolsFor } from '../tools/index.mjs';

/**
 * Guía = {slug, title, description, published: 'AAAA-MM-DD', intro: string[],
 *         sections: [{h, p?: string[], ul?: string[], ol?: string[]}], tools: string[] (ids de herramientas relacionadas)}
 * Las guías están solo en español: no declaran alternativa en inglés.
 */
const registry = Object.fromEntries(iaGuides.map((g) => [g.slug, g]));
export const guidesPath = '/guias/';
export const guidePath = (slug) => `/guias/${slug}/`;

export function guidesFor(config) {
  return (config.guides ?? []).map((slug) => {
    if (!registry[slug]) throw new Error(`Guía desconocida: ${slug}`);
    return registry[slug];
  });
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const longDate = (iso) => new Intl.DateTimeFormat('es', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
const countWords = (g) => [...g.intro, ...g.sections.flatMap((s) => [...(s.p ?? []), ...(s.ul ?? []), ...(s.ol ?? [])])]
  .join(' ').split(/\s+/).filter(Boolean).length;
export const readMinutes = (g) => Math.max(1, Math.round(countWords(g) / 200));

/** Lista de guías con el mismo aspecto que la tarifa de herramientas. */
export function guideList(guides) {
  return `<ul class="rates">${guides.map((g) => `<li><a class="rate" href="${guidePath(g.slug)}">
<span class="rate-name">${esc(g.title)}</span>
<p class="rate-desc">${esc(g.description)}</p>
<span class="rate-hint">${readMinutes(g)} min</span></a></li>`).join('\n')}</ul>`;
}

function guideBody(g, config) {
  const related = toolsFor({ tools: g.tools });
  const sections = g.sections.map((s, i) => `<h2>${esc(s.h)}</h2>
${(s.p ?? []).map((p) => `<p>${esc(p)}</p>`).join('\n')}
${s.ul ? `<ul>${s.ul.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${s.ol ? `<ol>${s.ol.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${i === 1 ? '\n<div class="ad-slot" aria-hidden="true"></div>' : ''}`).join('\n');
  return `<article class="guide">
<h1>${esc(g.title)}</h1>
<p class="byline">Publicado el ${longDate(g.published)} · ${readMinutes(g)} min de lectura · ${esc(config.siteName)}</p>
${g.intro.map((p) => `<p>${esc(p)}</p>`).join('\n')}
${sections}
<aside class="related"><h2>Herramientas relacionadas</h2><ul>${related.map((t) => `<li><a href="${toolPath('es', t.slug.es)}">${esc(t.title.es)}</a></li>`).join('')}</ul></aside>
<p><a href="${guidesPath}">Ver todas las guías</a> · <a href="${homePath('es')}">Volver al inicio</a></p>
</article>`;
}

export function pages(config) {
  const guides = guidesFor(config);
  if (!guides.length) return [];
  const out = [{
    key: 'guides', lang: 'es', path: guidesPath, title: `Guías de IA para entender tokens, costos y prompts | ${config.siteName}`,
    description: 'Guías prácticas y sin tecnicismos para usar modelos de lenguaje: tokens, costos de API, prompts y ventana de contexto.',
    body: `<h1>Guías de IA</h1><p class="hero-sub">Explicaciones claras, con ejemplos resueltos, para trabajar con modelos de lenguaje sin pagar de más.</p>${guideList(guides)}`,
  }];
  for (const g of guides) {
    out.push({
      key: 'guide-' + g.slug, lang: 'es', path: guidePath(g.slug), title: `${g.title} | ${config.siteName}`, description: g.description,
      body: guideBody(g, config),
      jsonld: [{
        '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, inLanguage: 'es',
        datePublished: g.published, dateModified: g.published, mainEntityOfPage: config.domain + guidePath(g.slug),
        author: { '@type': 'Organization', name: config.siteName }, publisher: { '@type': 'Organization', name: config.siteName },
      }],
    });
  }
  return out;
}
