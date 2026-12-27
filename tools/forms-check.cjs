// Real multipart requests go only to an isolated, temporary loopback inbox.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process')
const sharp=require('sharp')
const wk=process.argv.includes('webkit'),port=wk?49766:49765,base='http://127.0.0.1:'+port+'/'
const inbox=fs.mkdtempSync(path.join(os.tmpdir(),'boarded-inquiry-'))
const server=spawn('python',['preview.py','--port',String(port),'--inbox',inbox],{stdio:'inherit'})
const {catalog,pages,places,pathFor,locationLabel}=new Function(['content','pages','places','cities'].map(n=>fs.readFileSync('site/'+n+'.js','utf8')).join('\n')+';return {catalog,pages,places,pathFor,locationLabel}')()
const errors=[]
;(async()=>{
 const b=await (wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
 for(let k=0;k<35;k++){
  try{if((await fetch(base+'preview.js')).ok)break}catch{}
  await new Promise(r=>setTimeout(r,100))
 }
 const p=await b.newPage({reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(![base,'blob:','data:'].some(u=>r.url().startsWith(u)))errors.push('offsite request')})
 p.setDefaultTimeout(4500)
 const click=s=>p.locator(s).first().click(),field=k=>'#request [name="'+k+'"]'
 const fill=(key,v)=>p.fill(field(key),v)
 const shot=async name=>{if(!wk)await p.screenshot({path:'review/forms/'+name+'.jpg',quality:90})}
 const view=width=>p.setViewportSize({width,height:width>800?1010:844})
 const check=async label=>{
  const over=await p.evaluate(async()=>{
   await document.fonts.ready
   return [...document.querySelectorAll('dialog,.dialogtop,.dialogbody,.reply,.project,#request,.choices,.pair,fieldset,.actions,.planActions,body')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.className||e.tagName,e.scrollWidth-e.clientWidth])
  })
  if(over.length)errors.push([label,p.viewportSize().width,over])
 }
 const photo='site/assets/store.webp'
 const png=await sharp('site/assets/home.webp').resize(160).png().toBuffer()
 const jpeg=await sharp('site/assets/site.webp').resize(160).withExif({IFD0:{Artist:'Test'}}).jpeg().toBuffer()
 const image=(name,mimeType,buffer)=>({name,mimeType,buffer})
 for(let i=0;i<5;i++)for(const l of [0,1]){
  const city=i<3?places.find(c=>c.key===(l?'montreal':'toronto')):null
  const url=pathFor(i,l,city),cityText=city?locationLabel(city,l):'Calgary, AB'
  await view(1440)
  await p.goto(base+url+(i===0?'#urgent':'#quote'))
  assert.equal(await p.inputValue('#service'),String(i))
  assert.equal(await p.inputValue(field('city')),city?cityText:'')
  await p.locator('.leadHead img').evaluate(e=>e.decode())
  for(const w of [320,390,540,683,760,768,820,901,1024,1366,1920,2560,3440]){
   await view(w)
   await check('form '+i+' '+l)
   if(w===390||w===1366)await shot(i+'-'+l+'-'+w)
  }
  await view(l===Number(wk)?390:1366)
  if(!city)await fill('city',cityText)
  if(i===0)assert(await p.isChecked('[name=urgency][value="0"]'))
  else await fill('date','2035-04-09')
  await p.selectOption(field('kind'),'0')
  await click(field('pick'))
  await fill('qty','3')
  if(i===1)await p.selectOption(field('frequency'),'2')
  if(i===2)await fill('height','8')
  if(i===3)await fill('width','12')
  if(i===4)await fill('engraving','Été & hiver')
  await fill('person','Test')
  if(i&&l){
   await click('[name=contact][value=email]')
   await click('[type=submit]')
   assert.equal(await p.getAttribute('[name=email]','aria-invalid'),'true')
   await fill('email','test@example.ca')
  }else{
   assert.equal(await p.locator('[name=email]').evaluate(el=>el.required),false)
   await fill('phone','4165550102')
  }
  await p.fill('textarea','Test <img> & é')
  await p.setInputFiles('#files',[image('exemple.png','image/png',png),image('photo.jpg','image/jpeg',jpeg)])
  await p.waitForSelector('#thumbs img')
  await p.setInputFiles('#files',photo)
  await p.waitForFunction(()=>!document.querySelector('[type=submit]').disabled)
  await click('dialog [data-lang]')
  assert.equal(await p.locator('#thumbs img').count(),3)
  assert.equal(await p.inputValue(field('kind')),'0')
  await click('dialog [data-lang]')
  await click('[type=submit]')
  assert.equal(await p.locator('dl img').count(),0)
  assert((await p.innerText('dl')).includes(cityText))
  await check('review '+i+' '+l)
  await click('[data-view=form]')
  assert.equal(await p.locator('#thumbs img').count(),3)
  await click('[type=submit]')
  if(i===0&&!l){
   await p.route('**/preview/requests',r=>r.fulfill({status:503}),{times:1})
   await click('[data-submit-lead]')
   await p.waitForSelector('#sendError:visible')
   assert.equal(await p.locator('#thumbs img').count(),3)
   assert.equal(fs.readdirSync(inbox).length,0)
  }
  const [response]=await Promise.all([p.waitForResponse(r=>r.request().method()==='POST'),p.evaluate(()=>{const b=document.querySelector('[data-submit-lead]');b.click();b.click()})])
  assert.equal(response.status(),201,url+' submission '+response.status())
  await p.waitForSelector('.receipt')
  const ref=(await response.json()).reference
  assert.equal(await p.locator('dialog a.saveText').count(),0)
  const id=fs.readdirSync(inbox).find(f=>f.startsWith(ref.toLowerCase()))
  const stored=path.join(inbox,id)
  const data=JSON.parse(fs.readFileSync(path.join(stored,'request.json')))
  assert.equal(data.city,cityText);assert.equal(data.service,pages[i].path[0]);assert.equal(data.source,url)
  assert.equal(data.language,l?'fr-CA':'en-CA');assert.equal(data.notes,'Test <img> & é')
  assert.equal(data.email,i&&l?'test@example.ca':'')
  assert.equal(data.photos.length,3)
  for(const n of data.photos){
   const meta=await sharp(path.join(stored,n)).metadata()
   assert(!meta.exif)
  }
  assert.equal(fs.readdirSync(inbox).length,2*i+l+1)
  await click('.dialogbody [data-close]')
  await click('.planner [data-photo]')
  assert.equal(await p.locator('#thumbs img').count(),0)
  await click('[data-view=form]')
  assert.equal(await p.inputValue('#service'),String(i))
  console.log('Saved and checked',url)
 }
 await p.goto(base+'emergency-board-up-toronto.html#quote')
 await p.setInputFiles('#files',image('bad.png','image/png',Buffer.from('not an image')))
 await p.waitForSelector('#fileError:visible')
 await p.setInputFiles('#files',image('big.jpg','image/jpeg',Buffer.alloc(10000001)))
 assert(await p.isVisible('#fileError'))
 await p.setInputFiles('#files',[1,2,3,4,5].map(n=>image(n+'.png','image/png',png)))
 assert.equal(await p.locator('#thumbs img').count(),4)
 assert(await p.isVisible('#fileError'))
 await click('[data-remove]')
 await p.selectOption('#service','4')
 assert.equal(await p.locator('#thumbs img').count(),0)
 await p.selectOption('#service','0')
 assert.equal(await p.locator('#thumbs img').count(),3)
 await click('[data-close]')
 await p.evaluate(()=>visit(0,0,'',false,cityByKey.get('vancouver')))
 await click('.tools [data-quote]')
 assert.equal(await p.inputValue(field('city')),'Vancouver, BC')
 assert.equal(await p.locator('#thumbs img').count(),0)
 await click('[data-close]')
 await p.goBack()
 await click('.tools [data-quote]')
 assert.equal(await p.locator('#thumbs img').count(),3)
 await click('[data-close]')
 await p.evaluate(()=>visit(3,0))
 await click('.tools [data-quote]')
 assert.equal(await p.inputValue(field('city')),'Toronto, ON')
 assert.equal(await p.inputValue('#service'),'3')
 console.log('Size, count, decode, removal, isolation, history and product transfer passed')
 console.log('Issues',errors.slice(0,10));assert.deepEqual(errors,[])
 }finally{
  await b.close();server.kill()
  fs.rmSync(inbox,{recursive:true,force:true})
 }
})()

