// Loaded by the public build only. Drafts remain local everywhere except the two authorized hosts.
window.boardedDelivery=true
async function publicSubmission(draft,signal){
 const data=JSON.parse(draft.get('request')), files=draft.getAll('photos')
 const reference=data.id.slice(0,8).toUpperCase(), code=data.language.slice(0,2)
 const service=catalog[pages.findIndex(p=>p.path[0]===data.service)].name[0]
 const fields={
  subject:'Boarded.ca · '+(data.urgent?'URGENT · ':'')+service+' · '+code.toUpperCase()+' · '+reference,
  reference,service,city:data.city,name:data.name,email:data.email,phone:data.phone,
  preferred_contact:data.contact,language:data.language,_language:code,
  source:new URL(data.source==='index.html'?'/':data.source,location.origin).href,
  photo_count:String(files.length),
  message:data.summary.filter(([label])=>label!=='Photos').map(pair=>pair.join(': ')).join('\n')
 }
 const body=new FormData()
 for(const [key,value] of Object.entries(fields))if(value)body.append(key,value)
 for(const [i,file] of files.entries()){
  const url=URL.createObjectURL(file),img=new Image(),canvas=document.createElement('canvas')
  try{
   img.src=url
   await img.decode()
   const scale=Math.min(1,3200/Math.max(img.naturalWidth,img.naturalHeight))
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale))
   canvas.height=Math.max(1,Math.round(img.naturalHeight*scale))
   const ctx=canvas.getContext('2d')
   ctx.drawImage(img,0,0,canvas.width,canvas.height)
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,file.type==='image/png'?'image/png':'image/jpeg',.92))
   if(!blob||blob.size>24000000)throw Error('413')
   body.append('photos',blob,'photo-'+(i+1)+(blob.type==='image/png'?'.png':'.jpg'))
  }finally{
   URL.revokeObjectURL(url)
   canvas.width=canvas.height=0
  }
 }
 const response=await fetch('https://formspree.io/f/xvkrdnbr',{
  method:'POST',headers:{Accept:'application/json'},body,credentials:'omit',redirect:'error',signal
 })
 if(!response.ok)throw Error(String(response.status))
 const result=await response.json()
 if(result.error||result.errors?.length||result.ok===false||result.success===false||
    !(result.ok===true||result.success===true||result.next))throw Error('502')
 return {reference}
}
