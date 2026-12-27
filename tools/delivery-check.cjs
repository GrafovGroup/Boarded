// Every URL is intercepted. The production hostname never leaves Playwright.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),{spawnSync}=require('node:child_process'),sharp=require('sharp')
const {pages,places,pathFor}=new Function(['content','pages','places','cities'].map(n=>fs.readFileSync('site/'+n+'.js','utf8')).join('\n')+';return {pages,places,pathFor}')()
const wk=process.argv.includes('webkit')
;(async()=>{
 const browser=await (wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
 const p=await browser.newPage({reducedMotion:'reduce',serviceWorkers:'block'})
 p.setDefaultTimeout(6500)
 const jpeg=await sharp('site/assets/site.webp').resize(180).withExif({IFD0:{Artist:'Test'}}).jpeg().toBuffer()
 let service,language,count=0,errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route(/^https?:/,async route=>{
  const req=route.request(),url=new URL(req.url()),path=url.pathname
  if(url.origin!=='https://boarded.ca'){errors.push(url.origin);return route.abort()}
  if(path==='/preview.js')return route.fulfill({body:'window.boardedDelivery=true',contentType:'application/javascript'})
  if(!fs.existsSync('site'+path))return route.fulfill({status:404})
  return route.fulfill({path:'site'+path})
 })
 // WebKit route interception can omit multipart file bytes. Serialize the Request in the page.
 await p.exposeFunction('testDelivery',(contentType,header,bytes)=>{
  assert.equal(header,'quote')
  const res=spawnSync('.venv/bin/python',['tools/delivery-check.py',contentType,service,language],{input:Buffer.from(bytes),encoding:'utf8'})
  if(res.status!==0){errors.push(res.stderr);console.error(res.stderr);throw Error('test delivery failed')}
  count++
  return res.stdout
 })
 await p.addInitScript(()=>{
  window.fetch=async(url,init)=>{
   if(url!=='/api/requests')throw Error('unexpected request')
   const req=new Request(url,init)
   const response=await window.testDelivery(req.headers.get('content-type'),req.headers.get('x-boarded-request'),Array.from(new Uint8Array(await req.arrayBuffer())))
   return new Response(response,{status:201,headers:{'Content-Type':'application/json'}})
  }
 })
 for(let i=0;i<5;i++)for(const l of [0,1]){
  service=pages[i].path[0];language=l?'fr':'en'
  const city=i<3?places.find(c=>c.key==='montreal'):null
  await p.setViewportSize({width:l===Number(wk)?390:1366,height:900})
  await p.goto('about:blank')
  await p.goto('https://boarded.ca/'+pathFor(i,1-l,city)+(i?'#quote':'#urgent'))
  if(!city)await p.fill('[name=city]','Montréal, QC')
  await p.fill('[name=person]','Test')
  if(i&&l)await p.click('[name=contact][value=email]')
  else await p.fill('[name=phone]','5145550111')
  if(l)await p.fill('[name=email]','sample@example.org')
  await p.fill('[name=note]','Été 2030')
  if(i!==3)await p.setInputFiles('#files',['private.jpg','photo.jpg'].map(name=>({name,mimeType:'image/jpeg',buffer:jpeg})))
  if(i!==3)await p.waitForSelector('#thumbs img').catch(async e=>{console.log(errors,await p.innerText('#fileError'));throw e})
  await p.click('dialog [type=submit]')
  await p.click('dialog [data-lang]')
  assert.equal(await p.locator('html').getAttribute('lang'),l?'fr-CA':'en-CA')
  assert(!/confirmation/i.test(await p.innerText('dialog')))
  assert.equal(await p.locator('#thumbs img').count(),i===3?0:2)
  await p.click('[data-submit-lead]')
  await p.waitForSelector('.receipt')
  assert((await p.textContent('#dialogTitle')).includes(l?'Demande reçue':'Request received'))
  assert(!/email|courriel/i.test(await p.innerText('.dialogbody')))
  console.log(service,language,'passed')
 }
 assert.equal(count,10)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
