function icon(key,size=20){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`
}
// Each process drawing has a complete, readable resting state without scripts.
const stepCheck='<path pathLength="64" class="stepTrace" d="m22 27 7 7 14-15"/>'
const stepArt={
 MapPin:`<path class="stepBase" d="m3 44 7-17 14 4 15-4 14 4 8 17-20-4-17 4zM24 31v17m15-21 2 17"/>
  <g class="stepPin"><path class="stepTint" d="M46 17c0 10-14 22-14 22S18 27 18 17a14 14 0 1 1 28 0Z"/><circle cx="32" cy="17" r="5"/></g>`,
 ClipboardCheck:`<rect class="stepBase" x="13" y="8" width="38" height="41" rx="4"/><rect class="stepTint stepClip" x="23" y="3" width="18" height="10" rx="3"/>
  ${stepCheck}<path class="stepFine" d="M23 41h18"/>`,
 Camera:`<g class="stepShutter"><rect x="42" y="9" width="9" height="6" rx="2"/></g>
  <path class="stepBase" d="M9 14h9l5-8h16l5 8h11q5 0 5 5v22q0 5-5 5H9q-5 0-5-5V19q0-5 5-5Z"/>
  <circle cx="32" cy="29" r="13"/><circle class="stepLens stepTint" cx="32" cy="29" r="7"/><path d="M50 21h3"/>`,
 PhoneCall:`<path class="stepBase" d="M12 5h10l4 13-6 5q6 10 16 14l5-6 13 4v9q0 5-6 5C27 48 8 30 7 11q0-6 5-6Z"/>
  <path class="stepWave" d="M35 19q6 0 6 6"/><path class="stepWave stepMid" d="M35 11a14 14 0 0 1 14 14"/><path class="stepWave stepLate" d="M35 3a22 22 0 0 1 22 22"/>`,
 ShieldCheck:`<path class="stepTint stepShield" d="M32 3q9 6 19 7v13q0 17-19 26-19-9-19-26V10q10-1 19-7Z"/>${stepCheck}`,
 House:`<path class="stepBase" d="M9 24v23h46V24L32 5Z"/><path d="M3 28 32 4l29 24"/>
  <path class="stepFine" d="M24 47V26H15v21m6-10h-1M33 27h14v12H33z"/>
  <g class="stepBoard"><rect class="stepTint" x="31" y="25" width="18" height="16" rx="1"/><path d="M35 29h.1M45 37h.1"/></g>`,
 Ruler:`<g class="stepMeasure"><rect class="stepBase" x="3" y="15" width="58" height="23" rx="2"/>
  <path d="M11 15v11m7-11v6m7-6v11m7-11v6m7-6v11m7-11v6m7-6v11"/></g>
  <path pathLength="64" class="stepTrace stepFine" d="M4 44h56"/>`,
 PanelTopOpen:`<path class="stepBase" d="M6 47V8h52v39ZM6 14h52M22 14v33m19-33v33"/>
  <rect class="stepTint stepSheet" x="7" y="15" width="16" height="31"/><rect class="stepTint stepSheet stepMid" x="24" y="15" width="16" height="31"/><rect class="stepTint stepSheet stepLate" x="41" y="15" width="16" height="31"/>
  <path class="stepFine" d="M2 47h60"/>`,
 CalendarDays:`<rect class="stepBase" x="9" y="9" width="46" height="39" rx="4"/><path d="M20 3v11M44 3v11M9 20h46"/>
  <path class="stepFine" d="M18 28h3m9 0h3m9 0h3M18 38h3m9 0h3"/><path pathLength="64" class="stepTrace" d="m39 37 3 3 6-7"/>`,
 Package:`<path class="stepBase" d="M32 3 56 15v22L32 49 8 37V15Z"/><path class="stepFine" d="m8 15 24 12 24-12M32 27v22"/>
  <path pathLength="64" class="stepTrace" d="m19 10 25 12v10"/><path d="m15 31 6 3"/>`,
 Pencil:`<rect class="stepBase" x="4" y="13" width="46" height="34" rx="5"/><circle cx="12" cy="21" r="2"/>
  <path class="stepInk" d="M16 36h21"/><g class="stepNib"><path class="stepTint" d="m37 36 2-10L55 5q2-3 5-1t1 5L45 31Z"/><path d="m51 10 6 5M39 26l6 5"/></g>`
}
function stepIcon(symbol){
 return `<svg class="stepSymbol" width="64" height="52" viewBox="0 0 64 52" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${stepArt[symbol]}</svg>`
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
 <a href="${home}#projects">${t('Project examples','Exemples de projets')}${icon('ArrowRight',16)}</a><a href="${home}#${id}">${t('View all','Tout voir')}${icon('ArrowDown',16)}</a></div></div>`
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
 ${page?packageChooser(i,lang)+priceInfo(i,lang):gallery(lang)}
 <section class="process" id="process"><div class="wrap">
 <div class="sectionhead"><h2>${t('How it works',page?'Comment ça marche':'Les étapes du placardage')}</h2>
 <button class="replaySteps" type="button" hidden aria-label="${t('Replay step animations','Rejouer les animations des étapes')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11a9 9 0 1 1 1.8 7M3 4v7h7"/></svg><span>${t('Replay','Rejouer')}</span></button></div>
 <div class="grid">${(page?page.steps:steps).map(([symbol,head,copy],i)=>`<article><div class="step">${stepIcon(symbol)}<span>0${i+1}</span></div><h3>${head[lang]}</h3><p>${copy[lang]}</p></article>`).join('')}</div>
 <button class="btn orange" data-quote>${quote}${icon('ArrowRight')}</button></div></section>
 ${page?'':`<section class="wrap collection" id="products"><div class="sectionhead"><h2>${t('Our products','Nos produits')}</h2></div>
 <p class="providerText">${t("Order rink kits and custom cutting boards directly from Boarded.ca. We confirm delivery timing and costs for your Canadian postal code.","Commandez vos ensembles de patinoire et vos planches à découper directement chez Boarded.ca. Nous confirmons les délais et les frais de livraison selon votre code postal au Canada.")}</p><div class="grid products">${cards(3,5)}</div></section>`}
 ${relatedGuides(i,lang)}
 <section class="wrap faq" id="faq"><h2>${t('Common questions','Questions fréquentes')}</h2>
 <div>${(page?page.questions:faq).map(([q,a],i)=>`<details id="q${i}"><summary>${q[lang]}${icon('Plus')}</summary><p>${a[lang]}</p></details>`).join('')}</div></section>
 ${page?`<section class="also wrap"><h2>${i<3?t('Other services','Autres services'):t('Other products','Autres produits')}</h2><div>${catalog.map((c,k)=>k!==i&&(i<3)===(k<3)?`<a href="${pathFor(k,lang,city)}"><img src="assets/${c.image}.webp" alt="" loading="lazy">${c.name[lang]}${icon('ArrowUpRight',22)}</a>`:'').join('')}</div></section>`:''}
 `}
 ${i===-1?company(lang):''}</main>${mobileActions(i,lang)}<footer><div class="wrap">${logo}${phoneLink(lang)}<a href="${home}#services">Services</a><a href="${pathFor(-2,lang)}">${t('Cities','Villes')}</a><a href="${home}#products">${t('Products','Produits')}</a>
 <a href="${pathFor(-3,lang)}">Guides</a><a href="${home}#projects">${t('Projects','Projets')}</a><a href="${home}#about">${t('About','À propos')}</a><a href="${home}#contact">${t('Contact','Nous joindre')}</a><a href="${home}#privacy">${t('Privacy','Confidentialité')}</a><a href="${pathFor(i,1-lang,city)}" data-lang>${t('Français','English')}</a><a href="#top">${t('Back to top','Haut de page')}${icon('ArrowUpRight',18)}</a></div></footer>`
}

function detailPage(i,l,quote,city){
 const p=pages[i], c=catalog[i],t=(en,fr)=>l?fr:en
 const [line,accent]=p.heading[l]
 return `<section class="detailHero" id="overview">
 <div class="detailPhotoCrop"><img class="wide" src="assets/${pageMeta(i,l).image}.webp" alt="${c.alt[l]}" fetchpriority="high"></div>
 <div class="wrap">
 ${city?`<div class="crumbs"><a href="${pathFor(-1,l)}">${t('Home','Accueil')}</a><span>/</span><a href="${pathFor(i,l)}">${c.name[l]}</a></div>`:`<div class="crumbs"><a href="${pathFor(-1,l)}">${t('Home','Accueil')}</a><span>/</span><a href="${pathFor(-1,l)}#${i<3?'services':'products'}">${i<3?'Services':t('Products','Produits')}</a></div>`}
 <h1>${line} <em>${accent}</em>${city?` <a class="localCrumb" data-directory="${i}" href="${pathFor(-2,l)}">${icon('MapPin',19)}${cityQualifier(city,l)}, ${city.code} ${icon('ChevronDown',16)}</a>`:''}</h1>
 <p>${city?cityLead(i,l,city):p.intro[l]}</p>
 <div class="ctas">${i===0?`<button class="btn orange" data-urgent>${t('Urgent callback','Rappel urgent')}${icon('ArrowUpRight',20)}</button><button class="btn ghost" data-photo>${icon('Camera')}${t('Upload photos','Ajouter des photos')}</button>`:`<button class="btn orange" data-quote>${quote}${icon('ArrowUpRight')}</button><a class="btn ghost" href="#planner">${p.action[l]}${icon('ArrowDown')}</a>`}</div>
 </div></section>
 ${city?localPlan(i,l,city)+localContext(i,l,city):i<3?`<div class="wrap locate">${directoryLink(i,l)}<span>${areaMessage[l]}</span></div>`:''}
 ${i===0?situationPicker(l):''}
 <section class="wrap planner" id="planner">
 <div class="planCopy"><h2>${p.plan[l]}</h2><p>${p.guide[l]}</p>
 <div id="controls">${planControls(i,l)}</div>
 ${budgetTool(i,l)}<div class="planActions"><button data-quote class="btn black">${quote}${icon('ArrowRight')}</button><button class="btn planPhotos" data-photo>${icon('Camera')}${i===4?t('Add a photo or logo','Photo ou logo'):t('Add photos','Ajouter des photos')}</button></div>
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
 ${guideImage(guides[guide].image)}${label[l]} ${icon('ChevronDown',16)}</button>`).join('')}</div>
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
