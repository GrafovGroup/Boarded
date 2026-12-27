function icon(key,size=20){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`
}
const leaf = '<svg width="23" height="23" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 0l3.1 6.2 3-1.6-1.4 9 4.3-4.8.9 2.7 5-.9-1.8 5.1 2.2 1-8.5 6.8.8 2.9-7-1 .3 6.1h-1.8l.3-6.1-7 1 .8-2.9-8.5-6.8 2.2-1L1 10.6l5.1.9.9-2.7 4.3 4.8-1.4-9 3 1.6z"/></svg>'
const boardLogo='<img src="assets/shield.svg" width="43" height="47" alt="">BOARDED.CA'
function phoneLink(l,cls=''){
 const call=l?'Appeler':'Call'
 return `<a class="companyPhone ${cls}" href="tel:${businessPhone.number}" aria-label="${call} Boarded.ca ${businessPhone.display}">${icon('PhoneCall',18)}<span>${businessPhone.display}</span></a>`
}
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
 return `<header id="top"><div class="wrap bar"><a href="${home}" class="logo" aria-label="Boarded.ca">${motionArt.shield}BOARDED.CA</a>
 <nav id="nav" aria-label="${t('Main menu','Menu principal')}">
 ${navGroup(0,3,'Services','services')}${navGroup(3,5,t('Products','Produits'),'products')}
 <a href="${pathFor(-2,lang)}" data-directory="${i>=0&&i<3?i:''}">${t('Cities','Villes')}</a>
 <a href="${pathFor(-3,lang)}"${i===-3?' aria-current="page"':''}>Guides</a>
 ${i<=-2?'':`<a href="#process">${t('How it works','Étapes')}</a><a href="#faq">FAQ</a>`}
 </nav>
 <div class="tools">${phoneLink(lang,'headerPhone')}<a class="lang" href="${pathFor(i,1-lang,city)}" data-lang aria-label="${t('Français','English')}">${icon('Globe',18)}${t('FR','EN')}</a>
 <button class="btn black" data-quote>${quote}${icon('ArrowUpRight')}</button>
 <button class="mobile" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('Menu',27)}</button></div>
 </div></header>
 <main id="main" tabindex="-1">
 ${i<=-3?guidePage(i,lang):i===-2?cityDirectory(lang):`
 ${page?detailPage(i,lang,quote,city):`
 <section class="hero">
 <img class="scene" fetchpriority="high" src="assets/boarded.webp" alt="${t('A technician securing a storefront with plywood in Toronto','Un technicien fixe un panneau de contreplaqué sur une vitrine à Toronto')}">
 <div class="wrap intro">
 <div class="eyebrow">${leaf}${t('Property protection across Canada','Protection partout au Canada')}</div>
 <h1>${t('Emergency <br><em>Board-up</em>','Placardage <br><em>d’urgence</em>')}</h1>
 <p>${t('Emergency board-up secures damaged windows, doors and storefronts after a break-in, fire or storm.','Le placardage d’urgence protège les fenêtres, les portes et les vitrines après une effraction, un incendie ou une tempête.')}</p>
 <div class="ctas"><button class="btn orange" data-urgent>${t('Urgent callback','Rappel urgent')}${icon('ArrowUpRight',20)}</button>
 <button class="btn ghost" data-photo>${icon('Camera',22)}${t('Upload photos','Ajouter des photos')}</button></div>
 </div>
 </section>
 ${situationPicker(lang)}
 <section class="wrap collection" id="services"><div class="sectionhead"><h2>${t('Our services','Nos services')}</h2>
 <a class="textlink" href="#products">${t('View products','Voir les produits')} ${icon('ArrowDown',18)}</a></div>
 <div class="grid">${cards(0,3)}</div>${directoryLink('',lang)}</section>
 `}
 ${page?priceInfo(i,lang):''}
 <section class="process" id="process"><div class="wrap">
 <div class="sectionhead"><h2>${t('How it works',page?'Comment ça marche':'Les étapes du placardage')}</h2></div>
 <div class="grid">${(page?page.steps:steps).map(([symbol,head,copy],i)=>`<article><div class="step">${icon(symbol,32)} 0${i+1}</div><h3>${head[lang]}</h3><p>${copy[lang]}</p></article>`).join('')}</div>
 <button class="btn orange" data-quote>${quote}${icon('ArrowRight')}</button></div></section>
 ${page?'':`<section class="wrap collection" id="products"><div class="sectionhead"><h2>${t('Our products','Nos produits')}</h2></div>
 <p class="providerText">${t("Order rink kits and custom cutting boards directly from Boarded.ca. We confirm delivery timing and costs for your Canadian postal code.","Commandez vos ensembles de patinoire et vos planches à découper directement chez Boarded.ca. Nous confirmons les délais et les frais de livraison selon votre code postal au Canada.")}</p><div class="grid products">${cards(3,5)}</div></section>`}
 ${i<3?relatedGuides(i,lang):''}
 <section class="wrap faq" id="faq"><h2>${t('Common questions','Questions fréquentes')}</h2>
 <div>${(page?page.questions:faq).map(([q,a],i)=>`<details id="q${i}"><summary>${q[lang]}${icon('Plus')}</summary><p>${a[lang]}</p></details>`).join('')}</div></section>
 ${page?`<section class="also wrap"><h2>${i<3?t('Other services','Autres services'):t('Other products','Autres produits')}</h2><div>${catalog.map((c,k)=>k!==i&&(i<3)===(k<3)?`<a href="${pathFor(k,lang,city)}"><img src="assets/${c.image}.webp" alt="" loading="lazy">${c.name[lang]}${icon('ArrowUpRight',22)}</a>`:'').join('')}</div></section>`:''}
 `}
 </main>${mobileActions(i,lang)}<footer><div class="wrap">${logo}${phoneLink(lang)}<a href="${home}#services">Services</a><a href="${pathFor(-2,lang)}">${t('Cities','Villes')}</a><a href="${home}#products">${t('Products','Produits')}</a>
 <a href="${pathFor(-3,lang)}">Guides</a><a href="${pathFor(i,1-lang,city)}" data-lang>${t('Français','English')}</a><a href="#top">${t('Back to top','Haut de page')}${icon('ArrowUpRight',18)}</a></div></footer>`
}

function detailPage(i,l,quote,city){
 const p=pages[i], c=catalog[i],t=(en,fr)=>l?fr:en
 const [line,accent]=p.heading[l]
 return `<section class="detailHero" id="overview">
 <div class="detailPhotoCrop"><img class="wide" src="assets/${pageMeta(i,l).image}.webp" alt="${c.alt[l]}" fetchpriority="high"></div>
 <div class="wrap">
 ${city?'':`<div class="crumbs"><a href="${pathFor(-1,l)}">${t('Home','Accueil')}</a><span>/</span><a href="${pathFor(-1,l)}#${i<3?'services':'products'}">${i<3?'Services':t('Products','Produits')}</a></div>`}
 <h1>${line} <em>${accent}</em>${city?` <a class="localCrumb" data-directory="${i}" href="${pathFor(-2,l)}">${icon('MapPin',19)}${cityQualifier(city,l)}, ${city.code} ${icon('ChevronDown',16)}</a>`:''}</h1>
 <p>${city?cityLead(i,l,city):p.intro[l]}</p>
 <div class="ctas">${i===0?`<button class="btn orange" data-urgent>${t('Urgent callback','Rappel urgent')}${icon('ArrowUpRight',20)}</button><button class="btn ghost" data-photo>${icon('Camera')}${t('Upload photos','Ajouter des photos')}</button>`:`<button class="btn orange" data-quote>${quote}${icon('ArrowUpRight')}</button><a class="btn ghost" href="#planner">${p.action[l]}${icon('ArrowDown')}</a>`}</div>
 </div></section>
 ${city?localPlan(i,l,city):i<3?`<div class="wrap locate">${directoryLink(i,l)}<span>${areaMessage[l]}</span></div>`:''}
 ${i===0?situationPicker(l):''}
 <section class="wrap planner" id="planner">
 <div class="planCopy"><h2>${p.plan[l]}</h2><p>${p.guide[l]}</p>
 <div id="controls">${planControls(i,l)}</div>
 <div class="planActions"><button data-quote class="btn black">${quote}${icon('ArrowRight')}</button><button class="btn planPhotos" data-photo>${icon('Camera')}${i===4?t('Add a photo or logo','Photo ou logo'):t('Add photos','Ajouter des photos')}</button></div>
 </div>
 <div class="drawing"><div id="diagram">${diagram(i,l)}</div><div id="result" aria-live="polite">${calculation(i,l)}</div></div>
 </section>`
}

function situationPicker(l){
 const t=(a,b)=>l?b:a
 return `<section class="cases" id="situations"><div class="wrap">
 <div class="sectionhead"><h2>${t('What happened?','Que s’est-il passé?')}</h2>
 <a href="${guidePath('board-up-cost',l)}" class="textlink">${t('Board-up costs','Prix du placardage')} ${icon('ArrowRight',17)}</a></div>
 <div class="caseOptions">${situations.map(({label,guide},k)=>`<button type="button" data-situation="${k}" aria-controls="situation-${k}" aria-expanded="false">
 ${guide===0?motionArt.window:`<img width="90" height="60" src="assets/guides/${guides[guide].image}.svg" alt="">`}${label[l]} ${icon('ChevronDown',16)}</button>`).join('')}</div>
 ${situations.map(({label,guide,service,advice},k)=>`<div class="caseAnswer" id="situation-${k}" hidden>
 <div><h3>${label[l]}</h3><p>${advice[l]}</p>
 <a class="textlink" href="${pathFor(-4-guide,l)}">${guides[guide].subtitle[l]} ${icon('ArrowRight',17)}</a></div>
 <div class="caseCtas"><button class="btn orange" data-case-request="${k}">${service?t('Plan protection','Planifier la protection'):t('Request a callback','Demander un rappel')} ${icon('ArrowUpRight')}</button>
 <button class="textlink" data-case-request="${k}" data-case-photo>${icon('Camera',18)} ${t('Start with photos','Commencer par des photos')}</button></div>
 </div>`).join('')}
 </div></section>`
}
function priceInfo(i,l){
 const t=(a,b)=>l?b:a,copy=priceNotes[i]
 return `<section class="quoteInfo wrap" id="pricing"><div><h2>${t('What affects the price?','Quels facteurs influencent le prix?')}</h2><p>${copy[l]}</p>
 ${i===0?`<a class="textlink" href="${guidePath('board-up-cost',l)}">${t('Compare board-up quotes','Comparer les devis')} ${icon('ArrowRight',17)}</a>`:''}</div>
 <div><h3>${t('Before you agree','Avant de confirmer')}</h3><p>${copy[l+2]}</p>
 ${i===0?`<a class="textlink" href="${guidePath('board-up-insurance-records',l)}">${t('Records for your insurer','Documents pour votre assureur')} ${icon('ArrowRight',17)}</a>`:''}</div></section>`
}
function mobileActions(i,l){
 if(i===-2||i===-3)return ''
 const service=i<-3?guideAt(i).service:Math.max(0,i)
 const isEmergency=!service&&i>=-1
 return `<div class="quickActions" hidden>
 ${isEmergency?phoneLink(l,'btn orange'):`<button class="btn orange" data-quote>${l?'Obtenir un devis':'Get a quote'} ${icon('ArrowUpRight',18)}</button>`}
 <button class="btn" data-photo>${icon('Camera',18)} ${l?'Photos':'Add photos'}</button>
 </div>`
}
