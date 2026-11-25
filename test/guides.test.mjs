import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../build.mjs';
import { guidesFor } from '../src/guides/index.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ia = JSON.parse(await readFile(join(root, 'sites', 'ia.json'), 'utf8'));
const words = (html) => html.match(/<main>([\s\S]*)<\/main>/)[1]
  .replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

test('el sitio ia declara guías y todas existen en el registro', () => {
  assert.ok(ia.guides.length >= 7, 'se esperan al menos 7 guías');
  assert.equal(guidesFor(ia).length, ia.guides.length);
});

test('cada guía tiene 800+ palabras, JSON-LD Article, fecha y enlaza a una herramienta', async () => {
  const out = await mkdtemp(join(tmpdir(), 'site-'));
  await build(ia, out);
  for (const g of guidesFor(ia)) {
    const html = await readFile(join(out, 'guias', g.slug, 'index.html'), 'utf8');
    assert.match(html, /<h1>/, g.slug);
    assert.ok(words(html) >= 800, `${g.slug}: ${words(html)} palabras`);
    assert.match(html, /"@type":"Article"/, g.slug);
    assert.match(html, /datePublished":"2026-11-25"/, g.slug);
    assert.match(html, /href="\/herramientas\/[a-z-]+\/"/, `${g.slug} debe enlazar a una herramienta`);
    assert.ok((html.match(/<h2>/g) ?? []).length >= 4, `${g.slug}: pocas secciones`);
  }
});

test('el índice de guías, el sitemap, la home y la navegación las incluyen', async () => {
  const out = await mkdtemp(join(tmpdir(), 'site-'));
  await build(ia, out);
  const index = await readFile(join(out, 'guias/index.html'), 'utf8');
  const home = await readFile(join(out, 'index.html'), 'utf8');
  const xml = await readFile(join(out, 'sitemap.xml'), 'utf8');
  assert.ok(home.includes('href="/guias/"'), 'enlace en la navegación');
  for (const g of guidesFor(ia)) {
    assert.ok(index.includes(`href="/guias/${g.slug}/"`), g.slug);
    assert.ok(home.includes(`href="/guias/${g.slug}/"`), `home ${g.slug}`);
    assert.ok(xml.includes(`${ia.domain}/guias/${g.slug}/`), `sitemap ${g.slug}`);
  }
  const en = await readFile(join(out, 'en/index.html'), 'utf8');
  assert.ok(!en.includes('/guias/'), 'la versión en inglés no enlaza a guías que no existen en inglés');
});

test('las guías en español no declaran alternativa en inglés inexistente', async () => {
  const out = await mkdtemp(join(tmpdir(), 'site-'));
  await build(ia, out);
  const g = guidesFor(ia)[0];
  const html = await readFile(join(out, 'guias', g.slug, 'index.html'), 'utf8');
  assert.ok(!html.includes('hreflang="en"'));
  await assert.rejects(access(join(out, 'en', 'guides')));
});

test('los sitios sin guías no generan la sección', async () => {
  const out = await mkdtemp(join(tmpdir(), 'site-'));
  const fin = JSON.parse(await readFile(join(root, 'sites', 'finanzas.json'), 'utf8'));
  await build(fin, out);
  await assert.rejects(access(join(out, 'guias')));
  assert.ok(!(await readFile(join(out, 'index.html'), 'utf8')).includes('/guias/'));
});

test('una guía desconocida en config hace fallar el build', async () => {
  const out = await mkdtemp(join(tmpdir(), 'site-'));
  await assert.rejects(build({ ...ia, guides: ['no-existe'] }, out), /desconocida/);
});
