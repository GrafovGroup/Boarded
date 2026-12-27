// Verify the guided entry paths, using only the local preview and synthetic details.
const assert=require('node:assert/strict'),{chromium,webkit}=require('playwright')
const wk=process.argv.includes('webkit')
const root='http://127.0.0.1:49762/'
;(async()=>{
 const b=await (wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
 const p=await b.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 await p.route('**/*',r=>r.request().url().startsWith(root)&&r.request().method()==='GET'?r.continue():r.abort())
 async function widthOK(){
  assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.caseOptions button,.caseAnswer,.quoteInfo,.project,.reply,dialog,.guideTabs')].every(e=>!e.offsetWidth||e.scrollWidth<=e.clientWidth+1)),p.url()+' '+p.viewportSize().width)
 }
 for(const [l,page] of ['emergency-board-up-toronto','placardage-urgence-toronto'].entries()){
  for(let k=0;k<6;k++){
   const width=[320,390,744,1024,1160,1366][l?5-k:k]
   await p.setViewportSize({width,height:800})
   await p.goto(root+page+'.html')
   await p.click('[data-situation="'+k+'"]')
   await widthOK()
   const active='.caseAnswer:not([hidden]) '
   assert.equal(await p.locator(active.trim()).count(),1)
   await p.click(active+'[data-case-photo]')
   assert((await p.innerText('.context')).includes('Toronto'))
   await p.click('[data-view=form]')
   const check=async()=>{
    assert.equal(await p.inputValue('#service'),k===5?'1':'0')
    assert.equal(await p.inputValue('[name=city]'),'Toronto, ON')
    if(k<5)assert(await p.isChecked('[name=urgency][value="0"]'))
    if(k<3)assert(await p.isChecked('[name=pick][value="'+k+'"]'))
    else assert.equal(await p.inputValue('[name=kind]'),['2','3','0'][k-3])
    await widthOK()
   }
   await check()
   await p.check('[name=preference][value="0"]')
   await p.click('dialog [data-lang]')
   await check()
   assert(await p.isChecked('[name=preference][value="0"]'))
   await p.click('[data-close]')
   await p.click(active+'.orange')
   await check()
   await p.click('[data-close]')
   await p.click('[data-situation="'+k+'"]')
   if(width<740){
    await p.locator('#pricing').evaluate(el=>el.scrollIntoView())
    await p.click('.quickActions [data-photo]')
    assert((await p.innerText('.context')).includes('Toronto'))
    await p.click('[data-close]')
   }
  }
  console.log(page,'six situations, photo and direct requests passed')
 }
 for(const page of ['index','fr','guides-de-placardage','board-up-guides','board-up-insurance-records','dossier-assurance-placardage','board-up-cost','prix-du-placardage']){
  await p.goto(root+page+'.html')
  for(const width of [320,380,540,740,841,1131,1440]){
   await p.setViewportSize({width,height:830})
   await widthOK()
  }
 }
 assert.deepEqual(errors,[])
 console.log('Responsive checks passed')
 }finally{await b.close()}
})()
