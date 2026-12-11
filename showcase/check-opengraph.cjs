// Social and search metadata is owned by blog/authority (contract.cjs + build.cjs); blog/scripts/opengraph.js
// is intentionally empty so there is one metadata owner. Exercise that owner without a build or network calls.
// Run after `npm ci` in blog/: node --test showcase/check-opengraph.cjs
const assert = require('node:assert/strict');
const test = require('node:test');
const c = require('../blog/authority/contract.cjs');
const map = {aliases: {}};
const source = data => ({key: 'test-post', source: '/x/test-post.md', body: 'Body', data: {date: '2026-01-01', title: 'Plain title', ...data}});
const body = '<p>Intro paragraph that is long enough to be used as a summary for readers and for search snippets everywhere.</p>';
test('explicit descriptions win and are carried into the article schema', () => {
 const out = c.normalize(source({title: 'A "quoted" <title>', description: 'Readable & useful'}), body, map);
 assert.equal(out.description, 'Readable & useful');
 assert.equal(out.schema.description, 'Readable & useful');
 assert.equal(out.schema.headline, 'A "quoted" <title>');
 assert.equal(c.esc(out.title), 'A &quot;quoted&quot; &lt;title&gt;');
});
test('missing descriptions fall back to excerpt, then body prose, never the bare title', () => {
 assert.equal(c.normalize(source({excerpt: 'An **excerpt** line.'}), body, map).description, 'An excerpt line.');
 const derived = c.normalize(source({}), body, map).description;
 assert.ok(derived.startsWith('Intro paragraph'));
 assert.ok(c.summarize('<p>' + 'word '.repeat(80) + '</p>').length <= 160);
});
test('GitHub artwork is normalized and relative covers resolve against the publication URL', () => {
 assert.equal(c.localAsset('https://github.com/example/site/blob/main/art/hero.png?raw=true'), 'https://raw.githubusercontent.com/example/site/main/art/hero.png');
 assert.equal(c.normalize(source({cover: '/media/hero.webp'}), body, map).schema.image, c.base + '/media/hero.webp');
});
test('a dedicated og_image is used only when there is no cover', () => {
 assert.equal(c.normalize(source({og_image: '/og/card.png'}), body, map).schema.image, c.base + '/og/card.png');
 assert.equal(c.normalize(source({cover: '/media/hero.png', og_image: '/og/card.png'}), body, map).schema.image, c.base + '/media/hero.png');
 assert.equal(c.normalize(source({}), body, map).schema.image, undefined);
});
