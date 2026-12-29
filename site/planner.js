const cadence=[['One visit every four weeks','Every two weeks','Weekly'],['Une visite toutes les quatre semaines','Toutes les deux semaines','Chaque semaine']]
const species=[['Maple','Walnut'],['Érable','Noyer']]
const fieldName={
 run2:['Length 2 (ft)','Longueur 2 (pi)'],rise2:['Height 2 (ft)','Hauteur 2 (pi)'],run3:['Length 3 (ft)','Longueur 3 (pi)'],rise3:['Height 3 (ft)','Hauteur 3 (pi)'],
 width:['Width (ft)','Largeur (pi)'],height:['Height (ft)','Hauteur (pi)'],frequency:['Inspection frequency','Fréquence des visites'],wood:['Wood preference','Bois souhaité'],engraving:['Engraving text','Texte à graver']
}
const encode=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const validNumber=n=>Number.isInteger(+n)&&+n>0&&+n<=999999
function detailFields(i,l,d={},prefix=''){
 const t=(a,b)=>l?b:a
 const number=(key,example)=>`<label>${key==='qty'?catalog[i].count[l]:fieldName[key][l]}<input type="number" name="${prefix+key}" min="1" max="999999" step="1" inputmode="numeric" placeholder="${t('e.g.','ex.')} ${example}" value="${encode(d[key])}"></label>`
 const list=(key,items)=>`<label>${fieldName[key][l]}<select name="${prefix+key}"><option value="">${t('Undecided','À déterminer')}</option>${items[l].map((n,k)=>`<option value="${k}" ${d[key]===String(k)?'selected':''}>${n}</option>`).join('')}</select></label>`
 const extra=[
 '',
 ()=>list('frequency',cadence),
 ()=>number('height',8),
 ()=>number('width',20),
 ()=>list('wood',species)
 ]
 return `<div class="pair">${number('qty',[1,2,40,40,12][i])}${i?extra[i]():''}
 ${i===4?`<label class="engrave">${fieldName.engraving[l]}<input type="text" name="${prefix}engraving" maxlength="30" value="${encode(d.engraving)}" placeholder="${t('Up to 30 characters','30 caractères maximum')}"></label>`:''}</div>${i===2?`<details class="runs" ${d.run2||d.rise2||d.run3||d.rise3?'open':''}><summary>${t('Add wall sections','Ajouter des sections')} ${icon('Plus',16)}</summary>${[2,3].map(n=>`<div class="pair">${number('run'+n,12)}${number('rise'+n,8)}</div>`).join('')}</details>`:''}`
}
function planControls(i,l,d={}){
 const c=catalog[i]
 return `<fieldset><legend>${c.prompt[l]}</legend><div class="choices">${c.choices[l].map((name,k)=>`<label><input type="checkbox" name="plan-pick" value="${k}" ${d.selected?.includes(k)?'checked':''}><span>${icon('Check',15)}${name}</span></label>`).join('')}</div></fieldset>
 ${detailFields(i,l,d,'plan-')}
 <p id="planError" role="alert"></p>`
}
function wallArea(d){
 let sum=0
 for(const [w,h] of [[d.qty,d.height],[d.run2,d.rise2],[d.run3,d.rise3]]){
  if(!w&&!h)continue
  if(!validNumber(w)||!validNumber(h))return 0
  sum+=Number(w)*Number(h)
 }
 return sum
}
function estimate(i,l,d){
 const n=+d.qty,t=(a,b)=>l?b:a,num=x=>x.toLocaleString(t('en-CA','fr-CA'))
 if(!validNumber(n))return ''
 if(i===1 && d.selected?.includes(2)&&d.frequency)
  return t('Visits over four weeks','Visites sur quatre semaines')+' · '+num(n*[1,2,4][+d.frequency])
 if(i===2&&validNumber(d.height)&&wallArea(d))return t('Gross area, one face','Surface brute, une face')+' · '+num(wallArea(d))+t(' sq ft',' pi²')
 if(i===3&&validNumber(d.width))return t('Estimated perimeter','Périmètre estimé')+' · '+num(2*(n+Number(d.width)))+t(' ft',' pi')
 return ''
}
function calculation(i,l,d={}){
 const t=(a,b)=>l?b:a, known=estimate(i,l,d), labels=d.selected?.map(k=>catalog[i].choices[l][k])||[]
 const title=[
 labels.join(' + ')||t('Openings to cover','Ouvertures à couvrir'),
 known||t('Four-week schedule','Calendrier sur quatre semaines'),
 known||t('Wall surface','Surface du mur'),
 known||t('Rink perimeter','Périmètre de la patinoire'),
 d.wood?species[l][d.wood]:t('Engraving preview','Aperçu de la gravure')
 ][i]
 const copy=[
 validNumber(d.qty)?catalog[i].count[l]+' · '+d.qty:t('Choose the openings and enter a total if known.','Choisissez les ouvertures et indiquez le total si vous le connaissez.'),
 known?t('Estimated across all properties. Dates to be confirmed.','Estimation pour tous les immeubles. Dates à confirmer.'):t('Enter a property count and choose a frequency to estimate visits.','Indiquez le nombre d’immeubles et la fréquence pour estimer les visites.'),
 known?t('First section shown. Total includes all runs before deducting gates or openings.','Première section illustrée. Le total comprend toutes les sections avant déduction des ouvertures.'):t('Enter a length and height to estimate one face.','Entrez la longueur et la hauteur pour estimer une face.'),
 known?t('Rectangular ice surface. Liner size and panel count quoted separately.','Surface glacée rectangulaire. Toile et nombre de bandes à confirmer.'):t('Enter both dimensions to calculate the distance around the ice.','Entrez les deux dimensions pour calculer le tour de la glace.'),
 t('We’ll confirm the wood and layout before production.','Nous confirmerons le bois et la disposition avant la production.')
 ][i]
 return `<strong>${title}</strong><span>${copy}</span>`
}
function diagram(i,l,d={}){
 const t=(a,b)=>l?b:a,ft=t('ft','pi'),orange='#ff7829', active=k=>d.selected?.includes(k), ink='#292d30'
 const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
 const label=(x,y,txt)=>`<text x="${x}" y="${y}" font-size="17" text-anchor="middle" fill="${ink}" stroke="none">${txt}</text>`
 const n=validNumber(d.qty)?+d.qty:0
 let art=''
 if(i===0){
  const opening=(k,x,y,w,h)=>rect(x,y,w,h,active(k)?'url(#ply)':'#d6e0e5')+(active(k)?`<path d="M${x+9} ${y+9}h${w-18}v${h-18}h-${w-18}Z" stroke="#91461b" stroke-dasharray="2 7"/>`:`<path d="M${x+10} ${y+24}l11 -11m-5 17l11 -11" stroke="white" stroke-width="4"/>`)
  art=rect(40,85,177,131,'#fffdf8')+rect(218,48,261,168,'#fffdf8')+rect(31,71,187,14,ink)+rect(209,34,278,14,ink)+rect(218,59,261,31,'#e3ddd1')+opening(0,55,106,81,83)+opening(1,151,106,51,110)+opening(2,234,105,139,92)+opening(3,388,105,76,111)+'<path d="M20 216H500M218 97h261M50 193h91M230 201h148" stroke-width="4"/>'
 }else if(i===1){
  art=Array.from({length:4},(_,k)=>{
   const x=21+k*121,yes=d.frequency&&active(2)&&k%[4,2,1][d.frequency]===0
   return rect(x,62,111,128,'#fff',8)+rect(x,62,111,35,yes?orange:ink,5)+`<path d="M${x+25} 52v17m61 -17v17" stroke-width="6" stroke-linecap="round"/>`+label(x+55,225,t('Week ','Sem. ')+(k+1))+(yes?'<path stroke="#e35a0e" stroke-width="7" d="M'+(x+34)+' 143l15 14 28 -30"/>':label(x+55,150,'—'))
  }).join('')
 }else if(i===2||i===3){
  const b=i===2?d.height:d.width,ready=!!n&&validNumber(b)
  const ratio=ready?n/b:(i===2?3:2)
  const w=Math.min(397,167*ratio),h=Math.min(167,397/ratio),x=(480-w)/2,y=(218-h)/2
  const horizontal=ready?n+' '+ft:t('Length','Longueur'), vertical=ready?b+' '+ft:i===2?t('Height','Hauteur'):t('Width','Largeur')
  const lines=i===2?
   Array.from({length:Math.floor(w/50)},(_,k)=>`<path d="M${x+(k+1)*w/(Math.floor(w/50)+1)} ${y}v${h}"/>`).join('')+(active(2)?rect(x+w*.33,y,w*.34,h,orange):''):
   `<path d="M240 ${y}v${h}" stroke="#dc583b" stroke-width="3"/><circle cx="240" cy="109" r="${Math.min(h,w)*.18}" stroke="#5f849e"/><path d="M${x+w*.24} ${y}v${h}M${x+w*.76} ${y}v${h}" stroke="#6499bd" stroke-width="3"/>`
  art=rect(x,y,w,h,i===2?'url(#ply)':'#f1faff',i===2?0:Math.min(w,h)*.12)+lines+`<path stroke-width="1.3" d="M${x} 208v12m0 -6h${w}m0 -6v12 M450 ${y}h12m-6 0v${h}m-6 0h12"/>`+label(240,239,horizontal)+`<g transform="translate(483 109) rotate(-90)">${label(0,0,vertical)}</g>`
 }else{
  const walnut=d.wood==='1',msg=d.engraving?.trim()||'B'
  art=rect(81,23,358,215,walnut?'#542d19':'#b57942',22)+rect(81,15,358,215,walnut?'#925635':'#e6b579',22)+rect(81,15,358,215,'url(#grain)',22)+`<rect x="94" y="28" width="332" height="189" rx="15" stroke="#633718" opacity=".48"/><text x="260" y="124" dominant-baseline="middle" text-anchor="middle" font-size="${Math.min(60,310/msg.length)}" stroke="none" fill="${walnut?'#301a12':'#693716'}" font-family="Georgia,serif">${encode(msg)}</text>`
 }
 return `<svg aria-hidden="true" viewBox="0 0 520 255" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
 <defs><pattern id="grain" width="370" height="39" patternUnits="userSpaceOnUse" stroke="#552810" stroke-width="1.25" fill="none"><path d="M0 0H370M0 5q100 10 180 0t190 0M0 15c78 12 155 -18 280 3q37 4 90 -3M0 20q100 14 170 0t200 0M0 33Q90 14 180 33T370 33" opacity=".25"/></pattern><pattern id="ply" width="370" height="195" patternUnits="userSpaceOnUse" stroke="none">${rect(0,0,370,195,'#ffbc77')}${rect(0,0,370,195,'url(#grain)')}</pattern></defs>${art}</svg>`
}
