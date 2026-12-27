// Produce a self-contained static release, isolated from the loopback preview.
const fs=require('node:fs'),assert=require('node:assert/strict')
require('./build.cjs')
const origin='https://boarded.ca',dest='dist/'
const url=file=>origin+'/'+(file==='index.html'?'':file)
const encode=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const {pageMeta,pathFor,places,pages}=new Function(['content','pages','places','cities'].map(n=>fs.readFileSync('site/'+n+'.js','utf8')).join('\n')+';return {pageMeta,pathFor,places,pages}')()
const urls=new Set()
fs.rmSync(dest,{recursive:true,force:true})
fs.mkdirSync(dest)
fs.cpSync('site/assets',dest+'assets',{recursive:true,filter:path=>!path.endsWith('.DS_Store')})
for(const file of ['icons','content','pages','places','cities','planner','layout','app','inquiry'].map(n=>n+'.js').concat('style.css','markers.css'))fs.copyFileSync('site/'+file,dest+file)
fs.copyFileSync('production/live.js',dest+'live.js')
fs.copyFileSync('production/.htaccess',dest+'.htaccess')
for(let lang=0;lang<2;lang++)for(let i=-2;i<pages.length;i++)for(const city of (i>=0&&i<3?[null,...places]:[null])){
 const {title,description,image}=pageMeta(i,lang,city)
 const file=pathFor(i,lang,city),canonical=url(file),en=url(pathFor(i,0,city)),fr=url(pathFor(i,1,city))
 const locale=lang?'fr-CA':'en-CA',picture=origin+'/assets/'+(image||'boarded')+'.webp'
 const schema={'@context':'https://schema.org','@type':i===-2?'CollectionPage':'WebPage',name:title,description,inLanguage:locale,url:canonical,isPartOf:{'@type':'WebSite',name:'Boarded.ca',url:origin+'/'}}
 assert(!urls.has(canonical))
 urls.add(canonical)
 const html=fs.readFileSync('site/'+file,'utf8')
 .replace('noindex,nofollow','index,follow,max-image-preview:large')
 .replace('content="no-referrer"','content="strict-origin-when-cross-origin"')
 .replace("default-src 'self' data: blob: file:; connect-src 'self';","default-src 'self'; img-src 'self' blob: data:; connect-src 'self' https://formspree.io/f/xvkrdnbr;")
 .replace('src="preview.js"','src="live.js"')
 .replace(/<title>[\s\S]*?<link rel="icon"/,()=>`<title>${encode(title)}</title>
<meta name="description" content="${encode(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en-CA" href="${en}">
<link rel="alternate" hreflang="fr-CA" href="${fr}">
<link rel="alternate" hreflang="x-default" href="${en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Boarded.ca">
<meta property="og:locale" content="${locale.replace('-','_')}">
<meta property="og:title" content="${encode(title)}">
<meta property="og:description" content="${encode(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${picture}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<link rel="icon"`)
 .replaceAll('href="index.html','href="/')
 assert(!/noindex|preview\.js|AI.generated|image[s]? (?:for illustration|shown for)|images? (?:à titre illustratif|générées? par)/i.test(html),file)
 assert.equal((html.match(/<h1\b/g)||[]).length,1,file)
 fs.writeFileSync(dest+file,html)
}
assert.equal(urls.size,734)
fs.writeFileSync(dest+'404.html',`<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found · Page introuvable | Boarded.ca</title><link rel="stylesheet" href="/style.css"></head><body><main class="wrap"><p class="logo"><img src="/assets/shield.svg" width="44" height="48" alt="">BOARDED.CA</p><h1>404</h1><p>Page not found</p><a class="btn orange" href="/">Home</a><section lang="fr-CA"><p>Page introuvable</p><a class="btn black" href="/fr.html">Accueil</a></section></main></body></html>`)
fs.writeFileSync(dest+'robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
fs.writeFileSync(dest+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...urls].sort().map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log(urls.size,'canonical pages ready in',dest)
