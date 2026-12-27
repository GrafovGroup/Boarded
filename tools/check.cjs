const {chromium,webkit}=require('playwright'), assert=require('node:assert/strict')
const fs=require('node:fs')
const isWK=process.argv.includes('webkit')
const base=process.argv.includes('file')?'file://'+process.cwd()+'/site/':'http://127.0.0.1:49762/'
const problems=[]
;(async()=>{
const browser=await (isWK?webkit:chromium).launch(isWK?{}:{channel:'chrome'})
try{
for(const lang of ['en','fr']){
const p=await browser.newPage({reducedMotion:'reduce'})
p.setDefaultTimeout(3000)
p.on('pageerror',e=>problems.push(e.message))
p.on('console',m=>{if(m.type()==='error')problems.push(m.text())})
p.on('request',r=>{if(![base,'blob:','data:'].some(x=>r.url().startsWith(x)))problems.push(r.url())})
await p.goto(base+(lang==='en'?'index.html':'fr.html'))
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))})
const shot=async name=>{if(!isWK&&!process.argv.includes('file'))await p.screenshot({path:'review/'+name+'-'+lang+'.jpg',quality:90,fullPage:name.startsWith('full')})}
const check=async title=>{
 await p.waitForLoadState('load')
 await p.evaluate(()=>document.fonts.ready)
 const bad=await p.evaluate(()=>{
 const q=s=>document.querySelector(s)
 const over=[...document.querySelectorAll('body,header,.bar,.tools,nav,.hero,.intro,h1,h2,h3,.grid,.card,.btn,footer,dialog,.dialogbody,.choices,.pair,fieldset')].filter(i=>i.offsetWidth&&i.scrollWidth>i.clientWidth+2).map(i=>[i.tagName,i.className,i.scrollWidth-i.clientWidth])
 if(q('.logo').getBoundingClientRect().right>q('.tools').getBoundingClientRect().left)over.push('header collision')
 return over})
 if(bad.length)problems.push([lang,title,bad])
}
for(const w of [320,360,375,390,430,540,740,768,850,989,990,1024,1141,1280,1366,1440,1920,2560,3440,683]){
 await p.setViewportSize({width:w,height:w<600?844:960})
 await check(w)
 if([390,1440].includes(w)){await p.evaluate(()=>document.activeElement.blur());await shot('home'+w);await shot('full'+w)}
 if(w===320||w===1366||w===390){
 await p.click('.tools .black')
 await check('quote'+w)
 await p.keyboard.press('Escape')
 }
}
for(const w of [390,1440]){
 await p.setViewportSize({width:w,height:w<600?844:950})
 const click=s=>p.locator(s).first().click()
 const fill=(key,val)=>p.fill('input[name='+key+']',val)
 await click('[data-urgent]')
 assert(await p.isChecked('[name=urgency][value="0"]'))
 await click('[name=pick]')
 await fill('qty','2')
 await shot('urgent'+w)
 await click('button[type=submit]')
 assert(await p.isVisible('#error'))
 await fill('city','Toronto')
 await fill('person','Example')
 await fill('phone','123')
 await click('button[type=submit]')
 assert.equal(await p.getAttribute('[name=phone]','aria-invalid'),'true')
 await fill('email','test@example.ca');await fill('phone','416 555 0100')
 await click('dialog [data-lang]')
 assert.equal(await p.inputValue('[name=qty]'),'2')
 assert(await p.isChecked('[name=pick]'))
 await click('dialog [data-lang]')
 await click('button[type=submit]')
 await check('review')
 assert((await p.innerText('dl')).includes('Toronto'))
 await click('[data-view=form]')
 await click('[data-close]')
 await click('[data-photo]')
 await p.setInputFiles('#files',{name:'test.txt',mimeType:'text/plain',buffer:Buffer.from('x')})
 assert(await p.isVisible('#fileError'))
 await p.setInputFiles('#files','site/assets/store.webp')
 await p.waitForSelector('#thumbs img')
 await click('[data-view=form]')
 assert(await p.isVisible('#thumbs img'))
 await click('[data-remove]')
 assert.equal(await p.locator('#thumbs img').count(),0)
 await click('[data-close]')
 if(w<600)await click('.mobile')
 await click('.drop')
 await click('#menu-services [data-item="1"]')
 await check('menu')
 assert.equal(await p.getAttribute('#page','data-page'),'1')
 await click('header .logo')
 for(let i=0;i<5;i++){
  await click('.card [data-item="'+i+'"]')
  await check('detail'+i)
  await click('.planner [data-quote]')
  assert.equal(await p.inputValue('#service'),String(i))
  await click('[name=pick]')
  if(i===3){
    await fill('qty','40')
    await fill('width','20')
    assert((await p.innerText('output')).includes('120'))
    await p.selectOption('#service','4')
    await p.selectOption('#service','3')
    assert.equal(await p.inputValue('[name=width]'),'20')
  }
  await check('form'+i)
  if(!await p.inputValue('[name=person]')){await fill('person','Example');await fill('city','Toronto');await fill('email','test@example.ca');await fill('phone','4165550100')}
  await click('button[type=submit]')
  await p.waitForSelector('dl')
  await check('review'+i)
  if(i===4){
   const [download]=await Promise.all([p.waitForEvent('download'),click('[data-save]')])
   assert((await download.suggestedFilename()).endsWith('.txt'))
   await click('[data-clear]')
  }else await click('[data-close]')
  await click('header .logo')
 }
 await click('summary')
 assert(await p.locator('details').first().evaluate(e=>e.open))
 await click('summary')
 await click('header [data-lang]')
 await click('header [data-lang]')
 console.log(lang,w,'complete')
}
await p.close()
}
console.log('problems',JSON.stringify(problems).slice(0,1200))
assert.equal(problems.length,0)
}finally{await browser.close()}
})()
