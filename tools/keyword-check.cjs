// Audit the crawlable production HTML independently of the live browser.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const folder=process.argv[2]||'dist'
const read=name=>fs.readFileSync(path.join(folder,name),'utf8')
const {catalog,places}=new Function(read('content.js')+'\n'+read('places.js')+'\nreturn {catalog,places}')()
const paths=[
 ['emergency-board-up','placardage-urgence'],
 ['vacant-property-protection','protection-batiments-vacants'],
 ['construction-hoarding','palissades-chantier'],
 ['backyard-hockey-rinks','patinoires-de-cour'],
 ['custom-cutting-boards','planches-a-decouper']
]
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const plain=s=>s.replace(/<[^>]+>/g,' ').replaceAll('&amp;','&').replace(/\s+/g,' ').trim()
const targets=new Map()
for(const l of [0,1]){
 targets.set(l?'fr.html':'index.html',[l,catalog[0].name[l],'Language home'])
 targets.set(l?'villes.html':'cities.html',[l,l?'Villes':'Cities','Directory'])
 for(const [i,slugs] of paths.entries()){
  const name=catalog[i].name[l]
  targets.set(slugs[l]+'.html',[l,name,'Offering'])
  if(i>=3)continue
  for(const city of places){
   const preposition=!l?' in ':city.key==='greater-sudbury'?' dans le ':' à '
   const phrase=name+preposition+city.name[l]
   targets.set(slugs[l]+'-'+city.key+'.html',[l,phrase,'City'])
  }
 }
}
const {guideIndex,guides}=new Function(read('guides.js')+'\nreturn {guideIndex,guides}')()
for(const l of [0,1])for(const g of [guideIndex,...guides]){
 targets.set(g.path[l]+'.html',[l,g.title[l],g===guideIndex?'Guide directory':'Article'])
}
const sitemap=[...read('sitemap.xml').matchAll(/<loc>https:\/\/boarded\.ca\/([^<]*)<\/loc>/g)].map(m=>m[1]||'index.html')
assert.equal(sitemap.length,770)
assert.deepEqual(sitemap.sort(),[...targets.keys()].sort())
const audit=[],failures=[]
for(const file of sitemap){
 const html=read(file)
 const [l,phrase,type]=targets.get(file)
 const title=plain(html.match(/<title>(.*?)<\/title>/s)[1])
 const hero=html.split('<main')[1]
 const headings=[...hero.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)]
 assert.equal(headings.length,1,file)
 const heading=plain(headings[0][1].replace(/<span class="srOnly">[^<]*<\/span>/g,''))
 const intro=plain(hero.match(/<p\b[^>]*>(.*?)<\/p>/s)[1])
 const begins=s=>(' '+normalize(s)+' ').startsWith(' '+normalize(phrase)+' ')
 const atStart=begins(intro.replace(l?/^(Le|La|Les|Une|Un) /i:/^(A|An) /i,''))
 const slug=file.slice(0,-5)
 // Keep the original shared geographic keys and readable French contractions.
 const tokens=normalize(phrase).replace(/\bdassurance\b/g,'assurance').replace(/\bdurgence\b/g,'urgence').replace(/\bquebec city$/,'quebec').replace(/\bgrand sudbury$/,'greater sudbury').split(' ').filter(k=>!['in','a','de','dans','le','pour','du'].includes(k))
 const slugOK=type==='Language home'||tokens.every(k=>slug.split('-').includes(k))
 const row=['https://boarded.ca/'+(file==='index.html'?'':file),l?'fr-CA':'en-CA',type,phrase,title,heading,intro,begins(title),slugOK,begins(heading),atStart]
 if(!row.slice(-4).every(Boolean))failures.push(row[0])
 audit.push(row)
}
const columns=['URL','Language','Page type','Target phrase','Title','Visible H1','First paragraph','Title check','URL check (home exempt)','Heading check','Opening check']
if(process.argv[3])fs.writeFileSync(process.argv[3],[columns,...audit].map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n')
console.log('Pages',audit.length,'English',audit.filter(r=>r[1]==='en-CA').length,'French',audit.filter(r=>r[1]==='fr-CA').length)
for(let j=7;j<=10;j++){
 const rows=audit.filter(r=>j!==8||r[2]!=='Language home')
 console.log(columns[j],rows.filter(r=>r[j]).length,'of',rows.length)
}
if(failures.length){console.error('Failed',failures.length,failures.slice(0,4));process.exitCode=1}
