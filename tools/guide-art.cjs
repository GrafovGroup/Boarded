// Draw the street and individual details from the same facade components.
const fs=require('node:fs')
const group=(x,y,inside,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${inside}</g>`
const many=(n,x,y,d,fn)=>Array.from({length:n},(_,i)=>group(x+d*i,y,fn(i))).join('')
const box=(x,y,w,h,fill,stroke=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke-width="${stroke}"/>`
const line=(d,c='none',w=2)=>`<path d="${d}" fill="${c}" stroke-width="${w}"/>`
const ink='#13191e',ash='#4a606b',cream='#f5ead1',gold='#ffab50',rust='#cc6132',slate='#253641',glass='url(#glass)',wood='url(#wood)'
const defs=`<defs>
<linearGradient id="glass" x2=".72" y2="1"><stop stop-color="#182632"/><stop offset="1" stop-color="#66808a"/></linearGradient>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffb860"/><stop offset=".72" stop-color="#ff6421"/></linearGradient>
<pattern id="bricks" patternUnits="userSpaceOnUse" width="38" height="18"><rect width="38" height="18" fill="#a45639"/><path d="M0 0H38M0 9H38M12 0V9M31 9V18" stroke="#703e32" stroke-width="1"/><path d="M13 4H30" stroke="#bf704a" stroke-width="6"/></pattern>
<pattern id="wood" patternUnits="userSpaceOnUse" width="60" height="70">
<rect width="60" height="70" fill="#f6ad58"/><path d="M0 8Q8 4 19 8T60 8M0 16C15 14 10 24 30 20S46 12 60 16M0 27Q12 23 38 28T60 27M0 40Q17 43 27 40T60 40M0 55Q12 50 26 55T60 55M0 61L60 64" stroke="#d78337" fill="none" stroke-width="1.3"/><ellipse cx="27" cy="14" rx="6" ry="2" fill="none" stroke="#d78337"/></pattern>
</defs>`
const bolts=(w,h)=>[[5,5],[w-5,5],[5,h-5],[w-5,h-5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.7" fill="${ink}" stroke="none"/>`).join('')
const panel=(w,h)=>box(0,0,w,h,wood,3)+bolts(w,h)
const windowUnit=(lit=false)=>box(-5,-5,52,77,cream)+box(0,0,42,66,lit?gold:glass)+line('M21 0V66M0 26H42M0 29H42')+box(-9,69,60,6,cream)
const doorLeaf=box(5,6,52,116,slate)+box(11,12,40,57,glass)+box(12,78,37,35,ash)+box(47,58,4,20,gold)
const door=box(0,0,62,122,cream,3)+doorLeaf
const shopCover=box(12,191,109,84,wood)+line('M65 190V276M8 235H124')
const awning=many(11,-6,147,25.5,i=>line('M0 0H26L29 32V39Q16 50 3 39V32Z',i%2?cream:'#ff7028',1.8))+line('M-3 179H277')
const shop=box(0,15,269,277,'url(#bricks)',3)+box(-5,10,279,11,cream)+box(-1,22,271,5,ash)+many(3,36,46,77,i=>windowUnit(i!==1))+box(0,140,269,152,slate)+box(8,189,117,91,glass)+shopCover+group(129,170,door)+box(196,184,64,96,glass)+line('M199 245L233 191M206 253L244 191', 'none',3)+box(4,280,120,8,ash)+box(195,280,70,8,ash)+box(-6,134,281,13,cream)+awning
const houseCover=group(179,148,panel(66,99))
const house=box(190,24,33,95,'url(#bricks)')+box(184,16,45,9,cream)+box(0,122,260,170,'url(#bricks)',3)+line('M-18 122L128 4L279 122Z',ash,4)+line('M-18 122L128 4L279 122H260L128 20L0 122Z',cream,3)+line('M16 123L128 27L241 123Z',slate)+group(113,63,windowUnit(true),.73)+box(-6,122,270,9,cream)+group(20,154,windowUnit(),1.29)+group(99,154,door)+group(185,154,windowUnit(),1.29)+houseCover+box(15,247,64,8,cream)+box(179,247,66,8,cream)+box(0,276,260,16,ash)+box(92,273,77,9,cream)+box(82,282,97,10,cream)+line('M86 157L99 139H161L175 157Z',cream)
// Reuse the same geometry for the still SVG and its animated parts.
const still=(_,content)=>content
const hoarding=(wrap=still)=>many(4,0,0,61,i=>wrap('hoardPanel sheet'+i,panel(61,113)+box(0,1,4,111,rust)))
 +wrap('hoardRails',box(-3,-6,250,8,cream)+box(-2,105,248,8,ash))
 +wrap('warningPlate',box(79,17,89,40,ink)+many(5,84,23,16,()=>line('M0 28L10 0H21L11 28Z',gold,0)))
const fence=hoarding()
const frame=many(4,0,0,65,()=>box(0,0,9,200,ash))+many(3,0,0,65,()=>line('M9 0L65 80M9 80L65 0M9 80L65 160M9 160L65 80'))+box(-4,-3,213,9,cream)+box(-4,72,213,9,cream)
const garageDoor=box(10,62,130,107,ash,3)+[83,103,123,143].map(y=>line('M10 '+y+'h130')).join('')+many(4,17,68,31,()=>box(0,0,24,10,gold))
const garageFrame=box(0,43,208,126,cream,3)+line('M-10 49L40 4H168L218 49Z',ash,3)
const garage=garageFrame+garageDoor+group(153,66,panel(42,64))
const pine=(x,y,s)=>group(x,y,line('M0 0L-21 53H-12L-37 97H-21L-50 144H-7V165H7V144H50L21 97H37L12 53H21Z',slate),s)
const backdrop=`<circle cx="525" cy="210" r="187" fill="url(#sun)" stroke="none"/>
<g stroke="#ffd5a2" fill="none" opacity=".8"><path d="M365 80h101m-167 11h109m159 52h161m-116 10h160M127 122h106m-45-9h84"/></g>`+
many(19,14,0,48,i=>{let y=171+Math.floor(66*Math.sin(i*1.25));return group(0,y,box(0,0,49,390-y,'#30414c',0)+many(3,6,10,13,j=>box(0,0,6,10,(j+i)%4?ash:gold,0)+box(0,20,6,9,ash,0)))})+
line('M160 74Q450 168 811 52M160 91Q495 182 811 68','none',2)+box(804,32,7,204,ink)+box(779,51,58,6,ink)+pine(61,137,1.55)+pine(344,136,1.5)+pine(633,121,1.56)+pine(876,136,1.63)
const street=backdrop+box(8,381,900,38,slate,0)+group(75,99,shop)+group(365,99,house)+group(665,172,frame)+group(645,278,fence)+box(28,391,867,13,cream)+line('M42 419H840M128 431H730M340 443H596', 'none',3)+many(6,100,414,136,i=>box(0,0,74,3,ash,0))+
group(60,177,box(-3,0,6,216,ink)+box(-8,188,16,32,ash)+line('M-15 -23H15L10 8H-10Z',gold,3)+line('M-21 -23L0 -40L21 -23Z',ink))+many(2,619,348,244,()=>line('M0 45L12 0H20L32 45Z','#ff7028')+line('M6 27L9 17H23L26 27Z',cream,0)+box(-3,43,38,6,ink))
const crack=line('M5 23L46 64L28 100M83 14L46 64L78 83L104 109M23 122L46 64L65 40L94 47M46 64L7 71M46 64L51 112', 'none',2)
const glazedOpening=box(0,0,110,134,cream,4)+box(6,6,98,121,glass)+box(-8,133,126,7,ash)+crack
const pane=glazedOpening+group(0,84,panel(110,48))
const sheet=(wrap=still)=>box(0,0,119,152,cream,4)
 +[39,57,75,93,111].map((y,i)=>wrap('entry row'+i,box(15,y,i%2?58:86,5,ash,0))).join('')
 +box(14,14,51,12,rust,0)+line('M13 132H98',ink,3)
const estimate=(wrap=still)=>group(74,27,sheet(wrap))+group(162,66,wrap('calculator',
 box(0,0,97,118,slate,4)+box(10,10,77,26,cream)
 +many(3,10,46,27,i=>[0,22,44].map((y,j)=>wrap('calcKey key'+(3*j+i),box(0,y,21,16,i===2&&j===2?gold:cream))).join(''))))
const report=(wrap=still)=>group(94,22,box(-8,-5,135,167,ash,4)+sheet(wrap)+wrap('paperClip',box(30,-11,59,21,wood,3)))
 +group(174,108,wrap('recordCamera',wrap('shutterButton',box(22,-8,39,12,ink))+box(0,0,93,64,gold,4)+box(0,20,93,27,slate)
 +'<circle cx="46" cy="32" r="25" fill="#fff2dc" stroke-width="3"/>'
 +wrap('aperture','<circle cx="46" cy="32" r="17" fill="url(#glass)" stroke-width="3"/>')+box(72,6,12,7,cream)))
const impact=line('M0 4L29 -13L22 0L49 3L20 10L25 22Z','#ff7028',3)
const bolt=line('M72 68L111 15H152L121 52H145L77 120L100 68Z',gold,3)
const rain=line('M0 0L-15 32M3 54L-12 86M3 104L-10 133')
const flame=line('M232 184C126 175 210 92 186 65Q229 84 221 128Q246 111 243 77C286 138 268 174 232 184Z','#fb6f24',3)
const ember=line('M225 177C199 179 208 143 212 133L225 152L240 124Q252 168 225 177Z',gold)
const motifs={
 estimate:estimate(),
 report:report(),

 window:group(100,27,pane,1.18),
 shop:group(88,16,shop,.63),
 door:group(115,20,door,1.45)+group(184,105,impact),
 house:group(84,14,house,.63),
 storm:group(128,56,pane,.98)+bolt+many(3,224,37,20,()=>rain),
 fire:group(65,27,house,.58)+flame+ember,
 garage:group(62,26,garage),
 fence:group(102,24,frame,.77)+group(58,94,fence,.9)
}
const productArt={
 rink:many(4,67,49,53,i=>group(0,i%2?5:-10,line('M0 50L18 2L36 50Z',ash,2)+box(15,50,6,22,rust)))+
  '<rect x="48" y="85" width="234" height="103" rx="24" stroke-width="3" fill="#f3efe6"/>'+
  '<rect x="48" y="102" width="234" height="72" rx="20" stroke-width="3" fill="#c5e3ee"/>'+
  '<g stroke-width="3" fill="none" stroke="#447c99"><path d="M110 103v70m110-70v70"/><ellipse cx="165" cy="137" rx="19" ry="14"/></g>'+
  '<path stroke="#e45338" stroke-width="3" d="M165 103v70"/><g stroke-width="4" stroke="#d44219" fill="none"><path d="M76 148V119H57L53 148Z M254 148V119H273L277 148Z"/></g>'+
  '<g class="puck"><path d="M185 143h29m-18-6h15" stroke-width="2"/><ellipse cx="225" cy="142" rx="8" ry="4" fill="#18232a"/></g>',
 wood:'<g transform="rotate(-12 170 110)"><rect x="74" y="35" width="150" height="137" rx="15" fill="#96502c" stroke-width="3"/><rect x="74" y="31" width="150" height="137" rx="15" fill="url(#wood)" stroke-width="3"/><circle cx="94" cy="50" r="6" fill="#fbd4ad" stroke-width="3"/></g>'+
  '<g transform="rotate(9 190 110)"><rect x="115" y="67" width="156" height="119" rx="14" fill="#673921" stroke-width="3"/><rect x="115" y="61" width="156" height="119" rx="14" fill="#b46639" stroke-width="3"/><g stroke="#874525" stroke-width="2" fill="none"><path d="M127 74q34 9 66 1t65 2M126 166q60-9 128-1M126 157q21-7 51 0T258 152"/></g><circle cx="137" cy="83" r="5" fill="#f8d2a5" stroke-width="2"/><g class="stamp" fill="none" stroke="#ffe0a1" stroke-width="3"><path d="M159 139l21-31 14 17 17-30 20 44zM196 119l11 20M175 139l14-20"/><circle cx="182" cy="96" r="6"/></g></g>'
}
Object.assign(motifs,productArt)

const draw=(width,height,art)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${defs}<g stroke="${ink}" stroke-linejoin="round">${art}</g></svg>`
fs.mkdirSync('site/assets/guides',{recursive:true})
fs.writeFileSync('site/assets/guides/street.svg',draw(920,460,street))
const background=`<circle cx="165" cy="110" r="91" fill="#fbd4ad" stroke="none"/>`+line('M35 188H296M74 201H248M42 90H85M256 70H294M269 61H306')
for(const [name,art] of Object.entries(motifs)){
 fs.writeFileSync('site/assets/guides/'+name+'.svg',draw(330,220,background+art))
}

// Scope paint servers to their scene so multiple drawings can share a page.
function inlineArt(svg,name,scene){
 return svg.trim().replace(/>\s+</g,'><')
  .replace('<svg ',`<svg class="motion${name}"${scene?` data-scene="${scene}"`:''} aria-hidden="true" focusable="false" `)
  .replace(/id="(wood|glass|sun|bricks|bay)"/g,`id="${name}-$1"`)
  .replace(/url\(#(wood|glass|sun|bricks|bay)\)/g,`url(#${name}-$1)`)
}
const board=`<g class="cover">${box(0,0,110,134,wood,3)}${[[5,7],[105,127],[5,127],[105,7]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="2.8" fill="${ink}" stroke="none"/>`).join('')}</g>`
// Motion lives on inner groups so it never overrides the facade geometry.
const part=(name,art)=>`<g class="${name}">${art}</g>`
const shutter=(name,x,y,w,h)=>group(x,y,part(name,panel(w,h)))
const movingShop=shop
 .replace(shopCover,shutter('shopLeft',12,191,54,84)+shutter('shopRight',66,191,55,84))
 .replace(awning,part('awning',awning))
const movingHouse=house.replace(houseCover,shutter('housePanel',179,148,66,99))
 .replace(windowUnit(true),part('attic',windowUnit(true)))
// Keep the rolling door behind the lintel as the slats descend.
const rollingDoor=box(10,62,130,107,slate,3)
 +'<clipPath id="bay"><rect x="8" y="60" width="134" height="111"/></clipPath>'
 +`<g clip-path="url(#bay)">${part('rollDown',garageDoor)}</g>`
const moving={...productArt,
 window:group(100,27,glazedOpening+board,1.18),
 door:group(115,20,box(0,0,62,122,cream,3)+box(5,6,52,116,ink)+part('doorLeaf',doorLeaf),1.45)
  +group(184,105,part('impact',impact)),
 shop:group(88,16,movingShop,.63),
 storm:group(128,56,glazedOpening+shutter('stormPanel',0,84,110,48),.98)
  +part('bolt',bolt)+many(3,224,37,20,i=>part('rain rain'+i,rain)),
 fire:group(65,27,house,.58)+part('flame',flame+part('ember',ember)),
 house:group(84,14,movingHouse,.63),
 garage:group(62,26,garageFrame+rollingDoor+box(153,66,42,64,glass)+shutter('sidePanel',153,66,42,64)),
 fence:group(102,24,frame,.77)+group(58,94,hoarding(part),.9),
 estimate:estimate(part),
 report:report(part)
}
let n=0
const dusk=street.replace('<circle cx="525"','<circle class="sun" cx="525"')
 .replace('transform="translate(60 177)', 'class="lamp" transform="translate(60 177)')
 .replaceAll('fill="'+gold+'"',()=>`class="light group${n++%7}" fill="${gold}"`)
const art={
 shield:inlineArt(fs.readFileSync('site/assets/shield.svg','utf8'),'Shield'),
 ...Object.fromEntries(Object.entries(moving).map(([key,scene])=>[key,
  inlineArt(draw(330,220,background+scene),key[0].toUpperCase()+key.slice(1),key)
 ])),
 street:inlineArt(draw(920,460,dusk),'Street')
}
fs.writeFileSync('site/motion-art.js','const motionArt='+JSON.stringify(art)+'\n')
