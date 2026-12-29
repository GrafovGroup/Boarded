const sketches=[
 '<rect x="16" y="4" width="42" height="41"/><path d="M37 4V45M16 24H58M12 45H62M23 16L28 11M46 35L51 30"/>',
 '<path d="M19 45V3H55V45M12 45H62M24 45V8H50V45M44 28H46"/><path d="M30 13H44V23H30Z"/>',
 '<path d="M6 45V16M68 16V45M3 45H71M8 5H66L71 16H3ZM28 45V21H46V45M6 37H28M46 37H68M40 33H42M10 30L16 24M52 30L58 24"/>',
 '<path d="M10 45V20a27 17 0 0 1 54 0V45M5 45H69M29 25H45M37 17V33"/>'
]
function saveCopy(){
 const text=[t('Boarded.ca — Unsent draft','Boarded.ca — Brouillon non envoyé'),...rows().map(r=>r.join(' — ')),t('Images are listed by name only.','Seuls les noms des images sont inclus.')].join('\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
 a.download=t('Boarded-draft.txt','Boarded-brouillon.txt')
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

const localPreview=window.localIntake===true&&location.hostname==='127.0.0.1'
const liveIntake=window.boardedDelivery===true&&['https://boarded.ca','https://www.boarded.ca'].includes(location.origin)
const canCollect=localPreview||liveIntake
let sending=false, receipt=''
const formCopy=[
 {
  kind:['Cause of damage','Cause des dommages'],
  values:[['Break-in','Vandalism','Storm','Fire','Accident'],['Effraction','Vandalisme','Tempête','Incendie','Accident']],
  date:['Preferred visit','Visite souhaitée'],
  photos:['From a safe spot, show the whole frame and the damage. Leave out personal documents.','En lieu sûr, montrez le cadre entier et les dégâts. Évitez les documents personnels.'],
  notes:['Access, damage or an approximate size','Accès, dommages ou dimensions approximatives']
 },
 {
  kind:['Property type','Type de bâtiment'],
  values:[['House','Multi-unit building','Commercial','Industrial'],['Maison','Immeuble à logements','Commerce','Bâtiment industriel']],
  date:['Protection start date','Début de la protection'],
  photos:['Include entrances, windows or existing panels.','Montrez les entrées, les fenêtres ou les panneaux en place.'],
  notes:['How long will the property be vacant? Who needs access?','Durée de l’inoccupation et personnes ayant besoin d’un accès']
 },
 {
  kind:['Installation site','Lieu d’installation'],
  values:[['Indoor','Outdoor','Both'],['Intérieur','Extérieur','Les deux']],
  date:['Installation date','Date d’installation'],
  photos:['Add a site photo, a sketch or the proposed graphics.','Ajoutez une photo du chantier, un croquis ou un visuel.'],
  notes:['Gate locations, project dates or graphics','Accès, dates du chantier ou visuels']
 },
 {
  kind:['Yard surface','Surface du terrain'],
  values:[['Grass','Pavement','Deck','Other'],['Gazon','Surface pavée','Terrasse','Autre']],
  date:['Wanted by','Livraison souhaitée'],
  photos:['Show the yard, slope or existing rink parts.','Montrez le terrain, la pente ou les pièces de votre patinoire.'],
  notes:['Slope, available space or parts you already own','Pente, espace disponible ou pièces que vous avez déjà']
 },
 {
  kind:['Board size','Format de la planche'],
  values:[['Small','Medium','Large','Custom'],['Petit','Moyen','Grand','Sur mesure']],
  date:['Wanted by','Livraison souhaitée'],
  photos:['Add a reference photo or the logo you want engraved.','Joignez une photo de référence ou le logo à graver.'],
  notes:['Dimensions, packaging or event details','Dimensions, emballage ou détails de l’événement']
 }
]
const urgent=()=>current===0&&drafts[0].urgent
const contactMethod=()=>urgent()?'phone':drafts[current].contact
const formTitle=()=>urgent()?t('Emergency help','Aide urgente'):t('Get a quote','Obtenir un devis')
const previewNote=()=>liveIntake?t('Review your details before sending.','Vérifiez vos renseignements avant l’envoi.'):t('Private preview. No crew will be sent or order placed.','Aperçu privé. Aucun déplacement ni achat ne sera confirmé.')
const cityOptions=langIndex=>directoryPlaces.map(p=>`<option value="${esc(locationLabel(p,langIndex))}"></option>`).join('')
function photoPicker(){
 return `<div class="upload">
 <label for="files">${icon('Camera',23)}<span>${current===4?t('Add photos or logo','Ajouter des photos ou un logo'):t('Add photos','Ajouter des photos')}</span>
 <input type="file" id="files" multiple accept="image/jpeg,image/png,image/webp" aria-describedby="fileGuide photoPrivacy fileError"></label>
 <small id="fileGuide">${formCopy[current].photos[lang]} ${t('Up to 4 JPG, PNG or WebP images, 10 MB each.','Maximum de 4 images JPG, PNG ou WebP de 10 Mo chacune.')}</small>
 <small id="photoPrivacy">${t('Avoid faces, IDs and access codes. Photos go to our team via Formspree on the public site.','Évitez les visages, les pièces d’identité et les codes d’accès. Sur le site public, Formspree transmet les photos à notre équipe.')}</small><div id="fileError" role="alert"></div><div id="thumbs"></div><span class="srOnly" role="status" id="fileCount"></span></div>`
}
function thumbnails(editable){
 return drafts[current].files.map((f,i)=>`<div><img src="${f.url}" alt="${esc(f.name)}">${editable?`<button data-remove="${i}" type="button" aria-label="${t('Remove','Retirer')} ${esc(f.name)}">${icon('X',16)}</button>`:''}</div>`).join('')
}
function updatePhotos(){
 const d=drafts[current]
 if(!$('#files'))return
 $('#thumbs').innerHTML=thumbnails(true)
 $('#fileCount').textContent=t('Attachments','Pièces jointes')+' '+d.files.length+' / 4'
 const pending=d.files.some(f=>f.pending)
 for(const b of $$('#request [type=submit], [data-rush-review], [data-view=form]',dialog))b.disabled=pending
}
function addFiles(files){
 const d=drafts[current],issues=new Set()
 $('#fileError').textContent=''
 for(const file of files){
  if(d.files.length>=4){issues.add(t('Maximum of four images.','Maximum de quatre images.'));break}
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||!file.size||file.size>10000000){
   issues.add(t('Choose a JPG, PNG or WebP up to 10 MB.','Choisissez une image JPG, PNG ou WebP de 10 Mo ou moins.'))
   continue
  }
  if(d.files.some(f=>f.file.name===file.name&&f.file.size===file.size&&f.file.lastModified===file.lastModified)){
   issues.add(t('This image is already attached.','Cette image est déjà jointe.'))
   continue
  }
  const url=URL.createObjectURL(file),record={name:file.name.slice(0,240),url,file,pending:true}
  d.files.push(record)
  const img=new Image()
  img.onload=img.onerror=e=>{
   const idx=d.files.indexOf(record)
   if(idx<0)return
   record.pending=false
   const bad=e.type==='error'||img.naturalWidth*img.naturalHeight>50000000
   if(bad){
    d.files.splice(idx,1)
    URL.revokeObjectURL(url)
   }
   if(d===drafts[current]&&$('#files')){
    if(bad)$('#fileError').textContent=t('Choose a readable image under 50 megapixels.','Choisissez une image lisible de moins de 50 mégapixels.')
    updatePhotos()
   }
  }
  img.src=url
 }
 $('#fileError').textContent=Array.from(issues).join(' ')
 updatePhotos()
}
for(const event of ['dragover','dragleave','drop'])dialog.addEventListener(event,e=>{
 e.preventDefault()
 const zone=$('.upload',dialog)
 if(!zone)return
 zone.classList.toggle('over',event==='dragover')
 if(event==='drop')addFiles(e.dataTransfer.files)
})
function requestPreferences(){
 const d=drafts[current]
 return `<fieldset class="preferences"><legend>${t('Also request (optional)','À demander aussi (facultatif)')}</legend>
 ${requestOptions[current].map((pair,k)=>`<label><input type="checkbox" name="preference" value="${k}" ${d.preferences.includes(k)?'checked':''}>${pair[lang]}</label>`).join('')}</fieldset>`
}
function fields(){
 const c=catalog[current],d=drafts[current],copy=formCopy[current]
 const field=(key,name,type='text',opts='')=>`<label>${name}<input name="${key}" type="${type}" value="${esc(key in shared?shared[key]:d[key])}" ${opts}></label>`
 const timing=`<fieldset class="timing"><legend class="srOnly">${t('Timing','Délai')}</legend>${[t('Urgent','Urgent'),t('Scheduled','Sur rendez-vous')].map((s,i)=>`<label><input type="radio" name="urgency" value="${i}" ${d.urgent===!i?'checked':''}>${s}</label>`).join('')}</fieldset>`
 const location=t(current>=3?'Delivery city or postal code':'City or postal code',current>=3?'Ville ou code postal de livraison':'Ville ou code postal')
 const contact=contactMethod()
 return `<form id="request" novalidate>
 <p class="callbackNote" ${urgent()?'':'hidden'}>${t('We’ll call to confirm cost and timing before dispatch. For immediate danger, call 911.','Nous rappellerons pour confirmer le prix et le délai avant tout déplacement. En cas de danger immédiat, composez le 911.')}</p>
 <div class="project">
 <label>${t('Service or product','Service ou produit')}<select id="service">${catalog.map((item,i)=>`<option value="${i}" ${current===i?'selected':''}>${item.name[lang]}</option>`).join('')}</select></label>
 ${field('city',location+' *','text','required list="leadCities" maxlength="90" autocomplete="address-level2" placeholder="'+t('City, province or postal code','Ville, province ou code postal')+'"')}
 <button type="button" class="btn orange rushReview" hidden data-rush-review>${t('Review callback request','Vérifier la demande de rappel')} ${icon('ArrowRight',17)}</button>
 <datalist id="leadCities">${cityOptions(lang)}</datalist>
 ${current<3&&place?field('nearby',siteReference[lang],'text','maxlength="100" autocomplete="off"'):''}
 ${current===0?timing:''}
 <fieldset><legend>${c.prompt[lang]}</legend>
 <div class="choices ${current===0?'openings':''}">${c.choices[lang].map((name,i)=>`<label><input type="checkbox" name="pick" value="${i}" ${d.selected.includes(i)?'checked':''}><span>${current===0?`<svg width="64" height="42" viewBox="0 0 74 49" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true">${sketches[i]}</svg>`:''}${name}</span></label>`).join('')}</div>
 </fieldset>
 ${detailFields(current,lang,d)}
 <output aria-live="polite">${estimate(current,lang,d)}</output>
 <div class="pair extra">
 <label>${copy.kind[lang]}<select name="kind"><option value="">${t('Not sure yet','À préciser')}</option>${copy.values[lang].map((name,k)=>`<option value="${k}" ${String(k)===d.kind?'selected':''}>${name}</option>`).join('')}</select></label>
 <label class="wanted" ${urgent()?'hidden':''}>${copy.date[lang]}<input type="date" name="date" value="${esc(d.date)}" ${urgent()?'disabled':''}></label>
 </div>
 <label>${t('Notes (optional)','Notes (facultatif)')}<textarea name="note" rows="2" maxlength="900" placeholder="${copy.notes[lang]}">${esc(d.note)}</textarea></label>
 </div>
 <div class="reply">
 <fieldset class="photos"><legend>${t('Photos (optional)','Photos (facultatif)')}</legend>${photoPicker()}</fieldset>
 ${requestPreferences()}
 <fieldset class="contact"><legend>${t('Your contact details','Vos coordonnées')}</legend>
 ${field('person',t('Name','Nom')+' *','text','required maxlength="80" autocomplete="name"')}
 <div class="timing contactChoice" ${urgent()?'hidden':''}>${['phone','email'].map((key,i)=>`<label><input type="radio" name="contact" value="${key}" ${contact===key?'checked':''}>${i?t('Email me','Par courriel'):t('Call me','Par téléphone')}</label>`).join('')}</div>
 <label>${t('Callback number','Téléphone')}<span data-required="phone">${contact==='phone'?' *':''}</span><input name="phone" type="tel" value="${esc(shared.phone)}" ${contact==='phone'?'required':''} maxlength="26" autocomplete="tel" placeholder="(000) 000-0000"></label>
 <label>${t('Email','Courriel')}<span data-required="email">${contact==='email'?' *':''}</span><input name="email" type="email" value="${esc(shared.email)}" ${contact==='email'?'required':''} pattern=".+@.+[.].+" maxlength="254" autocomplete="email" placeholder="${t('name@example.ca','nom@exemple.ca')}"></label>
 </fieldset>
 <small class="mandatory">${t('* Required fields','* Champs obligatoires')}</small>
 <div id="error" role="alert"></div>
 <button class="btn orange full" type="submit">${t('Review request','Vérifier la demande')}${icon('ArrowRight')}</button>
 </div></form>`
}


function rows(){
 const d=drafts[current],c=catalog[current],copy=formCopy[current]
 return [
 [t('Service or product','Service ou produit'),c.name[lang]],
 [t('Location','Lieu'),shared.city],[siteReference[lang],current<3&&place?shared.nearby:''],
 [t('Timing','Délai'),current===0?(d.urgent?t('Urgent','Urgent'):t('Scheduled','Sur rendez-vous')):''],
 [copy.date[lang],urgent()?'':d.date],
 [copy.kind[lang],copy.values[lang][d.kind]],
 [t('Also requested','Demandes complémentaires'),d.preferences.map(k=>requestOptions[current][k][lang]).join(', ')],
 [t('Options','Options'),d.selected.map(i=>c.choices[lang][i]).join(', ')],
 ...[ 'run2','rise2','run3','rise3' ].map(key=>[fieldName[key][lang],d[key]]),
 [c.count[lang],d.qty],[fieldName.width[lang],d.width],[fieldName.height[lang],d.height],
 [fieldName.frequency[lang],cadence[lang][d.frequency]],[fieldName.wood[lang],species[lang][d.wood]],
 [fieldName.engraving[lang],d.engraving],[t('Estimate','Estimation'),estimate(current,lang,d)],
 ['Notes',d.note],[t('Name','Nom'),shared.person],
 [t('Preferred contact','Mode de contact'),contactMethod()==='email'?t('Email','Courriel'):t('Phone','Téléphone')],
 [t('Phone','Téléphone'),shared.phone],[t('Email','Courriel'),shared.email],
 [t('Photos','Photos'),d.files.map(x=>x.name).join(', ')]
 ].filter(r=>r[1])
}
function submission(){
 const d=drafts[current]
 const number=value=>value?String(Number(value)):''
 const data={
  language:document.documentElement.lang,service:pages[current].path[0],source:pathFor(route,lang,place),
  name:shared.person.trim(),phone:shared.phone.trim(),email:shared.email.trim(),contact:contactMethod(),
  city:shared.city.trim(),nearby:current<3&&place?shared.nearby.trim():'',
  urgent:urgent(),options:d.selected,kind:formCopy[current].values[0][d.kind]||'',date:urgent()?'':d.date,
  qty:number(d.qty),width:number(d.width),height:number(d.height),wood:d.wood,frequency:d.frequency,
  engraving:d.engraving,notes:d.note,summary:rows()
 }
 const fingerprint=JSON.stringify([data,d.files.map(f=>f.url)])
 if(!d.attempt||d.attempt.fingerprint!==fingerprint)d.attempt={fingerprint,id:crypto.randomUUID()}
 const payload=new FormData()
 payload.append('request',JSON.stringify({...data,id:d.attempt.id}))
 d.files.forEach((f,i)=>payload.append('photos',f.file,'image-'+i))
 return payload
}
async function submitLead(){
 if(sending||mode!=='review'||!canCollect)return
 const formDraft=drafts[current]
 const send=$('[data-submit-lead]')
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),liveIntake?100000:45000)
 sending=true
 dialog.setAttribute('aria-busy','true')
 for(const b of $$('button',dialog))b.disabled=true
 send.textContent=liveIntake?t('Sending…','Envoi…'):t('Saving…','Enregistrement…')
 $('#sendError').textContent=''
 try{
  let result
  if(liveIntake&&typeof publicSubmission==='function'){
   result=await publicSubmission(submission(),abort.signal)
  }else{
   const headers=liveIntake?{'X-Boarded-Request':'quote'}:{'X-Boarded-Preview':'local'}
   const response=await fetch(liveIntake?'/api/requests':'/preview/requests',{
    method:'POST',body:submission(),headers:{...headers,Accept:'application/json'},redirect:'error',signal:abort.signal
   })
   if(!response.ok)throw new Error(String(response.status))
   result=await response.json()
  }
  if(!/^[0-9A-F]{8}$/.test(result.reference))throw new Error()
  receipt=result.reference
  recordAction('accepted',current)
  formDraft.files.forEach(f=>URL.revokeObjectURL(f.url))
  Object.assign(formDraft,empty())
  if(dialog.open&&drafts[current]===formDraft)show('done')
 }catch(err){
  recordAction('error',current)
  if(dialog.open&&$('#sendError')){
   send.innerHTML=submitLabel()
   $('#sendError').textContent=['422','413'].includes(err.message)?
   t('Check your details and images, then try again. Your draft is still here.','Vérifiez vos renseignements et vos images, puis réessayez. Votre brouillon est conservé.'):
   liveIntake?(err.message==='429'?
   t('Please wait a few minutes before trying again. Your draft is still here.','Veuillez patienter quelques minutes avant de réessayer. Votre brouillon est conservé.'):
   t('We couldn’t confirm receipt. Your details and photos are still here. Please try again.','Nous n’avons pas pu confirmer la réception. Vos renseignements et photos sont conservés. Veuillez réessayer.')):
   t('We couldn’t confirm the save. Your draft is intact. Check the local server and try again.','Enregistrement non confirmé. Votre brouillon est conservé. Vérifiez le serveur local et réessayez.')
   $('#sendError').focus()
  }
 }finally{
  clearTimeout(timer)
  sending=false
  dialog.removeAttribute('aria-busy')
  for(const b of $$('button',dialog))b.disabled=false
 }
}
const submitLabel=()=>(liveIntake?t('Send request','Envoyer la demande'):t('Submit test request','Envoyer la demande test'))+icon('ArrowRight')
// Keep the callback number near the city for urgent requests, including keyboard navigation.
function positionCallback(){
 const tel=$('[name=phone]',dialog).closest('label')
 const email=$('[name=email]',dialog).closest('label')
 const name=$('[name=person]',dialog).closest('label')
 const quick=$('.rushReview',dialog)
 if(urgent()){
  $('#leadCities').after(tel,name,quick)
 }else{
  $('.contactChoice',dialog).before(name)
  email.before(tel)
 }
 quick.hidden=!urgent()
}
function show(view,keep=false){
 if(!dialog.open&&['photos','form'].includes(view))recordAction('start',current)
 if(view==='review'&&!keep)recordAction('review',current)
 mode=view
 dialog.dataset.view=view
 const d=drafts[current],c=catalog[current],scroll=dialog.scrollTop
 let title,body
 if(view==='photos'){
  title=current===4?t('Photos or logo','Photos ou logo'):t('Upload photos','Ajouter des photos')
  body=`<p class="context">${c.name[lang]}${shared.city?' · '+esc(shared.city):''}</p>${photoPicker()}<button class="btn orange full" data-view="form">${t('Continue to request','Continuer la demande')}${icon('ArrowRight')}</button>`
 }else if(view==='review'){
  title=t('Review request','Vérifier la demande')
  body=`<dl>${rows().map(([key,value])=>`<div><dt>${key}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
  ${d.files.length?`<div id="thumbs">${thumbnails(false)}</div>`:''}
  <p class="notice">${icon('CircleAlert',18)}${liveIntake?
   t('Boarded.ca uses Formspree to receive your details and photos.','Boarded.ca utilise Formspree pour recevoir vos renseignements et photos.'):localPreview?
   t('This test saves your details and photos on this Mac only. No crew, order or callback is booked.','Ce test enregistre vos coordonnées et vos photos sur ce Mac uniquement. Aucun déplacement, achat ou rappel ne sera effectué.'):
   t('Offline preview. Save a text draft with your contact details and image names. Nothing will be sent.','Aperçu hors ligne. Le brouillon contient vos coordonnées et les noms des images. Aucune demande ne sera envoyée.')}</p>
  <div id="sendError" tabindex="-1" role="alert"></div>
  <div class="actions"><button class="btn black" data-view="form">${icon('Pencil',17)}${t('Edit','Modifier')}</button>
  ${canCollect?`<button class="btn orange" data-submit-lead>${submitLabel()}</button>`:''}</div>
  <button class="saveText" data-save>${icon('Download',17)}${t('Save text draft without photos','Enregistrer le texte sans photos')}</button>
  <button class="clear" data-clear>${t('Clear all drafts and close','Effacer tous les brouillons et fermer')}</button>`
 }else if(view==='done'){
  title=liveIntake?t('Request received','Demande reçue'):t('Test request saved','Demande test enregistrée')
  body=`<p class="receipt">${icon('Check',24)} ${t('Reference','Référence')} · ${receipt}</p><p>${liveIntake?
   t('Thank you. Keep this reference for your records. No visit or order has been booked.','Merci. Conservez cette référence. Aucune visite ni commande n’est confirmée.'):
   t('Saved on this Mac only. No request was sent to a crew or supplier.','Enregistrée sur ce Mac uniquement. Aucune demande n’a été transmise à une équipe ou à un fournisseur.')}</p>
   <button data-close class="btn orange full">${t('Done','Terminer')}</button>`
 }else{
  title=formTitle()
  body=fields()
 }
 dialog.innerHTML=`<div class="dialogtop"><strong class="logo">${boardLogo}</strong><button data-lang aria-label="${t('Français','English')}">${t('FR','EN')}</button><button data-close aria-label="${t('Close','Fermer')}">${icon('X',24)}</button></div>
 <div class="dialogbody">
 <div class="leadHead"><img src="assets/${c.image}.webp" alt=""><h2 id="dialogTitle" tabindex="-1">${title}</h2>
 ${view==='form'||view==='photos'?`<span>${previewNote()}</span>`:''}</div>${body}</div>`
 if(view==='form')positionCallback()
 if(!dialog.open)dialog.showModal()
 updatePhotos()
 $('#dialogTitle').focus({preventScroll:true})
 dialog.scrollTop=keep?scroll:0
}
dialog.addEventListener('cancel',e=>{if(sending)e.preventDefault()})
dialog.addEventListener('input',e=>{
 const el=e.target,d=drafts[current],key=el.name
 if(el.id==='files'||el.id==='service')return
 if(key in shared){
  if(key==='city'&&el.value!==shared.city){
   shared.nearby=''
   if($('[name=nearby]',dialog))$('[name=nearby]',dialog).value=''
  }
  shared[key]=el.value
 }else if(key==='preference'){
  d.preferences=$$('input[name=preference]:checked',dialog).map(input=>Number(input.value))
 }else if(key==='urgency'||key==='contact'){
  if(key==='urgency')d.urgent=el.value==='0'
  else d.contact=el.value
  $('#dialogTitle').textContent=formTitle()
  $('.wanted').hidden=$('[name=date]').disabled=urgent()
  $('.contactChoice').hidden=urgent()
  $('.callbackNote').hidden=!urgent()
  if(key==='urgency')positionCallback()
  for(const k of ['email','phone']){
   const selected=k===contactMethod()
   $('[name='+k+']').required=selected
   $('[data-required='+k+']').textContent=selected?' *':''
   $('[name=contact][value='+k+']').checked=selected
  }
 }else if(key)changeOption(current,el,dialog,key)
 if($('output',dialog))$('output',dialog).textContent=estimate(current,lang,d)
 el.removeAttribute('aria-invalid')
 if($('#error'))$('#error').textContent=''
})
dialog.addEventListener('change',e=>{
 if(e.target.id==='files'){
  addFiles(e.target.files)
  e.target.value=''
 }
 if(e.target.id==='service'){
  current=Number(e.target.value)
  show('form')
  $('#service').focus({preventScroll:true})
 }
})
dialog.addEventListener('submit',e=>{
 e.preventDefault()
 if(drafts[current].files.some(f=>f.pending))return
 if(current===2){
  for(const [a,b] of [['run2','rise2'],['run3','rise3']]){
   const d=drafts[current]
   for(const key of [a,b])$('[name='+key+']',dialog).required=!!(d[a]||d[b])
  }
  for(const key of ['qty','height'])$('[name='+key+']',dialog).required=!!(drafts[current].run2||drafts[current].run3)
 }
 const invalid=$$('#request input').find(x=>!x.disabled&&(!x.validity.valid||(x.required&&!x.value.trim())||(x.name==='phone'&&x.value&&!/^1?[0-9]{10}$/.test(x.value.replace(/[+() .-]/g,'')))))
 if(invalid){
  if(invalid.closest('details'))invalid.closest('details').open=true
  invalid.setAttribute('aria-invalid','true')
  const msg=invalid.type==='tel'?t('Enter a 10-digit callback number.','Entrez un numéro de téléphone de 10 chiffres.'):
  invalid.type==='email'?t('Enter a valid email address.','Entrez une adresse courriel valide.'):
  invalid.type==='number'?t('Enter a whole number from 1 to 999999.','Entrez un nombre entier de 1 à 999999.'):
  t('Please fill in this field.','Remplissez ce champ.')
  invalid.closest('label').after($('#error'))
  $('#error').textContent=msg
  invalid.setAttribute('aria-describedby','error')
  invalid.focus()
  invalid.scrollIntoView({block:'center',behavior:'instant'})
  return
 }
 show('review')
})

// Form links contain a public page and a fragment only, never user input.
if(location.hash==='#quote'||(location.hash==='#urgent'&&route===0)){
 const rush=location.hash==='#urgent'
 history.replaceState(previousLocation(),'',location.href.split('#')[0])
 requestQuote(rush)
}
