import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const products = JSON.parse(await readFile(new URL('../data/products.json', import.meta.url), 'utf8'));
const languages = ['en', 'it', 'fr', 'pt', 'es', 'de', 'nl', 'zh', 'ja', 'ru', 'fil', 'sv'];
const base = new URL(process.argv[2] || 'http://127.0.0.1:3000');

async function check(route, status = 200) {
  const response = await fetch(new URL(route, base), {redirect: 'manual', signal: AbortSignal.timeout(15000)});
  assert.equal(response.status, status, route);
  return response;
}

let verified = 0;
for (const code of languages) {
  const prefix = code === 'en' ? '' : '/' + code;
  for (const product of products) {
    const file = new URL('../out' + prefix + '/products/' + product.slug + '.html', import.meta.url);
    const html = await readFile(file, 'utf8');
    assert.ok(html.includes('<html lang="' + code + '"'), file.pathname);
    assert.ok(html.includes('rel="canonical"'), file.pathname);
    assert.ok(html.includes('demo-notice'), file.pathname);
    assert.ok(!html.includes('http://localhost'), file.pathname);
    verified++;
  }
  for (const route of ['', '/shop', '/contact', '/enquiry', '/how-to-order', '/products/' + products[0].slug]) {
    const res = await check(prefix + route || '/');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    const html = await res.text();
    assert.ok(html.includes('<html lang="' + code + '"'), code + route);
    if (route === '/shop') assert.equal((html.match(/aria-labelledby="piece-\d+-name"/g) || []).length, Math.min(24, products.length));
  }
  const payload = await check(prefix + '/shop.txt');
  assert.ok(!(await payload.text()).includes('NEXT_HTTP_ERROR_FALLBACK;404'));
}
const redirect = await check('/en/shop?collection=purr-in-one-hue', 308);
assert.equal(new URL(redirect.headers.get('location'), base).href, new URL('/shop?collection=purr-in-one-hue', base).href);
for (const route of ['/products/unknown-piece', '/zz', '/api/missing', '/_headers']) await check(route, 404);
const image = products[0].images[0];
for (const src of [image.src, image.card.src]) {
  const res = await check(src);
  assert.ok(res.headers.get('content-type')?.startsWith('image/'));
  assert.ok(res.headers.get('cache-control')?.includes('immutable'));
  await res.body?.cancel();
}
assert.match(await (await check('/robots.txt')).text(), /Disallow: \/\s*$/i);
assert.ok((await (await check('/sitemap.xml')).text()).includes('/it/products/' + products[0].slug));
console.log(verified, 'localized product documents and', languages.length, 'language routes checked.');
