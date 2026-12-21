const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const cheerio=require('cheerio');const c=require('../authority/contract.cjs');
const root=path.resolve(__dirname,'../public');const read=p=>fs.readFileSync(path.join(root,p),'utf8');const map=JSON.parse(read('authority-map.json'));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const html=walk(root).filter(f=>f.endsWith('.html')).map(f=>path.relative(root,f));
test('every HTML response has exactly one title, canonical, description, robots and social card',()=>{
 for(const f of html){const $=cheerio.load(read(f));
  for(const sel of ['title','link[rel="canonical"]','meta[name="description"]','meta[name="robots"]','meta[property="og:title"]','meta[property="og:image"]','meta[name="twitter:card"]','meta[name="twitter:image"]'])assert.equal($(sel).length,1,f+' '+sel);
  const canonical=$('link[rel="canonical"]').attr('href');assert.ok(canonical.startsWith(c.base+'/')&&!canonical.includes('www.'),f+' '+canonical);
  assert.ok($('meta[name="description"]').attr('content').trim(),f);
 }
});
test('article descriptions are real summaries, never the bare title, and articles carry Open Graph article times',()=>{
 for(const item of map.articles){assert.notEqual(item.description,item.title,item.key);assert.ok(item.description.length>=40,item.key);
  const $=cheerio.load(read(item.path.slice(1)+'/index.html'));assert.equal($('meta[name="description"]').attr('content'),item.description);
  assert.equal($('meta[property="article:published_time"]').attr('content'),item.published);assert.equal($('meta[property="article:modified_time"]').attr('content'),item.updated);}
});
test('homepage declares the site and publisher; listing pages are CollectionPages',()=>{
 const home=JSON.parse(cheerio.load(read('index.html'))('#sentinel-schema').text());const types=home['@graph'].map(n=>n['@type']);assert.deepEqual(types.sort(),['Organization','WebSite']);
 for(const f of ['archives/index.html','topics/ai-models/index.html'])assert.equal(JSON.parse(cheerio.load(read(f))('#sentinel-schema').text())['@type'],'CollectionPage',f);
});
test('app-only shells (pagination, tags, search) are titled, self-canonical and noindex',()=>{
 for(const [f,route] of [['page/2/index.html','/page/2'],['tags/index.html','/tags'],['tags/search/index.html','/tags/search']]){if(!fs.existsSync(path.join(root,f)))continue;const $=cheerio.load(read(f));
  assert.equal($('meta[name="robots"]').attr('content'),c.robots.noindex,f);assert.equal($('link[rel="canonical"]').attr('href'),c.base+route,f);assert.ok($('title').text().endsWith('Protocol Sentinel'),f);assert.equal($('#app').length,1,f);}
});
