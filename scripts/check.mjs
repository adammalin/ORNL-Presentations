import assert from 'node:assert/strict';import {readFile,stat} from 'node:fs/promises';
const html=await readFile('dist/index.html','utf8');const data=JSON.parse(await readFile('content/site.json','utf8'));
assert(html.includes(data.installUrl.replaceAll('&','&amp;')),'Preferred install link missing');
assert(!html.includes('Team-App-Library')&&!html.includes('All tools')&&!html.includes('/resources/'),'Catalog navigation leaked into site');
assert(!/\{\{/.test(html),'Unresolved template token');
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size,'Duplicate IDs');
for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),'Broken section link '+m[1]);
for(const m of html.matchAll(/(?:src|href)="((?:assets\/|styles\.css|site\.js)[^"]*)"/g))assert((await stat('dist/'+m[1])).isFile(),'Missing asset '+m[1]);
assert.equal((html.match(/data-task-panel=/g)||[]).length,4);assert.equal((html.match(/class="tutorial-card"/g)||[]).length,5);
assert.equal((html.match(/<video /g)||[]).length,data.tutorials.filter(t=>t.videoSrc).length);
assert.equal((html.match(/Video planned/g)||[]).length,data.tutorials.filter(t=>!t.videoSrc).length);
assert(!html.includes('0.6.18'),'Stale source version copied');
const css=await readFile('dist/styles.css','utf8');assert(!/border-radius\s*:\s*(?!0(?:px)?\b)/.test(css),'Rounded brand container');
console.log('Verified install link, standalone scope, anchors/assets, four task guides, five truthful tutorial slots and brand geometry.');

assert(html.includes('href="#test-results"'),'Results navigation missing');
for(const example of data.benchmark.examples){
 assert(html.includes(`href="${example.image}"`)&&html.includes(`src="${example.image}"`),'Missing linked example output');
 const jpg=await readFile('dist/'+example.image);
 assert.equal(jpg.readUInt16BE(0),0xffd8,'Example output is not a JPEG');
}
assert.equal(data.benchmark.examples.length,2,'Expected both matched outputs');
