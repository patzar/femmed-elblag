import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const html =readFileSync('dist/index.html','utf-8');
const css=readFileSync('dist/style.css','utf-8');
const ids=Array.from(html.matchAll(/ id="([^"]+)"/g), m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
for (const [,u] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
 if (u.startsWith('#')) assert(ids.includes(u.slice(1)),u);
 else if(!u.includes(':'))assert(existsSync('dist/'+u),u);
}
for(const n of [22,21,6,4,9,10,11,5,12,13,17,23,24])assert(existsSync('dist/assets/gabinet-'+n+'.webp'));
assert.equal(html.match(/class="entry"/g).length,41);
assert.equal(html.match(/class="person"/g).length,7);
assert.equal(html.match(/address-id=/g).length,5);
assert.equal(html.match(/saasonly=true#highlight-calendar/g).length,4);
assert(html.includes('lang="pl"') && html.includes('noindex'));
assert(!css.includes('--green'));
console.log('Verified all internal links and assets, 41 price entries, 7 specialists and 9 booking links.');
