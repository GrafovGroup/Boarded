const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium,webkit}=require('playwright')
const engine=process.argv[2]||'chrome', isFile=engine==='file'
const base=isFile?'file://'+process.cwd()+'/site/':'http://127.0.0.1:49762/'
const {places,pathFor,regions}=new Function(['content','pages','places','cities'].map(f=>fs.readFileSync('site/'+f+'.js','utf8')).join('\n')+';return {places,pathFor,regions}')()
const targets=['toronto','montreal','vancouver','calgary','saint-jean-sur-richelieu','iqaluit']
const all=fs.readdirSync('site').filter(n=>n.endsWith('.html'))
assert.equal(places.length,120);assert.equal(all.length,756)
assert.equal(new Set(places.map(c=>c.code)).size,13)
const titles=new Set(), descriptions=new Set(),html=new Map(all.map(f=>[f,fs.readFileSync('site/'+f,'utf8')]))
for(const [file,h] of html){
 assert(h.includes('rel="canonical" href="'+file+'"'),file)
 assert.equal((h.match(/<h1>/g)||[]).length,1,file)
 assert(h.includes('noindex,nofollow'))
 assert(!h.includes('undefined'),file)
 titles.add(h.match(/<title>(.+)<\/title>/)[1]);descriptions.add(h.match(/name="description" content="([^"]+)"/)[1])
 for(const [,url] of h.matchAll(/(?:src|href)="([^"]*)"/g)){
  if(url.startsWith('https://')||url==='tel:+18336969996')continue
  const [name,anchor]=url.split('#')
  if(name)assert(fs.existsSync('site/'+name),file+' '+url)
  if(anchor)assert(html.get(name||file).includes('id="'+anchor+'"'),file+' '+url)
 }
}
assert.equal(titles.size,756);assert.equal(descriptions.size,756)
for(const c of places)for(const l of [0,1])for(let i=0;i<3;i++){
 const f=pathFor(i,l,c),h=html.get(f)
 assert(html.get(pathFor(-2,l)).includes('href="'+f+'"'))
 assert(h.includes(c.name[l])&&h.includes('maps/'+c.id+'.svg'))
 assert(c.roads.length===3&&c.roads.every(([name,x,y])=>h.includes(name)&&x>=0&&x<1000&&y>=0&&y<600))
 assert(h.includes('hreflang="'+(l?'en':'fr')+'-CA" href="'+pathFor(i,1-l,c)+'"'))
 for(let k=0;k<3;k++)assert(h.includes('href="'+pathFor(k,l,c)+'"'))
}
console.log('756 pages, 13 regions, links, titles, descriptions, local alternatives and maps passed.')
;(async()=>{
const browser=await (engine==='webkit'?webkit:chromium).launch(engine==='webkit'?{}:{channel:'chrome'})
try{
 const p=await browser.newPage({reducedMotion:'reduce'})
 const issues=[]
 p.on('pageerror',e=>issues.push(e.message));p.on('console',m=>{if(m.type()==='error')issues.push(m.text())})
 p.on('request',r=>{if(![base,'data:','blob:'].some(prefix=>r.url().startsWith(prefix)))issues.push(r.url())})
 p.setDefaultTimeout(5000)
 const click=s=>p.locator(s).first().click()
 const shot=async name=>{if(engine==='chrome')await p.screenshot({path:'review/cities/'+name+'.jpg',quality:89})}
 const check=async tag=>{
  await p.evaluate(()=>document.fonts.ready)
  const result=await p.evaluate(()=>[...document.querySelectorAll('body,.bar,.btn,.detailHero,.directions,.access,.localCrumb,.cityRow,.finder,.filters,.region,.roadMap,.roadOptions,h1,h2,dialog,.pair')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+2).map(e=>e.className+' '+(e.scrollWidth-e.clientWidth)))
  if(result.length)issues.push([tag,...result.slice(0,3)])
 }
 for(const l of [0,1]){
  const dir=pathFor(-2,l)
  await p.goto(base+dir)
  for(const w of [320,390,683,768,990,1366,1920,2560,3440]){
   await p.setViewportSize({width:w,height:w<600?844:950})
   await check('directory '+w)
   if(w===390||w===1366)await shot('directory-'+l+'-'+w)
  }
  await p.fill('#findCity','St Johns')
  assert.equal(await p.locator('.cityRow:visible').count(),1)
  await p.selectOption('#findRegion','QC')
  assert(await p.isVisible('#unlisted'))
  await click('[data-reset]')
  await p.fill('#findCity','Montreal')
  await p.selectOption('#findService','1')
  assert.equal(await p.locator('.cityRow a:visible').count(),1)
  await click('.cityRow a:visible')
  assert.equal(await p.getAttribute('#page','data-place'),'montreal')
  if(!isFile){
   await p.goBack()
   assert.equal(await p.inputValue('#findCity'),'Montreal')
   assert.equal(await p.inputValue('#findService'),'1')
  }
  for(const [j,key] of targets.entries()){
   const c=places.find(x=>x.key===key),i=j%3
   await p.goto(base+pathFor(i,l,c))
   await p.evaluate(()=>document.querySelector('.roadMap img').decode())
   for(const w of [320,390,683,768,990,1366,1440,1920,2560,3440]){
    await p.setViewportSize({width:w,height:w<600?1080:1130})
    await check(key+w)
    if([390,1440].includes(w))await shot(key+'-'+l+'-'+w)
   }
   for(const w of [390,1366]){
    await p.setViewportSize({width:w,height:w<600?844:950})
    await p.goto(base+pathFor(i,l,c))
    await click('.pin1')
    assert.equal(await p.inputValue('#nearby'),c.roads[1][0])
    await p.fill('[name=plan-qty]','3')
    await click('.planner [data-quote]')
    assert.equal(await p.inputValue('#service'),String(i))
    assert.equal(await p.inputValue('[name=city]'),c.name[l]+', '+c.code)
    assert.equal(await p.inputValue('[name=nearby]'),c.roads[1][0])
    await p.fill('[name=person]','Example');await p.fill('[name=email]','test@example.ca');await p.fill('[name=phone]','5145550100')
    await click('dialog [data-lang]')
    assert.equal(await p.inputValue('[name=city]'),c.name[1-l]+', '+c.code)
    await click('[type=submit]')
    assert((await p.innerText('dl')).includes(c.roads[1][0]))
    await check('review '+key+w)
    await click('[data-view=form]')
    await p.fill('[name=nearby]','Example intersection')
    await click('[data-close]')
    await p.waitForFunction(()=>document.querySelector('#nearby').value==='Example intersection')
    if(!isFile){
     await click('.also a')
     assert.equal(await p.getAttribute('#page','data-place'),key)
     assert.equal(await p.inputValue('#nearby'),'Example intersection')
     await click('.localCrumb')
     await p.fill('#findCity',key==='toronto'?'edmonton':'toronto')
     await click('.cityRow a:visible')
     assert.equal(await p.inputValue('#nearby'),'')
     await p.goBack();await p.goBack()
     assert.equal(await p.inputValue('#nearby'),'Example intersection')
    }
   }
  }
  console.log('Journeys passed',dir)
 }
 console.log('Issues',JSON.stringify(issues).slice(0,1200));assert.equal(issues.length,0)
}finally{await browser.close()}
})()
