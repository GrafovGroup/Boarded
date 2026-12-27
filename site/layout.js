function icon(key,size=20){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`
}
const leaf = '<svg width="23" height="23" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 0l3.1 6.2 3-1.6-1.4 9 4.3-4.8.9 2.7 5-.9-1.8 5.1 2.2 1-8.5 6.8.8 2.9-7-1 .3 6.1h-1.8l.3-6.1-7 1 .8-2.9-8.5-6.8 2.2-1L1 10.6l5.1.9.9-2.7 4.3 4.8-1.4-9 3 1.6z"/></svg>'
const boardLogo='<img src="assets/shield.svg" width="43" height="47" alt="">BOARDED.CA'
function layout(lang,i=-1,city=null){
 const home=pathFor(-1,lang), page=pages[i]
 const t=(en,fr)=>lang?fr:en
 const logo=`<a href="${home}" class="logo" aria-label="Boarded.ca">${boardLogo}</a>`
 const quote=t('Get a quote','Obtenir un devis')
 const navGroup=(start,end,text,id)=>`<div class="group">
 <button class="drop" aria-expanded="false" aria-controls="menu-${id}">${text}${icon('ChevronDown',15)}</button>
 <div class="submenu" id="menu-${id}" hidden>
 ${catalog.slice(start,end).map((c,k)=>`<a href="${pathFor(k+start,lang,city)}" data-item="${k+start}"${k+start===i?' aria-current="page"':''}>${icon(c.icon)}${c.name[lang]}</a>`).join('')}
 <a href="${home}#${id}">${t('View all','Tout voir')}${icon('ArrowDown',16)}</a></div></div>`
 const cards=(start,end)=>catalog.slice(start,end).map((c,i)=>`<article class="card">
 <div class="picture"><img src="assets/${c.image}.webp" loading="lazy" alt="${c.alt[lang]}"></div>
 <div class="cardcopy"><h3><a href="${pathFor(start+i,lang)}" data-item="${start+i}">${c.name[lang]}<span class="go">${icon('ArrowUpRight',23)}</span></a></h3>
 <p>${c.description[lang]}</p></div></article>`).join('')
 return `<header id="top"><div class="wrap bar">${logo}
 <nav id="nav" aria-label="${t('Main menu','Menu principal')}">
 ${navGroup(0,3,'Services','services')}${navGroup(3,5,t('Products','Produits'),'products')}
 <a href="${pathFor(-2,lang)}" data-directory="${i>=0&&i<3?i:''}">${t('Cities','Villes')}</a>
 ${i===-2?'':`<a href="#process">${t('How it works','Étapes')}</a><a href="#faq">FAQ</a>`}
 </nav>
 <div class="tools"><a class="lang" href="${pathFor(i,1-lang,city)}" data-lang aria-label="${t('Français','English')}">${icon('Globe',18)}${t('FR','EN')}</a>
 <button class="btn black" data-quote>${quote}${icon('ArrowUpRight')}</button>
 <button class="mobile" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('Menu',27)}</button></div>
 </div></header>
 <main id="main" tabindex="-1">
 ${i===-2?cityDirectory(lang):`
 ${page?detailPage(i,lang,quote,city):`
 <section class="hero">
 <img class="scene" fetchpriority="high" src="assets/boarded.webp" alt="${t('A technician securing a storefront with plywood in Toronto','Un technicien fixe un panneau de contreplaqué sur une vitrine à Toronto')}">
 <div class="wrap intro">
 <div class="eyebrow">${leaf}${t('Property protection across Canada','Protection partout au Canada')}</div>
 <h1>${t('Emergency<br><em>Board-up</em>','Placardage<br><em>d’urgence</em>')}</h1>
 <p>${t('We board up damaged windows, doors and storefronts after break-ins, fires and storms.','Nous protégeons les fenêtres, portes et vitrines endommagées après une effraction, un incendie ou une tempête.')}</p>
 <div class="ctas"><button class="btn orange" data-urgent>${icon('PhoneCall',21)}${t('Get emergency help','Aide urgente')}</button>
 <button class="btn ghost" data-photo>${icon('Camera',22)}${t('Upload photos','Ajouter des photos')}</button></div>
 </div>
 </section>
 <section class="wrap collection" id="services"><div class="sectionhead"><h2>${t('Our services','Nos services')}</h2>
 <a class="textlink" href="#products">${t('View products','Voir les produits')} ${icon('ArrowDown',18)}</a></div>
 <div class="grid">${cards(0,3)}</div>${directoryLink('',lang)}</section>
 `}
 <section class="process" id="process"><div class="wrap">
 <div class="sectionhead"><h2>${t('How it works',page?'Comment ça marche':'Les étapes du placardage')}</h2></div>
 <div class="grid">${(page?page.steps:steps).map(([symbol,head,copy],i)=>`<article><div class="step">${icon(symbol,32)} 0${i+1}</div><h3>${head[lang]}</h3><p>${copy[lang]}</p></article>`).join('')}</div>
 <button class="btn orange" data-quote>${quote}${icon('ArrowRight')}</button></div></section>
 ${page?'':`<section class="wrap collection" id="products"><div class="sectionhead"><h2>${t('Our products','Nos produits')}</h2></div>
 <p class="providerText">${t("Order rink kits and custom cutting boards directly from Boarded.ca. We confirm delivery timing and costs for your Canadian postal code.","Commandez vos ensembles de patinoire et vos planches à découper directement chez Boarded.ca. Nous confirmons les délais et les frais de livraison selon votre code postal au Canada.")}</p><div class="grid products">${cards(3,5)}</div></section>`}
 <section class="wrap faq" id="faq"><h2>${t('Common questions','Questions fréquentes')}</h2>
 <div>${(page?page.questions:faq).map(([q,a],i)=>`<details id="q${i}"><summary>${q[lang]}${icon('Plus')}</summary><p>${a[lang]}</p></details>`).join('')}</div></section>
 ${page?`<section class="also wrap"><h2>${i<3?t('Other services','Autres services'):t('Other products','Autres produits')}</h2><div>${catalog.map((c,k)=>k!==i&&(i<3)===(k<3)?`<a href="${pathFor(k,lang,city)}"><img src="assets/${c.image}.webp" alt="" loading="lazy">${c.name[lang]}${icon('ArrowUpRight',22)}</a>`:'').join('')}</div></section>`:''}
 `}
 </main><footer><div class="wrap">${logo}<a href="${home}#services">Services</a><a href="${pathFor(-2,lang)}">${t('Cities','Villes')}</a><a href="${home}#products">${t('Products','Produits')}</a>
 <a href="${pathFor(i,1-lang,city)}" data-lang>${t('Français','English')}</a><a href="#top">${t('Back to top','Haut de page')}${icon('ArrowUpRight',18)}</a></div></footer>`
}

function detailPage(i,l,quote,city){
 const p=pages[i], c=catalog[i],t=(en,fr)=>l?fr:en
 const [line,accent]=p.heading[l]
 return `<section class="detailHero" id="overview">
 <div class="detailPhotoCrop"><img class="wide" src="assets/${pageMeta(i,l).image}.webp" alt="${c.alt[l]}" fetchpriority="high"></div>
 <div class="wrap">
 ${city?`<a class="localCrumb" data-directory="${i}" href="${pathFor(-2,l)}">${icon('MapPin',19)}${locationLabel(city,l)} ${icon('ChevronDown',16)}</a>`:`<div class="crumbs"><a href="${pathFor(-1,l)}">${t('Home','Accueil')}</a><span>/</span><a href="${pathFor(-1,l)}#${i<3?'services':'products'}">${i<3?'Services':t('Products','Produits')}</a></div>`}
 <h1>${line} <em>${accent}</em>${city?`<span class="srOnly">${t(' in ',' à ')+city.name[l]}</span>`:''}</h1>
 <p>${city?cityLead(i,l,city):c.description[l]}</p>
 <div class="ctas">${i===0?`<button class="btn orange" data-urgent>${icon('PhoneCall')}${t('Get emergency help','Aide urgente')}</button><button class="btn ghost" data-photo>${icon('Camera')}${t('Upload photos','Ajouter des photos')}</button>`:`<button class="btn orange" data-quote>${quote}${icon('ArrowUpRight')}</button><a class="btn ghost" href="#planner">${p.action[l]}${icon('ArrowDown')}</a>`}</div>
 </div></section>
 ${city?localPlan(i,l,city):i<3?`<div class="wrap locate">${directoryLink(i,l)}<span>${areaMessage[l]}</span></div>`:''}
 <section class="wrap planner" id="planner">
 <div class="planCopy"><h2>${p.plan[l]}</h2><p>${p.guide[l]}</p>
 <div id="controls">${planControls(i,l)}</div>
 <div class="planActions"><button data-quote class="btn black">${quote}${icon('ArrowRight')}</button><button class="btn planPhotos" data-photo>${icon('Camera')}${i===4?t('Add a photo or logo','Photo ou logo'):t('Add photos','Ajouter des photos')}</button></div>
 </div>
 <div class="drawing"><div id="diagram">${diagram(i,l)}</div><div id="result" aria-live="polite">${calculation(i,l)}</div></div>
 </section>`
}
