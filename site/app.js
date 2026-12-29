'use strict'
const $ = (s,root=document)=>root.querySelector(s)
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s))
const dialog = $('#dialog')
let lang = document.documentElement.lang.startsWith('fr')?1:0
let mode='', current=0
const t=(en,fr)=>lang?fr:en
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const shared = {person:'',phone:'',email:'',city:'',nearby:''}
const empty = ()=>({attempt:null,run2:'',rise2:'',run3:'',rise3:'',rates:['',''],qty:'',width:'',height:'',wood:'',engraving:'',frequency:'',kind:'',date:'',note:'',contact:'phone',selected:[],preferences:[],files:[],urgent:false})
let drafts=catalog.map(empty)
function closeNav(){
 $$('.drop,.mobile').forEach(b=>b.setAttribute('aria-expanded',false))
 $$('.submenu').forEach(m=>m.hidden=true)
 $('#nav').classList.remove('show')
 $('.mobile').innerHTML=icon('Menu',27)
}
let route=Number($('#page').dataset.page)
const cityByKey=new Map(places.map(city=>[city.key,city]))
const directoryByKey=new Map(directoryPlaces.map(c=>[c.key,c]))
const savedLocations=new Map()
let contextKey=null
function activateDraft(key,defaultCity=''){
 if(contextKey===key)return
 if(contextKey!==null)savedLocations.set(contextKey,{city:shared.city,nearby:shared.nearby,drafts})
 contextKey=key
 const saved=savedLocations.get(key)
 drafts=saved?.drafts||catalog.map(empty)
 shared.city=saved?.city??defaultCity
 shared.nearby=saved?.nearby||''
}
function clearDrafts(){
 for(const group of [drafts,...Array.from(savedLocations.values(),s=>s.drafts)]){
  for(const d of group){
   d.files.forEach(f=>URL.revokeObjectURL(f.url))
   Object.assign(d,empty())
  }
 }
 for(const k in shared) shared[k]=''
 savedLocations.clear()
 if(place)shared.city=locationLabel(place,lang)
 current=0
}
const filters={q:'',region:'',service:''}
let place=cityByKey.get($('#page').dataset.place)||null
function setPlace(next,l,origin=next){
 place=next
 activateDraft(origin?.key||'',origin?locationLabel(origin,l):'')
 if(origin&&(!shared.city||[0,1].some(j=>shared.city===locationLabel(origin,j))))shared.city=locationLabel(origin,l)
}
function syncRoad(){
 if(!place||!$('#nearby'))return
 $('#nearby').value=shared.nearby
 $$('[data-road]').forEach(b=>b.setAttribute('aria-pressed',String(place.roads[Number(b.dataset.road)][0]===shared.nearby)))
}
function updateFinder(){
 if(route!==-2)return
 const q=normalizePlace(filters.q)
 let count=0
 for(const section of $$('.region')){
  const code=section.dataset.code
  let any=false
  for(const row of $$('.cityRow',section)){
   const c=directoryByKey.get(row.dataset.key)
   row.hidden=(filters.region&&filters.region!==code)||!matchesCity(c,q)
   if(!row.hidden){count++;any=true}
   for(const a of $$('[data-item]',row))a.hidden=!!filters.service&&a.dataset.item!==filters.service
  }
  section.hidden=!any
 }
 $('.finder').classList.toggle('filtered',!!filters.service)
 $('#matches').textContent=count+' '+(count===1?t('location','ville'):t('locations','villes'))
 $('#unlisted').hidden=count!==0
}
// Run each illustration once, when visible. Disconnect old nodes on navigation.
const motionSetting=matchMedia('(prefers-reduced-motion: reduce)')
const sceneObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(isIntersecting&&target.isConnected){
   target.classList.add('inView')
   sceneObserver.unobserve(target)
  }
 }
},{threshold:0.18}):null
// Leave room below the icons for the fixed mobile call and photo controls.
// Stagger steps arriving together, but start a single visible step immediately.
const stepObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 let order=0
 for(const {target,intersectionRatio} of entries){
  if(!target.isConnected||intersectionRatio<.6||motionSetting.matches)continue
  target.dataset.order=order++
  target.classList.add('inView')
  stepObserver.unobserve(target)
 }
},{rootMargin:'0px 0px -76px 0px',threshold:.6}):null
function watchSteps(restart=false){
 stepObserver?.disconnect()
 const replay=$('.replaySteps')
 if(!replay)return
 replay.hidden=motionSetting.matches
 const steps=$$('.process .step')
 for(const step of steps)step.classList.remove('inView')
 if(replay.hidden)return
 // Commit the resting state before replaying, even during a previous run.
 if(restart)replay.getBoundingClientRect()
 steps.forEach((step,i)=>{
  if(stepObserver)stepObserver.observe(step)
  else{
   step.dataset.order=i
   step.classList.add('inView')
  }
 })
}
function syncScenes(){
 sceneObserver?.disconnect()
 watchSteps()
 if(motionSetting.matches)return
 // A guide thumbnail and an incident button can share the same artwork.
 // Give each copy its own SVG paint IDs and leave the static fallback intact
 // when motion is disabled.
 for(const [index,img] of $$('img[data-scene]').entries()){
  const name=img.dataset.scene
  const art=motionArt[name]
  if(!art)continue
  const template=document.createElement('template')
  template.innerHTML=art.replaceAll('id="','id="scene'+index+'-').replaceAll('url(#','url(#scene'+index+'-')
  const scene=template.content.firstElementChild
  img.replaceWith(scene)
 }
 for(const scene of $$('svg[data-scene],.motionStreet')){
  if(scene.closest('.readGuide'))continue
  if(!sceneObserver)scene.classList.add('inView')
  else sceneObserver.observe(scene)
 }
}
syncScenes()
motionSetting.addEventListener?.('change',syncScenes)
// Preview a guide on deliberate hover or keyboard focus. Let visitors replay
// a completed card without changing its expanded state or intercepting taps.
function previewScene(event){
 if(motionSetting.matches||event.pointerType==='touch')return
 const trigger=event.target.closest('.readGuide,[data-situation]')
 if(!trigger||trigger.contains(event.relatedTarget))return
 const scene=$('svg[data-scene]',trigger)
 if(!scene||scene.getAnimations?.({subtree:true}).length)return
 if(scene.classList.contains('inView')){
  scene.classList.remove('inView')
  scene.getBoundingClientRect()
 }
 scene.classList.add('inView')
}
document.addEventListener('pointerover',previewScene)
document.addEventListener('focusin',previewScene)
function syncGuides(){
 if(route!==-3)return
 let count=0
 for(const link of $$('[data-topic]')){
  link.hidden=guideFilter!==0&&Number(link.dataset.topic)!==guideFilter
  if(!link.hidden)count++
 }
 for(const button of $$('[data-filter-guide]'))button.setAttribute('aria-pressed',String(Number(button.dataset.filterGuide)===guideFilter))
 $('.guideTabs [role=status]').textContent=count+' guides'
}
syncGuides()
function syncFinder(){
 if(route!==-2)return
 $('#findCity').value=filters.q
 $('#findRegion').value=filters.region
 $('#findService').value=filters.service
 updateFinder()
}
document.addEventListener('input',e=>{
 if(e.target.id==='nearby'){
  shared.nearby=e.target.value
  syncRoad()
 }
 if(e.target.closest('.filters')){
  filters.q=$('#findCity').value
  filters.region=$('#findRegion').value
  filters.service=$('#findService').value
  updateFinder()
 }
})
setPlace(place,lang)
const previousLocation=()=>({route,lang,city:place?.key,context:directoryByKey.has(contextKey)?contextKey:null})
const onDisk=location.protocol==='file:'
const atStart=()=>history.replaceState(previousLocation(),'',location.href)
atStart()
function webPath(i,l,city){
 const file=pathFor(i,l,city)
 return window.boardedDelivery&&file==='index.html'?'/':file
}
function expandSituation(key){
 for(const btn of $$('[data-situation]')){
  const active=btn.dataset.situation===key
  btn.setAttribute('aria-expanded',String(active))
  document.getElementById(btn.getAttribute('aria-controls')).hidden=!active
 }
}
function caseRequest(index,photo=false){
 const pick=situations[index]
 current=pick.service||0
 const draft=drafts[current]
 if(pick.opening!=null&&!draft.selected.includes(pick.opening))draft.selected.push(pick.opening)
 if(pick.cause!=null||pick.kind!=null)draft.kind=String(pick.cause??pick.kind)
 if(current===0)draft.urgent=true
 show(photo?'photos':'form')
}
function updateQuickActions(){
 const dock=$('.quickActions')
 if(!dock||innerWidth>740)return
 const lead=$('.hero,.detailHero,.guideMast')
 const answer=$('.caseAnswer:not([hidden])')?.getBoundingClientRect()
 const inCase=answer&&answer.bottom>0&&answer.top<innerHeight
 dock.hidden=!lead||lead.getBoundingClientRect().bottom>0||inCase||$('footer').getBoundingClientRect().top<innerHeight
}
window.addEventListener('scroll',updateQuickActions,{passive:true})
window.addEventListener('resize',updateQuickActions)
window.addEventListener('pageshow',updateQuickActions)
function renderPage(i,l,preserve=false,city=null,origin=city){
 const previewIndex=preserve?$('[data-project]:not([hidden])')?.dataset.project:null
 const expandedRuns=preserve&&$('#controls .runs')?.open
 const selectedCase=preserve?$('[data-situation][aria-expanded=true]')?.dataset.situation:null
 // Free-text location drafts stay in memory during a language change.
 if(!(preserve&&i===-2&&contextKey?.startsWith('unlisted:')))setPlace(city,l,origin)
 const expanded=preserve?new Set($$('details[open]').map(x=>x.id)):null
 const anchor=preserve?$$('header,main>section,main>article,footer').find(el=>el.getBoundingClientRect().bottom>0):null
 const offset=anchor?.getBoundingClientRect().top||0
 route=i
 lang=l
 const meta=pageMeta(i,l,city)
 document.documentElement.lang=t('en-CA','fr-CA')
 document.title=meta.title
 $('meta[name=description]').content=meta.description
 $('link[rel=canonical]').setAttribute('href',webPath(i,l,city))
 $$('link[rel=alternate]').forEach((link,k)=>link.setAttribute('href',webPath(i,k===1?1:0,city)))
 const page=$('#page')
 page.dataset.page=i
 page.dataset.place=city?.key||''
 page.innerHTML=layout(l,i,city)
 previewCounts()
 syncScenes()
 if(previewIndex!=null)showProject(Number(previewIndex))
 if(selectedCase!=null)expandSituation(selectedCase)
 updateQuickActions()
 syncGuides()
 const canonical=$('link[rel=canonical]')
 if(window.boardedDelivery){
  canonical.href=new URL(webPath(i,l,city),location.href).href
  for(const [key,value] of Object.entries({title:meta.title,description:meta.description,url:canonical.href,locale:l?'fr_CA':'en_CA',type:i<-3?'article':'website',image:location.origin+'/assets/'+(meta.image||'boarded')+'.webp'})){
   $('meta[property="og:'+key+'"]').content=value
  }
  const structured=$('script[type="application/ld+json"]')
  const {isPartOf}=JSON.parse(structured.textContent)
  structured.textContent=JSON.stringify(schemaFor(i,l,meta,canonical.href,isPartOf.url,city))
 }
 syncFinder()
 syncRoad()
 syncPlanner()
 if(expanded)for(const item of $$('details[id]'))item.open=expanded.has(item.id)
 if(expandedRuns&&$('#controls .runs'))$('#controls .runs').open=true
 if(anchor?.id)window.scrollBy({top:$('#'+anchor.id).getBoundingClientRect().top-offset,behavior:'instant'})
 if(dialog.open)show(mode,true)
}
function visit(i,l,hash='',replace=false,city=null){
 // Products and guides have national URLs. Carry a previously selected city in memory only.
 const origin=city||(i>=3||i<=-3||hash==='#projects'||replace?directoryByKey.get(contextKey):null)
 const target=webPath(i,l,city)+hash, state={route:i,lang:l,city:city?.key,context:origin?.key||''}
 const method=replace?'replaceState':'pushState'
 try{history[method](state,'',target)}
 catch(err){
  if(!onDisk||err.name!=='SecurityError')throw err
  if(!replace){location.href=target;return}
  // Some browsers restrict file URL changes. Keep the in-memory draft intact.
  history.replaceState(state,'',location.href)
 }
 renderPage(i,l,replace,city,origin)
 if(!replace){
  $('#main').focus({preventScroll:true})
  const targetSection=hash&&document.getElementById(hash.slice(1))
  if(targetSection)targetSection.scrollIntoView({behavior:'instant'})
  else window.scrollTo({top:0,behavior:'instant'})
 }
}
function switchLanguage(){
 const focusLanguage=document.activeElement.matches('header .lang')
 visit(route,1-lang,location.hash,true,place)
 if(focusLanguage&&!dialog.open)$('header .lang').focus({preventScroll:true})
}
window.addEventListener('popstate',e=>{
 if(dialog.open)dialog.close()
 const state=e.state
 if(state&&Number.isInteger(state.route)){
  if(state.route!==route||state.lang!==lang||state.city!==place?.key||state.context!==contextKey)renderPage(state.route,state.lang,false,cityByKey.get(state.city)||null,directoryByKey.get(state.context)||null)
 }else atStart()
})
function syncPlanner(){
 if(route<0)return
 $$('[data-cost]').forEach(el=>el.value=drafts[route].rates[el.dataset.cost])
 $('#controls').innerHTML=planControls(route,lang,drafts[route])
 drawPlan()
}
function drawPlan(){
 updateBudget()
 $('#diagram').innerHTML=diagram(route,lang,drafts[route])
 $('#result').innerHTML=calculation(route,lang,drafts[route])
}
function changeOption(i,el,group,key){
 const d=drafts[i],prefix=group===dialog?'':'plan-'
 const options=$$('input[name="'+prefix+'pick"]',group)
 if(key==='pick'){
  if(i===3&&el.checked){
   if(el.value==='0')options.slice(1).forEach(o=>o.checked=false)
   else options[0].checked=false
  }
  if(i===1&&!options[2].checked){
   d.frequency=''
   $('select[name="'+prefix+'frequency"]',group).value=''
  }
 }else{
  d[key]=el.value
  if(i===1&&key==='frequency'&&el.value)options[2].checked=true
 }
 d.selected=options.filter(o=>o.checked).map(o=>Number(o.value))
}
document.addEventListener('input',e=>{
 const el=e.target
 if(!el.closest('#controls'))return
 changeOption(route,el,$('#controls'),el.name.slice(5))
 const invalid=$$('#controls input[type=number]').filter(x=>!x.validity.valid)
 for(const field of $$('#controls input[type=number]'))field.setAttribute('aria-invalid',String(invalid.includes(field)))
 $('#planError').textContent=invalid.length?t('Enter whole numbers from 1 to 999999.','Entrez des nombres entiers de 1 à 999999.'):''
 drawPlan()
})
function requestQuote(urgent=false,photo=false,selected=null,item=null){
 current=route<-3?guideAt(route).service:route===-2?Number(filters.service||0):route<0?0:route
 if(route===-2){
  const term=normalizePlace(filters.q)
  const match=selected||(term&&directoryPlaces.find(c=>(!filters.region||filters.region===c.code)&&matchesCity(c,term,true)))
  if(item!=null)current=Number(item)
  const typed=!match&&!$('#unlisted').hidden?filters.q.trim():''
  const draftKey=match?.key||(typed?'unlisted:'+filters.region+':'+typed.toLowerCase():'')
  activateDraft(draftKey,match?locationLabel(match,lang):typed)
  if(!shared.city)shared.city=match?locationLabel(match,lang):typed
 }
 if(urgent)drafts[0].urgent=true
 show(photo?'photos':'form')
}
dialog.addEventListener('close',()=>{syncPlanner();syncRoad()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open){
  const toggle=$('.mobile[aria-expanded=true]')||$('.drop[aria-expanded=true]')
  closeNav()
  toggle?.focus()
 }
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeNav()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(b?.matches('.mobile')){
  const open=!$('#nav').classList.contains('show')
  closeNav()
  $('#nav').classList.toggle('show',open)
  b.setAttribute('aria-expanded',open)
  b.innerHTML=icon(open?'X':'Menu',27)
  if(open) $('.drop').focus({preventScroll:true})
  return
 }
 if(b?.matches('.drop')){
  const open=b.getAttribute('aria-expanded')==='false'
  $$('.drop').forEach(x=>{
   x.setAttribute('aria-expanded',x===b&&open)
   x.nextElementSibling.hidden=x!==b||!open
  })
  return
 }
 if(!e.target.closest('nav')||b)closeNav()
 if(e.target===dialog&&!sending){
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 }
 if(!b)return
 const a=b.dataset
 if(dialog.open&&sending)return
 if('thumb'in a||'turn'in a){showProject('thumb'in a?Number(a.thumb):Number($('[data-project]:not([hidden])').dataset.project)+Number(a.turn));return}
 if('example'in a){exampleRequest(Number(a.example));return}
 if('bundle'in a){chooseBundle(Number(a.bundle));return}
 if(b.matches('.replaySteps')){watchSteps(true);return}
 if(b.tagName==='A'&&(b.protocol==='tel:'||b.target||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0))return
 if('situation'in a){
  const next=b.getAttribute('aria-expanded')==='true'?null:a.situation
  expandSituation(next)
  updateQuickActions()
  if(next!==null){
   const answer=document.getElementById(b.getAttribute('aria-controls'))
   if(answer.getBoundingClientRect().bottom>innerHeight-82)answer.scrollIntoView({block:'nearest'})
  }
  return
 }
 if('caseRequest'in a){caseRequest(Number(a.caseRequest),'casePhoto'in a);return}
 if('filterGuide'in a){guideFilter=Number(a.filterGuide);syncGuides();return}
 if('print'in a){window.print();return}
 if('lang'in a){e.preventDefault();switchLanguage();return}
 if('reset'in a){
  Object.assign(filters,{q:'',region:'',service:''})
  syncFinder()
  $('#findCity').focus()
  return
 }
 if('road'in a){
  const street=place.roads[Number(a.road)][0]
  shared.nearby=street===shared.nearby?'':street
  syncRoad()
  return
 }
 if(b.tagName==='A'&&!b.getAttribute('href').startsWith('#')){
  const file=b.pathname.split('/').pop()
  const directory=file===pathFor(-2,lang)
  const guide=[guideIndex,...guides].findIndex(g=>file===g.path[lang]+'.html')
  const i=guide>=0?-3-guide:directory?-2:'item'in a?Number(a.item):pages.findIndex((p,k)=>file===pathFor(k,lang)||file.startsWith(p.path[lang]+'-'))
  const chosen=i>=0&&i<3?(places.find(p=>pathFor(i,lang,p)===file)||(route<=-3?cityByKey.get(contextKey):null)):null
  if(directory){
   filters.service=a.directory||''
   filters.q=''
   filters.region=''
  }
  e.preventDefault()
  visit(i,lang,b.hash,false,chosen||null)
  return
 }
 if('urgent'in a||'photo'in a)requestQuote('urgent'in a,'photo'in a)
 if('inquiry'in a)requestQuote(false,false,directoryByKey.get(a.inquiry),a.item)
 if('quote'in a)requestQuote()
 if('close'in a)dialog.close()
 if('view'in a)show(a.view)
 if('remove'in a){
  URL.revokeObjectURL(drafts[current].files.splice(Number(a.remove),1)[0].url)
  updatePhotos()
  $('#files')?.focus()
 }
 if('save'in a)saveCopy()
 if('rushReview'in a)$('#request').requestSubmit()
 if('submitLead'in a)submitLead()
 if('clear'in a){
  clearDrafts()
  dialog.close()
 }
})

function showProject(k){
 k=(k+catalog.length)%catalog.length
 $$('[data-project]').forEach(el=>el.hidden=Number(el.dataset.project)!==k)
 $$('[data-thumb]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.thumb)===k)))
}
function chooseBundle(k){
 const d=drafts[route],[,,options,prefs]=bundles[route][k]
 d.selected=[...options]
 d.preferences=[...prefs]
 if(route===1){
  d.frequency=k?(d.frequency||'1'):''
  if(k>0&&!d.qty)d.qty='1'
 }
 if(route===4&&!k&&!d.qty)d.qty='1'
 requestQuote()
}
function exampleRequest(i){
 const d=drafts[i]
 const samples=[
  {qty:'3',selected:[1,2],preferences:[0,1]},
  {qty:'3',selected:[2],frequency:'1',preferences:[0,1]},
  {qty:'40',height:'8',run2:'12',rise2:'8',selected:[0,2],preferences:[0]},
  {qty:'40',width:'20',selected:[0],preferences:[0,1]},
  {qty:'24',wood:'0',selected:[1],preferences:[0,1]}
 ]
 for(const [key,value] of Object.entries(samples[i]))if(!d[key]?.length)d[key]=value
 visit(i,lang,'#planner',false,i<3?cityByKey.get(contextKey)||null:null)
}
function updateBudget(){
 const result=$('#budget .total')
 if(!result||route<0)return
 const d=drafts[route],n=+d.qty,frequency=d.frequency
 const size=validNumber(n)?[n,frequency&&d.selected.includes(2)?n*[1,2,4][+frequency]:0,d.height&&wallArea(d),validNumber(d.width)?2*(n+Number(d.width)):0,n][route]:0
 const [rate,fixed]=d.rates.map(x=>x.trim().replace(',','.'))
 const valid=x=>/^\d{1,7}(\.\d{1,2})?$/.test(x)
 const format=x=>x.toLocaleString(t('en-CA','fr-CA'),{currency:'CAD',style:'currency'})
 const cents=x=>Math.round(+x*100)
 result.textContent=!size?t('Complete the measurements, quantity or visit schedule above.','Complétez les dimensions, la quantité ou la fréquence ci-dessus.'):
  !valid(rate)||+rate<=0||(fixed&&!valid(fixed))?t('Enter a positive rate and optional fees, with up to two decimal places.','Entrez un tarif positif et des frais facultatifs, avec deux décimales au maximum.'):
  !Number.isSafeInteger(size*cents(rate)+cents(fixed))?t('Check the quantities and rates.','Vérifiez les quantités et les tarifs.'):
  `${size.toLocaleString(t('en-CA','fr-CA'))} × ${format(+rate)} + ${format(+fixed)} = ${format((size*cents(rate)+cents(fixed))/100)}${route===1?t(' over four weeks',' sur quatre semaines'):''}`
}
document.addEventListener('input',e=>{
 if(!e.target.matches('[data-cost]'))return
 drafts[route].rates[e.target.dataset.cost]=e.target.value
 updateBudget()
})
updateBudget()

// Count actions, never identities. No customer-entered values, URL parameters, or draft IDs.
const actionCounts=new Map()
function recordAction(action,service){
 const category=route===-1?'home':route===-2?'directory':route<=-3?'guide':place?'local':route<3?'service':'product'
 const key=[action,lang?'fr':'en',category,pages[service]?.path[0]||'general'].join('.')
 actionCounts.set(key,(actionCounts.get(key)||0)+1)
 if(window.localIntake){
  const list=$('#actionCounts')
  if(list)list.textContent=Array.from(actionCounts,([k,v])=>k+' × '+v).join('\n')
  return
 }
 if(!window.boardedDelivery||!['https://boarded.ca','https://www.boarded.ca'].includes(location.origin)||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 const hit=new Image()
 hit.referrerPolicy='no-referrer'
 hit.src='/assets/event.svg?e='+key
}
document.addEventListener('click',e=>{
 if(e.target.closest('a[href^="tel:"]'))recordAction('call',route<-3?guideAt(route).service:route===-1?0:route)
},true)
function previewCounts(){
 if(!window.localIntake)return
 const panel=document.createElement('details')
 panel.className='previewCounts wrap'
 panel.innerHTML=`<summary>${t('Preview only · Interaction counts','Aperçu privé · Compteurs d’interactions')}</summary><p>${t('This page session only. Refresh to reset.','Session de cette page uniquement. Actualisez pour remettre à zéro.')}</p><pre id="actionCounts"></pre>`
 $('footer').after(panel)
 $('#actionCounts').textContent=Array.from(actionCounts,([k,v])=>k+' × '+v).join('\n')
}
previewCounts()
