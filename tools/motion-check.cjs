const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const wk=process.argv.includes('webkit'),remote=process.argv.includes('remote')
const base=remote?'https://boarded.ca/':'http://127.0.0.1:49762/'
const scenes={window:'cover-opening',door:'close-door',shop:'unroll',storm:'showers',fire:'flame-rise',house:'attic-light'}
const extraGuides={garage:'roll-down',fence:'plate-in',estimate:'key-press',report:'iris',wood:'engrave',rink:'rink-pass'}
const routes=[
 ['index','fr'],['broken-window','fenetre-cassee'],
 ['board-up-guides','guides-de-placardage'],
 ['emergency-board-up-toronto','placardage-urgence-toronto'],
 ['custom-cutting-boards','planches-a-decouper']
]
;(async()=>{
 const browser=await (wk?webkit:chromium).launch(wk?{}:{channel:'chrome'})
 try{
  const p=await browser.newPage({reducedMotion:'no-preference'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.addInitScript(()=>{
   window.played=[]
   document.addEventListener('animationstart',e=>window.played.push(e.animationName),true)
  })
  p.setDefaultTimeout(8000)
  for(const width of [390,1366]){
   await p.setViewportSize({width,height:850})
   for(const [i,pair] of routes.entries())for(const [lang,slug] of pair.entries()){
    await p.goto(base+(slug==='index'?'':slug+'.html'))
    assert.equal(await p.getAttribute('html','lang'),lang?'fr-CA':'en-CA')
    assert.equal(await p.locator('.bar .motionShield path').count(),3)
    assert.equal(await p.locator('.bar .motionShield circle').count(),5)
    assert(await p.locator('[href="tel:+18336969996"]').count())
    const expected=['shield-in','fasten']
    if(i===0)expected.push('headline-in')
    if(i<4){
     const scene=i===2?'.motionStreet':i===1?'.guideMast .motionWindow':'.caseOptions .motionWindow'
     await p.locator(scene).scrollIntoViewIfNeeded()
     await p.waitForSelector(scene+'.inView')
     if(i===2){
      expected.push('settle-sun','light-up','light-lamp','place-label')
      assert.equal(await p.locator('.guideStreet .spot').count(),3)
     }else{
      expected.push('cover-opening')
      assert.equal(await p.locator(scene+' .cover circle').count(),4)
     }
    }
    await p.waitForFunction(list=>list.every(name=>window.played.includes(name)),expected)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    assert(await p.evaluate(()=>{
     const ids=[...document.querySelectorAll('svg [id]')].map(e=>e.id)
     return new Set(ids).size===ids.length
    }),'duplicate SVG paint IDs')
    if(i===0||i===3){
     await p.locator('.caseOptions').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
     await p.waitForFunction(names=>names.every(name=>window.played.includes(name)),Object.values(scenes))
     assert.deepEqual(await p.locator('.caseOptions svg[data-scene].inView').evaluateAll(els=>els.map(e=>e.dataset.scene)),Object.keys(scenes))
    }
    if(i===2){
     for(const [key,animation] of Object.entries({...scenes,...extraGuides})){
      const link=p.locator('.readGuide').filter({has:p.locator('[data-scene="'+key+'"]')}).first()
      if(width===390)await link.focus()
      else await link.hover()
      await p.waitForFunction(name=>window.played.includes(name),animation)
     }
     for(const [key,animation] of Object.entries(extraGuides)){
      const scene='svg[data-scene="'+key+'"]'
      await p.locator('.readGuide').filter({has:p.locator(scene)}).first().click()
      const header=p.locator('.guideMast '+scene+'.inView')
      await header.waitFor({state:'visible'})
      assert(await header.evaluate((svg,name)=>svg.getAnimations({subtree:true}).some(a=>a.animationName===name),animation),key)
      assert.equal(await p.getAttribute('html','lang'),lang?'fr-CA':'en-CA')
      await p.locator('.guideMast .textlink').click()
     }
     // Returning from the last guide creates a new street scene on intersection.
     await p.waitForSelector('.motionStreet.inView')
    }
    if(i===0||i===3){
     const choice=p.locator('.caseOptions button').first()
     await choice.focus()
     await p.keyboard.press('Enter')
     assert.equal(await choice.getAttribute('aria-expanded'),'true')
    }
    if(i===1||i===2){
     await p.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running'))
    }
    await p.emulateMedia({reducedMotion:'reduce'})
    assert(await p.evaluate(()=>[...document.querySelectorAll('[data-scene]')].every(s=>!s.getAnimations({subtree:true}).length)))
    await p.locator('.tools .lang').first().click()
    await p.waitForSelector('html[lang="'+(lang?'en':'fr')+'-CA"]')
    assert(await p.evaluate(()=>[...document.querySelectorAll('.motionShield path,.motionWindow .cover,.motionStreet .sun,.motionStreet .light,.intro em')].every(el=>{
     const style=getComputedStyle(el)
     return style.animationName==='none'&&style.opacity==='1'
    })))
    await p.emulateMedia({reducedMotion:'no-preference'})
    console.log(slug,width,'passed')
   }
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
