// Run against a private preview, with every POST intercepted.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const base=process.env.BOARDED_PREVIEW||'http://127.0.0.1:49762/'
if(new URL(base).hostname!=='127.0.0.1')throw Error('Use local preview.')
const wk=process.argv.includes('webkit')
;(async()=>{
 const browser=await(wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
 const p=await browser.newPage({reducedMotion:'reduce'})
 const errors=[],payloads=[]
 p.setDefaultTimeout(5000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>{
  const q=r.request()
  if(!q.url().startsWith(base)){errors.push(q.url());return r.abort()}
  if(q.method()==='GET')return r.continue()
  if(q.url()===base+'preview/requests'){payloads.push(q.postData());return r.fulfill({json:{reference:'ABC12345'}})}
  errors.push(q.url());return r.abort()
 })
 const go=f=>p.goto(base+f)
 const click=s=>p.locator(s).click()
 const size=width=>p.setViewportSize({width,height:width<500?844:960})
 const check=async()=>{
  await p.evaluate(()=>document.fonts.ready)
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('body,.projects,.company,.compare,.scopeGrid button,.total,.localScope,.rushReview,.galleryBody,dialog,.thumbs button,.pair,.runs,.budget,.budgetFields')].filter(n=>n.offsetWidth&&n.scrollWidth>n.clientWidth+2).map(n=>n.className||n.nodeName)),[],p.url())
 }
 for(const l of [0,1]){
 const home=l?'fr.html':'index.html'
 await size(l?390:1366)
 await go(l?'villes.html':'cities.html')
 assert.equal(await p.locator('.cityRow').count(),145)
 await p.fill('#findCity','Toronto, ON')
 assert.equal(await p.locator('.cityRow:visible').count(),1)
 await p.fill('#findCity','Sherwood Park')
 await p.selectOption('#findService','2')
 await click('.cityRow button:visible')
 await click('dialog [data-lang]')
 assert.equal(await p.inputValue('[name=city]'),'Sherwood Park, AB')
 assert.equal(await p.inputValue('#service'),'2')
 await p.keyboard.press('Escape')
 await p.fill('#findCity','Banff')
 await click('#unlisted button')
 assert.equal(await p.inputValue('[name=city]'),'Banff')
 for(let k=0;k<5;k++){
  await go(home+'#projects')
  await click('[data-thumb="'+k+'"]')
  await click('.tools [data-lang]')
  assert.equal(await p.locator('[data-project]:visible').getAttribute('data-project'),String(k))
  await click('.tools [data-lang]')
  for(const width of [320,390,768,1366]){await size(width);await check()}
  await size(l?390:1366)
  await click('[data-example="'+k+'"]')
  assert.equal(await p.inputValue('[name=plan-qty]'),['3','3','40','40','24'][k])
  await click('#budget summary')
  await p.fill('[data-cost="0"]','10,50')
  await p.fill('[data-cost="1"]','35')
  const expected=[66.5,98,4403,1295,287][k]
  const subtotal=async()=>assert((await p.innerText('.total')).split('=')[1]?.replace(/\D/g,'')===String(expected*100),await p.innerText('.total'))
  await subtotal()
  await click('.tools [data-lang]')
  await subtotal()
  await click('.tools [data-lang]')
  for(const width of [320,390,768,1366]){await size(width);await check()}
  for(let z=0;z<3;z++){
   await size(z===1?390:1366)
   await click('[data-bundle="'+z+'"]')
   assert.equal(await p.inputValue('#service'),String(k))
   await check()
   await p.keyboard.press('Escape')
  }
  console.log('Passed',l,k)
 }
 await size(390)
 await go((l?'placardage-urgence-montreal':'emergency-board-up-toronto')+'.html#urgent')
 await check()
 assert((await p.locator('[data-rush-review]').boundingBox()).y<800)
 await click('[data-rush-review]')
 assert.equal(await p.locator('[name=phone]').getAttribute('aria-invalid'),'true')
 await p.fill('[name=phone]','5145550100')
 await p.fill('[name=person]','Test')
 await click('[data-rush-review]')
 await click('[data-submit-lead]')
 await p.waitForSelector('.receipt')
 await click('.dialogbody [data-close]');await click('.previewCounts summary');const counter=await p.innerText('#actionCounts');console.log('counts',counter)
 assert(counter.includes('accepted')&&!counter.includes('Test')&&!counter.includes('514'))
 await go((l?'palissades-chantier-montreal':'construction-hoarding-toronto')+'.html')
 await p.fill('[name=plan-qty]','40')
 await p.fill('[name=plan-height]','8')
 await click('#controls .runs summary')
 await p.fill('[name=plan-run2]','12')
 await p.fill('[name=plan-rise2]','6')
 assert((await p.innerText('#result')).includes('392'))
 await click('.planner [data-quote]')
 await p.fill('[name=person]','Test')
 await p.fill('[name=phone]','5145550100')
 await click('dialog [type=submit]')
 assert((await p.innerText('dl')).includes('392'))
 await click('[data-submit-lead]')
 await p.waitForSelector('.receipt')
 assert(payloads.at(-1).includes('392'))
 }
 assert.deepEqual(errors,[])
 assert.equal(payloads.length,4)
 console.log('All bilingual comparison, gallery, budget, directory, callback, tracking and wall area checks passed.')
 }finally{await browser.close()}
})()
