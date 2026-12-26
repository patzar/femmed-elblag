import assert from 'node:assert/strict';
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {resolve, sep} from 'node:path';
const html=readFileSync('dist/index.html','utf-8');
const css=readFileSync('dist/style.css','utf-8');
const root=resolve('dist');
const origin='https://femmed.invalid';
const idsFor=source=>Array.from(source.matchAll(/\sid\s*=\s*(["'])(.*?)\1/g), m=>m[2]);

// Validate URLs relative to each HTML page, including cross-page anchors.
// Query strings and fragments are not part of a filesystem path.
for (const page of readdirSync(root,{recursive:true}).filter(name=>/\.html?$/i.test(name))) {
  const pagePath=resolve(root,page);
  if (!statSync(pagePath).isFile()) continue;
  const source=readFileSync(pagePath,'utf-8');
  const ids=idsFor(source);
  assert.equal(ids.length,new Set(ids).size,page+': duplicate IDs');
  const base=new URL(page.split(sep).map(encodeURIComponent).join('/'),origin+'/');
  for (const [, , u] of source.matchAll(/\s(?:src|href)\s*=\s*(["'])(.*?)\1/g)) {
    const url=new URL(u,base);
    if (url.origin!==origin) continue;
    const pathname=decodeURIComponent(url.pathname);
    const file=resolve(root,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
    assert(file.startsWith(root+sep) && existsSync(file) && statSync(file).isFile(),page+': '+u+' (missing file)');
    if (url.hash && /\.html?$/i.test(file)) {
      const targetIds=file===pagePath?ids:idsFor(readFileSync(file,'utf-8'));
      assert(targetIds.includes(decodeURIComponent(url.hash.slice(1))),page+': '+u+' (missing anchor)');
    }
  }
}
for(const n of [22,21,6,4,9,10,11,5,12,13,17,23,24])assert(existsSync('dist/assets/gabinet-'+n+'.webp'));
assert.equal(html.match(/class="entry"/g).length,41);
assert.equal(html.match(/class="person"/g).length,7);
assert.equal(html.match(/address-id=/g).length,5);
assert.equal(html.match(/saasonly=true#highlight-calendar/g).length,4);
assert(html.includes('lang="pl"') && html.includes('noindex'));
assert(!css.includes('--green'));
console.log('Verified all internal links and assets, 41 price entries, 7 specialists and 9 booking links.');
