const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const cheerio=require('cheerio');
const pub=path.resolve(__dirname,'../public');
test('homepage discovery list stays in HTML for crawlers but is hidden from JS visitors while Aurora boots',()=>{
 const $=cheerio.load(fs.readFileSync(path.join(pub,'index.html'),'utf8'));
 assert.equal($('#sentinel-discovery li').length>0,true,'crawler/no-JS list must still ship');
 const gate=$('head script#sentinel-discovery-gate').text();
 assert.match(gate,/classList\.add\('sentinel-js'\)/);
 assert.match(gate,/sentinel-fallback/,'must reveal the list if Aurora never renders');
 const css=fs.readFileSync(path.join(pub,'authority/reader.css'),'utf8');
 assert.ok(css.includes('html.sentinel-js:not(.sentinel-fallback) #sentinel-discovery{display:none!important}'));
});
