const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict'),fs=require('fs')
const isWK=process.argv.includes('webkit'),file=process.argv.includes('file')
const base=file?'file://'+process.cwd()+'/site/':'http://127.0.0.1:49762/'
const source=['content','pages'].map(x=>fs.readFileSync('site/'+x+'.js','utf8')).join('\n')
const {pathFor,pages}=new Function(source+';return {pathFor,pages}')()
const errors=[]
;(async()=>{
const browser=await (isWK?webkit:chromium).launch(isWK?{}:{channel:'chrome'})
try {
const p=await browser.newPage({reducedMotion:'reduce'})
p.setDefaultTimeout(4000)
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
p.on('request',r=>{if(![base,'blob:','data:'].some(x=>r.url().startsWith(x)))errors.push(r.url())})
const click=s=>p.locator(s).first().click()
const shot=async(name,fullPage=false)=>{if(!isWK&&!file)await p.screenshot({path:'review/pages/'+name+'.jpg',quality:88,fullPage})}
const overflow=async name=>{
 const bad=await p.evaluate(()=>[...document.querySelectorAll('body,header,main,.btn,.planCopy,h1,h2,.pair,.planner,.drawing,.choices,.also,.step,dialog,.dialogbody,fieldset,footer')].filter(x=>x.offsetWidth&&x.scrollWidth>x.clientWidth+2).map(el=>[el.tagName,el.className,el.scrollWidth-el.clientWidth]))
 if(bad.length)errors.push([name,bad])
}
for(let i=0;i<5;i++)for(let l=0;l<2;l++){
 const path=pathFor(i,l), slug=pages[i].path[l]
 await p.goto(base+path)
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(x=>{x.loading='eager';return x.decode()}))})
 assert.equal(await p.locator('h1').count(),1)
 assert.equal(await p.getAttribute('.lang','href'),pathFor(i,1-l))
 assert.equal(await p.getAttribute('link[rel=canonical]','href'),path)
 const links=await p.evaluate(()=>[...document.links].map(a=>a.getAttribute('href')))
 for(const link of links){
  if(link.startsWith('tel:'))assert.equal(link,'tel:+18336969996')
  else assert(fs.existsSync('site/'+link.split('#')[0]),link)
 }
 const widths=isWK||file?[320,390,768,1366]:[320,360,375,390,414,540,660,683,740,741,768,915,920,921,989,990,1024,1140,1280,1366,1440,1920,2560,3440]
 for(const w of widths){
  await p.setViewportSize({width:w,height:w<600?844:930})
  await overflow(slug+w)
  if((w===1440||w===390)&&!file&&!isWK){
   const height=await p.evaluate(()=>document.documentElement.scrollHeight)
   await p.setViewportSize({width:w,height})
   await p.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res()))))
   await shot(slug+'-'+w)
  }
 }
 for(const w of [390,1366]){
  await p.setViewportSize({width:w,height:w===390?844:900})
  await click('.tools [data-quote]')
  assert.equal(await p.inputValue('#service'),String(i))
  await overflow(slug+' dialog '+w)
  await p.keyboard.press('Escape')
  await p.waitForTimeout(40)
  await click('[name=plan-pick]')
  await p.fill('[name=plan-qty]',i===1?'3':'40')
  if(i===1)await p.selectOption('[name=plan-frequency]','2')
  if(i===2)await p.fill('[name=plan-height]','8')
  if(i===3)await p.fill('[name=plan-width]','20')
  if(i===4){
   await p.selectOption('[name=plan-wood]','1')
   await p.fill('[name=plan-engraving]','Élodie & Jean')
  }
  const expected=['40','12','320','120','Élodie & Jean'][i]
  assert((await p.innerText('#planner')).includes(expected),slug+' '+expected)
  if(w>1000){await p.locator('.planner').evaluate(el=>el.scrollIntoView({block:'start'}));await p.evaluate(()=>document.activeElement.blur());await shot(slug+'-plan')}
  await click('.tools .lang')
  assert.equal(await p.getAttribute('html','lang'),l?'en-CA':'fr-CA')
  assert((await p.innerText('#planner')).includes(expected))
  if(!file)assert(p.url().endsWith(pathFor(i,1-l)),p.url())
  await click('.planner [data-quote]')
  await click('dialog [data-lang]')
  assert.equal(await p.inputValue('#service'),String(i))
  assert.equal(await p.inputValue('[name=qty]'),i===1?'3':'40')
  assert(await p.isChecked('[name=pick]'))
  await p.fill('[name=city]','Montréal')
  await p.fill('[name=person]','Example')
  await p.fill('[name=email]','test@example.ca');await p.fill('[name=phone]','5145550101')
  await click('[type=submit]')
  await overflow(slug+' review '+w)
  assert((await p.innerText('dl')).includes(expected),slug+' result '+expected)
  await click('[data-view=form]')
  await p.fill('[name=qty]','11')
  await click('[data-close]')
  await p.waitForFunction(()=>document.querySelector('[name=plan-qty]').value==='11')
  await click('header .logo')
  assert.equal(await p.getAttribute('#page','data-page'),'-1')
  await p.goBack()
  await p.waitForSelector('.planner')
  if(!file)assert.equal(await p.inputValue('[name=plan-qty]'),'11')
  await click('summary')
  await click('.tools [data-quote]')
  await click('button[type=submit]')
  if(await p.isVisible('[data-clear]'))await click('[data-clear]')
  else await click('[data-close]')
  await p.goto(base+path)
  await p.reload()
 }
 console.log(slug,'OK')
}
console.log('Errors',JSON.stringify(errors).slice(0,1300));assert.equal(errors.length,0)
}finally{await browser.close()}
})()
