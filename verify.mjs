import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {contacts,services} from './content.mjs';
import app from './dist/app.js';
let count=0;
for(const lang of ['ru','kk']){
  const html = readFileSync(lang==='ru'?'dist/index.html':'dist/kk/index.html','utf-8');
  const config = JSON.parse(html.match(/id="config">([^<]+)<\/script>/)[1]);
  const business = JSON.parse(html.match(/application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(business.name,'ALLRISE');
  assert.equal(business.telephone,'+77760011306');
  assert.equal(business.hasMap,'https://2gis.kz/astana/firm/70000001120927620');
  assert.equal(config.number,contacts.number);
  assert.equal(business.hasOfferCatalog.itemListElement.length,6);
  assert(html.includes('lang="'+lang+'"'));
  assert.equal(html.match(/<h1 /g).length,1);
  assert.equal(html.match(/class="service"/g).length,6);
  assert.equal(html.match(/class="hotspot"/g).length,4);
  assert(!html.match(/undefined|NaN|\$\{/));
  const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(id),id);
  const base=pathToFileURL(resolve(lang==='ru'?'dist/index.html':'dist/kk/index.html'));
  for(const [,attr,paths] of html.matchAll(/(src|href|srcset)="((?:\.\.?\/)[^"]*)"/g)){
    const links=attr==='srcset'?paths.split(', ').map(x=>x.split(' ')[0]):[paths];
    for(const path of links) assert(existsSync(fileURLToPath(new URL(path,base))),path);
  }
  for(const [,path] of html.matchAll(/href="(https:\/\/wa.me\/[^"]+)"/g)){
    const target = new URL(path);
    assert.equal(target.pathname,'/77760011306');
    assert(target.searchParams.get('text').includes('ALLRISE'));
  }
  const card=html.match(/property="og:image" content="([^"]+)"/)[1];
  assert(existsSync('dist'+new URL(card).pathname));
  assert.equal(Object.keys(config.items).length,services.length);
  for(const s of services) {
    const item=config.items[s.key];
    assert.equal(item.name,s[lang].name);
    assert(existsSync('dist/assets/'+s.key+'.webp'));
    for(let mask=0;mask<16;mask++) {
      const chosen = item.options.filter((_,i)=>mask & 1<<i);
      const text=' Тест • Астана — Wi-Fi & CRM + 100%? #5 🔵\nӘліпби Ғ Қ Ң Ұ Ү Һ І ';
      const url=new URL(app.prepareLink(config,item.name,chosen,text));
      assert.equal(url.origin,'https://wa.me');
      assert.equal(url.pathname,'/77760011306');
      assert.deepEqual([...url.searchParams.keys()],['text']);
      const received=url.searchParams.get('text');
      assert(received.includes(item.name));
      assert(received.endsWith(text.trim()));
      for(const name of chosen) assert(received.includes('• '+name));
      count++;
    }
  }
  console.log(lang.toUpperCase(), 'page, links, assets and structured data OK');
}
console.log(count, 'WhatsApp message variants OK');
