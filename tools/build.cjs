const fs = require('fs')
require('./guide-art.cjs')
const sources=['icons','content','pages','places','cities','guides','motion-art','planner','options','layout']
const src=sources.map(n=>fs.readFileSync('site/'+n+'.js','utf8')).join('\n')
const {layout,pageMeta,pathFor,guides,pages,places}=new Function(src+';return {layout,pageMeta,pathFor,guides,pages,places}')()
const pins=places.flatMap(city=>city.roads.map(([,x,y],k)=>`[data-place="${city.key}"] .pin${k}{left:${x/10}%;top:${(y/6).toFixed(2)}%}`))
fs.writeFileSync('site/markers.css',pins.join('\n'))
for(let lang=0;lang<2;lang++) for(let i=-3-guides.length;i<pages.length;i++) for(const city of (i>=0&&i<3?[null,...places]:[null])){
 const {title,description,image}=pageMeta(i,lang,city)
 fs.writeFileSync('site/'+pathFor(i,lang,city),`<!doctype html>
<html lang="${lang?'fr':'en'}-CA"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob: file:; connect-src 'self'; form-action 'none'; base-uri 'none'; object-src 'none'">
<title>${title.replaceAll('&','&amp;')}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${pathFor(i,lang,city)}">
<link rel="alternate" hreflang="en-CA" href="${pathFor(i,0,city)}">
<link rel="alternate" hreflang="fr-CA" href="${pathFor(i,1,city)}">
<link rel="icon" href="assets/shield.svg"><link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="markers.css"><link rel="stylesheet" href="motion.css">
${image?`<link rel="preload" href="assets/${image}.webp" as="image">`:''}
${[...sources,'preview','app','inquiry'].map(n=>'<script defer src="'+n+'.js"></script>').join('\n')}
</head><body><div id="page" data-page="${i}" data-place="${city?.key||''}">${layout(lang,i,city)}</div>
<dialog id="dialog" aria-labelledby="dialogTitle"></dialog>
</body></html>`)
}
