const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
const root='http://127.0.0.1:49762/'
;(async()=>{
const files=fs.readdirSync('site').filter(f=>f.endsWith('.html'))
let next=0
await Promise.all(Array.from({length:4},async()=>{
 while(next<files.length){
  const file=files[next++],res=await fetch(root+file)
  assert.equal(res.status,200,file)
  const html=await res.text()
  assert.equal(html,fs.readFileSync('site/'+file,'utf8'))
  assert.equal((html.match(/class="logo" aria-label="Boarded.ca"><img src="assets\/shield.svg"[^>]*>BOARDED\.CA<\/a>/g)||[]).length,1,file)
  assert(html.includes('class="motionShield"')&&html.includes('</svg>BOARDED.CA</a>'),file)
  assert(html.includes('<link rel="icon" href="assets/shield.svg">'),file)
  assert(!/brands\.(js|css)|assets\/brand\/|[?&](design|mark)=/.test(html),file)
 }
}))
console.log('Verified HTTP delivery for '+files.length+' documents.')
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({reducedMotion:'reduce'})
 p.on('pageerror',e=>{throw e})
 for(const [page,hero] of [['index.html','.hero .scene'],['fr.html','.hero .scene'],['cities.html','.cityIntro'],['villes.html','.cityIntro']]){
  await p.goto(root+page+'?design=1&mark=9')
  assert(await p.isVisible(hero))
  assert.equal(await p.locator('header .logo .motionShield path').count(),3)
  assert.equal(await p.getAttribute('body','data-design'),null)
  await p.click('.tools .lang')
  assert(!p.url().includes('design='))
 }
 await p.goto(root+'cities.html')
 for(const w of [320,1366]){
  await p.setViewportSize({width:w,height:860})
  const {count,errors}=await p.evaluate(async()=>{
   const errors=[],log=(str)=>errors.push(location.pathname+' '+str)
   let count=0
   for(const c of places){
    for(let l=0;l<2;l++)for(let i=0;i<3;i++){
     renderPage(i,l,false,c)
     if(l===0&&i===0)await document.querySelector('.roadMap img').decode()
     if(document.body.scrollWidth>innerWidth+1)log('overflow '+c.name[0])
     if(!document.querySelector('.localCrumb').textContent.includes(c.name[l]))log('label')
     if(document.querySelector('link[rel="canonical"]').getAttribute('href')!==pathFor(i,l,c))log('URL')
     document.querySelector('.pin'+i).click()
     if(!document.querySelector('#nearby').value)document.querySelector('.pin'+i).click()
     document.querySelector('header [data-quote]').click()
     for(const region of ['header','footer','dialog']){
      const logo=document.querySelector(region+' .logo')
      if(!logo||logo.textContent!=='BOARDED.CA'||(region==='header'?logo.querySelectorAll('.motionShield circle').length!==5:logo.querySelector('img')?.getAttribute('src')!=='assets/shield.svg'))log(region+' logo')
     }
     if(document.querySelector('#service').value!==String(i))log('service')
     if(document.querySelector('[name=city]').value!==locationLabel(c,l))log('form location')
     if(document.querySelector('[name=nearby]').value!==c.roads[i][0])log('road')
     document.querySelector('[data-close]').click()
     count++
    }
   }
   return {count,errors}
  })
  console.log(w,count,'quote openings',errors.slice(0,5))
  assert.equal(errors.length,0)
 }
}finally{await b.close()}
})()
