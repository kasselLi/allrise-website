import {demo,demoNav} from './demo.mjs';
import { writeFileSync } from 'node:fs';
import { services, languages, contacts as c } from './content.mjs';
import { icon } from './icons.mjs';

const wLink = message => 'https://wa.me/' + c.number + '?text=' + encodeURIComponent(message);
const ext = 'target="_blank" rel="noopener noreferrer"';
const ids = ['services','demo','process','faq','contacts'];
const serviceBy = key => services.find(s => s.key === key);
const astro = [
  // The luminous connectors attach to actual positions on the city artwork.
  ['web',14.4,18.2,17.3,35.4,'code'],
  ['crm',53,4.5,50.25,19.8,'workflow'],
  ['office',90.1,27.8,86.5,42,'headphones'],
  ['pc',26,75,32.6,61.6,'monitor'],
];
const pageFor = lang => lang==='ru' ? '/' : '/kk/';
const servicePage = (s,lang)=>`<button type="button" class="service" data-category="${s.group}" data-service="${s.key}" aria-haspopup="dialog">
  <span class="service-name">${s[lang].name}</span>
  <span class="service-desc">${s[lang].desc}</span>
  <img class="service-object" loading="lazy" decoding="async" width="512" height="512" src="/assets/${s.key}.webp" alt="">
  <span class="more">${icon('plus')}${languages[lang].more}</span>
</button>`;
const render = lang=>{
  const t=languages[lang], href=pageFor(lang), url=c.origin+href;
  const brand=`<a class="brand" href="#top" aria-label="${t.home}"><img src="/assets/mark.svg" width="52" height="41" alt=""><img src="/assets/word.svg" width="128" height="19" alt="ALLRISE"></a>`;
  const nav=[t.links[0],demoNav(lang),...t.links.slice(1)].map((link,i)=>`<a href="#${ids[i]}">${link}</a>`).join('');
  const whatsapp=`<a class="btn primary" href="${wLink(t.hello)}" ${ext}>${icon('whatsapp')}${t.wa}</a>`;
  const reqFields=(inline=false)=>`<label class="field" for="${inline?'brief':'extra'}"><span>${t.description} <small>${t.optional}</small></span></label>
    <textarea id="${inline?'brief':'extra'}" name="details" maxlength="800" rows="${inline?4:3}" placeholder="${inline?t.details:''}" autocomplete="off"></textarea>
    <p role="alert" class="error" hidden>${t.help}</p>
    <button class="btn primary send" type="submit">${icon('whatsapp')}${t.submit}</button>
    <p class="form-info">${t.note}</p>`;
  const entity={
    '@context':'https://schema.org','@type':'LocalBusiness',name:'ALLRISE',url:c.origin+'/',telephone:'+'+c.number,description:t.meta,
    logo:c.origin+'/assets/mark.svg',image:c.origin+'/assets/cover.jpg',
    address:{'@type':'PostalAddress',addressLocality:'Астана',addressCountry:'KZ',streetAddress:'проспект Ракымжана Кошкарбаева, 15',postalCode:'Z01F8Y9'},
    hasMap:c.map,sameAs:[c.instagram,c.map],
    openingHoursSpecification:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'12:00',closes:'23:00'},
    areaServed:{'@type':'City',name:'Астана'},
    hasOfferCatalog:{'@type':'OfferCatalog',name:t.heading,itemListElement:services.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s[lang].name,description:s[lang].desc}}))}
  };
  const data={
    priceMessage:t.priceMessage,service:t.service,comment:t.comment,number:c.number,submit:t.submit,
    motion:t.motion,menu:t.menu,close:t.close,
    items:Object.fromEntries(services.map(s=>[s.key,s[lang]]))
  };
  const root = lang === 'ru' ? './' : '../';
  const markup = `<!DOCTYPE html>
<html id="top" lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t.title}</title>
<meta name="description" content="${t.meta}">
<meta name="theme-color" content="#050815">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="kk" href="${c.origin}/kk/">
<link rel="alternate" hreflang="ru" href="${c.origin}/">
<link rel="alternate" hreflang="x-default" href="${c.origin}/">
<link rel="icon" type="image/svg+xml" href="/assets/mark.svg">
<link rel="apple-touch-icon" href="/assets/touch.png">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.meta}">
<meta property="og:site_name" content="ALLRISE">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang}_KZ">
<meta property="og:image" content="${c.origin}/assets/cover${lang==="kk"?"-kk":""}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/inter-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/main.css">
<script type="application/ld+json">${JSON.stringify(entity)}</script>
<script type="application/json" id="config">${JSON.stringify(data)}</script>
<script defer src="/app.js"></script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="mast">
  <div class="wrap head">
    ${brand}
    <nav class="wide" aria-label="${t.nav}">${nav}</nav>
    <div class="header-actions">
      <details class="language">
        <summary aria-label="${t.lang}, ${t.short}">${icon('globe')}${t.short}${icon('down')}</summary>
        <div class="language-pop">
          <a lang="ru" hreflang="ru" href="/" ${lang==='ru'?'aria-current="page"':''}>Русский</a>
          <a lang="kk" hreflang="kk" href="/kk/" ${lang==='kk'?'aria-current="page"':''}>Қазақша</a>
        </div>
      </details>
      <a href="tel:+${c.number}" class="call" aria-label="${t.phone} ${c.display}">${icon('phone')}<span>${c.display}</span></a>
      <button type="button" class="burger" aria-controls="mobile-links" aria-expanded="false" aria-label="${t.menu}">${icon('menu')}${icon('cross')}</button>
    </div>
  </div>
  <nav id="mobile-links" class="mobile-nav" aria-label="${t.nav}" hidden>
    <div class="wrap">${nav}<a href="tel:+${c.number}">${icon('phone')}${c.display}</a>${whatsapp}</div>
  </nav>
</header>
<main id="main">
  <section class="hero" aria-labelledby="big-title">
    <div class="hero-grid" aria-hidden="true"></div><div class="sky" aria-hidden="true"></div>
    <div class="wrap hero-body">
      <div class="intro">
        <p class="location">${icon('pin')}${t.place}</p>
        <h1 id="big-title">${t.hero}</h1>
        <p class="copy">${t.intro}</p>
        <div class="hero-actions">${whatsapp}<a href="#services" class="btn secondary">${icon('grid')}${t.all}</a></div>
      </div>
      <div class="model" role="group" aria-label="${t.explore}">
        <div class="stage">
          <img class="city" fetchpriority="high" src="/assets/astana.webp" srcset="/assets/astana-m.webp 850w, /assets/astana.webp 1402w" sizes="(max-width: 780px) 96vw, (max-width: 1560px) 52vw, 815px" width="1402" height="1122" alt="" draggable="false">
          <svg viewBox="0 0 1000 800" class="city-light" aria-hidden="true" fill="none">
            <defs>
              <linearGradient id="flow"><stop stop-color="#27eaff" stop-opacity="0"/><stop offset=".12" stop-color="#27eaff"/><stop offset=".55" stop-color="#267eff"/><stop offset="1" stop-color="#ae5cff"/></linearGradient>
              <path id="beam" d="M-113 660H-48L10 616H87L151 578M-113 545H-84L-16 493H16M-96 695H92L168 642H198L232 610M1194 621H1036L946 566H897M1270 510H1115L1020 470H990M1229 700H1080L932 619H855L795 592"/>
              <path id="skyline" d="M132 306Q255 -32 503 190Q730 -47 883 343"/>
            </defs>
            <g stroke="url(#flow)" stroke-width="1">
              <use href="#beam" opacity=".25"/>
              <use href="#beam" class="race" stroke-width="2"/>
              <use href="#skyline" opacity=".35"/>
              <use href="#skyline" class="race arc" stroke-width="2"/>
            </g>
            <g class="pulsars">
              <circle cx="405" cy="96" r="2"/><circle cx="774" cy="99" r="2"/><circle cx="597" cy="197" r="2"/>
            </g>
          </svg>
          ${astro.map(([key,x,y,endX,endY,sym],n)=>`<div class="spot place-${key}" style="--px:${x}%;--py:${y}%;--ex:${endX}%;--ey:${endY}%;--t:${-1.2*n}s">
            <button type="button" data-service="${key}" aria-haspopup="dialog" class="hotspot">${icon(sym)}<span>${serviceBy(key)[lang].pin}</span></button>
            <svg aria-hidden="true" viewBox="0 0 1000 800" class="connector"><path d="M${x*10} ${y*8} V${((y+endY)*4).toFixed(1)} L${endX*10} ${endY*8}" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
            <div class="point" aria-hidden="true"></div>
          </div>`).join('')}
        </div>
        <button class="motion" type="button" aria-label="${t.motion[0]}" title="${t.motion[0]}">${icon('pause')}${icon('play')}</button>
      </div>
    </div>
  </section>
  <section id="services" aria-labelledby="service-heading" class="section offerings">
    <div class="wrap">
      <div class="row-title">
        <h2 id="service-heading">${t.heading}</h2>
        <div class="categories" role="group" aria-label="${t.filter}">
          ${['all','business','home'].map((cat,i)=>`<button type="button" aria-pressed="${!i}" data-category-filter="${cat}">${t.groups[i]}</button>`).join('')}
        </div>
      </div>
      <div class="cards">${services.map(s=>servicePage(s,lang)).join('')}</div>
    </div>
  </section>
  ${demo(lang)}
  <section id="process" class="section process" aria-labelledby="process-title">
    <div class="wrap process-grid">
      <div>
        <h2 id="process-title">${t.process}</h2>
        <ol class="steps">
          ${t.steps.map(([a,b],i)=>`<li><span>${icon(['chat','list','done'][i])}</span><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}
        </ol>
      </div>
      <form class="quote" id="request" action="https://wa.me/${c.number}" method="get" target="_blank" rel="noopener noreferrer">
        <h3>${t.request}</h3>
        <label class="field" for="topic">${t.topic}</label>
        <div class="select-wrap">
          <select id="topic" name="topic"><option value="">${t.select}</option>
            ${services.map(s=>`<option value="${s.key}">${s[lang].name}</option>`).join('')}
            <option value="other">${t.general}</option>
          </select>${icon('down')}
        </div>
        ${reqFields(true)}
      </form>
    </div>
  </section>
  <section id="faq" class="section questions" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <div class="faq-title">
        <h2 id="faq-title">${t.faq}</h2>
        <p>${t.faqInfo}</p>
        <a class="action-text" href="${wLink(t.hello)}" ${ext}>${icon('whatsapp')}${t.write}</a>
      </div>
      <div class="faq-list">${t.questions.map(([q,a])=>`<details name="questions"><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>
    </div>
  </section>
  <section id="contacts" class="section contacts" aria-labelledby="contact-title">
    <div class="wrap contact-grid">
      <div class="contact-call">
        <h2 id="contact-title">${t.contact}</h2>
        <a href="tel:+${c.number}" class="big-number">${c.display}</a>
        <div class="socials">${whatsapp}<a class="btn secondary" href="${c.instagram}" ${ext}>${icon('instagram')}Instagram</a></div>
      </div>
      <div class="contact-info">
        <div>${icon('pin')}<div><h3>${t.where}</h3><address>${t.address}</address><a href="${c.map}" ${ext} class="action-text">${t.directions}</a></div></div>
        <div>${icon('clock')}<div><h3>${t.hours}</h3><p>${t.schedule}</p><small>${t.meeting}</small></div></div>
      </div>
    </div>
  </section>
</main>
<footer><div class="wrap foot">${brand}<p>© <span id="year">2026</span> ALLRISE · ${t.rights}</p><a href="#top">${t.top}</a></div></footer>
<dialog id="service-dialog" aria-labelledby="dialog-title">
  <div class="popup">
    <button type="button" class="close" aria-label="${t.close}" autofocus>${icon('cross')}</button>
    <div class="dialog-head">
      <img alt="" width="110" height="110" id="dialog-art">
      <h2 id="dialog-title"></h2>
    </div>
    <p id="dialog-info"></p>
    <form id="service-form" action="https://wa.me/${c.number}" method="get" target="_blank" rel="noopener noreferrer">
      <fieldset><legend>${t.options}</legend><p class="tip">${t.choose}</p><div class="checks"></div></fieldset>
      ${reqFields()}
    </form>
  </div>
</dialog>
</body>
</html>`;
  return markup
    .replace(/((?:href|src|srcset)=["'])\/(?!\/)/g, '$1'+root)
    .replace(/, \/assets\//g, ', '+root+'assets/');
};
for (const code in languages) writeFileSync('dist'+pageFor(code)+'index.html',render(code));
writeFileSync('dist/robots.txt',`User-agent: *
Allow: /
Sitemap: ${c.origin}/sitemap.xml
`);
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${c.origin}/</loc></url>
<url><loc>${c.origin}/kk/</loc></url>
</urlset>
`);
