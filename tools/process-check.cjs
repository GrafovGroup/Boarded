// Run with the local preview or add "remote" after publication. Never send a lead.
const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs')
const wk=process.argv.includes('webkit'),remote=process.argv.includes('remote')
const base=remote?'https://boarded.ca/':'http://127.0.0.1:49762/'
const {pages,steps}=new Function(['content','pages'].map(n=>fs.readFileSync('site/'+n+'.js','utf8')).join('\n')+';return {pages,steps}')()
const routes=[{path:['index','fr'],steps},...pages,{...pages[0],path:pages[0].path.map(n=>n+'-toronto')}]
const url=slug=>base+(slug==='index'?'':slug+'.html')
;(async()=>{
 const browser=await (wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
  const p=await browser.newPage({reducedMotion:'no-preference'})
  const errors=[]
  p.setDefaultTimeout(6000)
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('**/*',r=>r.request().url().startsWith(base)&&r.request().method()==='GET'?r.continue():r.abort())
  const position=()=>p.locator('#process').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}))
  const ready=()=>p.waitForFunction(()=>document.querySelectorAll('.step.inView').length===3)
  const replay=p.locator('.replaySteps'),quote=p.locator('#process [data-quote]')
  for(const [i,route] of routes.entries())for(const [lang,slug] of route.path.entries()){
   await p.setViewportSize({width:1366,height:910})
   await p.goto(url(slug))
   await p.evaluate(()=>document.fonts.ready)
   assert.equal(await p.locator('.step.inView').count(),0,slug)
   assert.deepEqual(await p.locator('#process h3').allTextContents(),route.steps.map(s=>s[1][lang]))
   await position()
   await ready()
   assert.deepEqual(await p.locator('.step').evaluateAll(els=>els.map(el=>el.dataset.order)),['0','1','2'])
   assert.equal(await replay.innerText(),lang?'Rejouer':'Replay')
   await replay.focus()
   await p.keyboard.press('Space')
   await ready()
   assert(await p.evaluate(()=>[...document.querySelectorAll('.step')].every(s=>
    s.getAnimations({subtree:true}).some(a=>a.animationName==='step-sweep')&&
    s.querySelector('svg').getAnimations({subtree:true}).some(a=>a.animationName!=='step-accent')
   )),slug+' replay')
   if(i===0){
    await p.waitForFunction(()=>document.querySelector('#process').getAnimations({subtree:true}).length===0)
    await replay.click()
    await ready()
    assert(await p.locator('#process').evaluate(s=>s.getAnimations({subtree:true}).length>0))
   }
   await quote.click()
   assert.equal(await p.inputValue('#service'),String(i===0||i===6?0:i-1))
   if(i===6)assert.equal(await p.inputValue('[name=city]'),'Toronto, ON')
   await p.keyboard.press('Escape')
   await p.waitForSelector('dialog',{state:'hidden'})
   for(const width of [320,390,740,741,900,1440]){
    await p.setViewportSize({width,height:844})
    assert(await p.locator('#process').evaluate(el=>{
     const heading=el.querySelector('h2').getBoundingClientRect(),control=el.querySelector('.replaySteps').getBoundingClientRect()
     return heading.right<=control.left&&control.right<=innerWidth+1&&[el,...el.querySelectorAll('article,h2,h3,.step,.btn')].every(n=>n.scrollWidth<=n.clientWidth+1)
    }),slug+' layout '+width)
   }
   await p.setViewportSize({width:390,height:844})
   await position()
   await replay.click()
   await ready()
   await p.emulateMedia({reducedMotion:'reduce'})
   await replay.waitFor({state:'hidden'})
   assert(await p.locator('#process').evaluate(el=>el.getAnimations({subtree:true}).length===0))
   await p.locator('.tools .lang').click()
   await p.waitForSelector('html[lang="'+(lang?'en':'fr')+'-CA"]')
   await replay.waitFor({state:'hidden'})
   await p.emulateMedia({reducedMotion:'no-preference'})
   await position()
   await ready()
   await quote.click()
   if(i===6)assert.equal(await p.inputValue('[name=city]'),'Toronto, ON')
   await p.keyboard.press('Escape')
   console.log(slug,'passed')
  }
  const plain=await browser.newPage({javaScriptEnabled:false})
  await plain.goto(url('fr')+'#process')
  assert.equal(await plain.locator('.stepSymbol:visible').count(),3)
  assert(!await plain.locator('.replaySteps').isVisible())
  assert.deepEqual(errors,[])
  console.log('Static fallback and all process checks passed')
 }finally{await browser.close()}
})()
