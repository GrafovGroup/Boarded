// Local server with the noindex preview running on 49762. Never submit a lead.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
const {guides,guideIndex}=new Function(fs.readFileSync('site/guides.js','utf8')+';return {guides,guideIndex}')()
const wk=process.argv.includes('webkit'),prod=process.argv.includes('release')
const root=prod?'https://boarded.ca/':'http://127.0.0.1:49762/'
;(async()=>{
 const b=await (wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
 const p=await b.newPage({reducedMotion:'reduce',serviceWorkers:'block'})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>{
  const q=r.request()
  if(!q.url().startsWith(root)||q.method()!=='GET'){errors.push(q.url());return r.abort()}
  return prod?r.fulfill({path:'dist/'+(new URL(q.url()).pathname.slice(1)||'index.html')}):r.continue()
 })
 const check=async()=>{
  const bad=await p.evaluate(async()=>{
   await document.fonts.ready
   await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))
   // Cards in the same row share title, artwork and arrow alignment.
   const rows=new Map()
   for(const card of document.querySelectorAll('.readGuide:not([hidden])')){
    const box=card.getBoundingClientRect(),art=card.firstElementChild.getBoundingClientRect()
    const text=card.querySelector('h3').getBoundingClientRect(),arrow=card.lastElementChild.getBoundingClientRect()
    if(card.scrollWidth>card.clientWidth+1||art.right>box.right+1||text.right>box.right+1)return true
    if(arrow.width&&Math.abs(arrow.top+arrow.height/2-box.top-box.height/2)>1.5)return true
    const row=rows.get(box.top)
    if(row&&(Math.abs(row.title-text.top)>1||Math.abs(row.art-art.top)>1))return true
    rows.set(box.top,{title:text.top,art:art.top})
   }
   const spots=Array.from(document.querySelectorAll('.spot')).map(a=>a.getBoundingClientRect())
   const nav=[...document.querySelectorAll('.bar > *')].map(a=>a.getBoundingClientRect()).filter(a=>a.width)
   return document.body.scrollWidth>innerWidth+1||[spots,nav].some(rects=>rects.some((r,k)=>k&&rects[k-1].right>r.left))
  })
  assert(!bad,p.url()+' overflow or overlap at '+p.viewportSize().width)
  if(prod)assert.equal(await p.locator('script[type="application/ld+json"]').evaluate(s=>JSON.parse(s.textContent).url),p.url().split('#')[0])
 }
 for(const width of [320,390,768,990,1160,1440]){
  await p.setViewportSize({width,height:860})
  for(const l of [0,1]){
   await p.goto(root+guideIndex.path[l]+'.html')
   await check()
   for(let k of [1,2,3,4,5,0]){
    await p.click('[data-filter-guide="'+k+'"]')
    assert.equal(await p.locator('.readGuide:visible').count(),guides.filter(g=>!k||k===1+g.kind).length)
   }
   for(const [id,g] of guides.entries()){
    await p.locator('.readGuide').nth(id).click()
    assert.equal(p.url(),root+g.path[l]+'.html')
    await check()
    assert.equal(await p.locator('.guideBody section').count(),3)
    await p.click('.guideNote button')
    assert.equal(await p.inputValue('#service'),String(g.service))
    await p.click('[data-close]')
    await p.click('.lang')
    assert.equal(p.url(),root+g.path[1-l]+'.html')
    await p.click('.lang')
    await p.click('.guideMast a')
   }
   assert.deepEqual(errors,[])
  }
  console.log('All guides and forms passed at',width)
 }
 await p.goto(root+'emergency-board-up-toronto.html')
 await p.click('#nav a[href="board-up-guides.html"]')
 await p.click('.spot:nth-of-type(2)')
 await p.click('.lang')
 await p.click('.guideNote button')
 assert.equal(await p.inputValue('[name=city]'),'Toronto, ON')
 assert.equal(await p.inputValue('#service'),'1')
 await p.click('[data-close]')
 await p.click('.guideNote a')
 assert.equal(p.url(),root+'protection-batiments-vacants-toronto.html')
 assert.deepEqual(errors,[])
 console.log('Toronto context passed across a language and service change')
 }finally{await b.close()}
})()
