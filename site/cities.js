const regions={
 AB:['Alberta','Alberta'],BC:['British Columbia','Colombie-Britannique'],MB:['Manitoba','Manitoba'],NB:['New Brunswick','Nouveau-Brunswick'],NL:['Newfoundland and Labrador','Terre-Neuve-et-Labrador'],NT:['Northwest Territories','Territoires du Nord-Ouest'],NS:['Nova Scotia','Nouvelle-Écosse'],NU:['Nunavut','Nunavut'],ON:['Ontario','Ontario'],PE:['Prince Edward Island','Île-du-Prince-Édouard'],QC:['Quebec','Québec'],SK:['Saskatchewan','Saskatchewan'],YT:['Yukon','Yukon']
}
const normalizePlace=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')
const locationLabel=(city,l)=>city.name[l]+', '+city.code
const directoryTitle=['Cities and services','Villes et services']
const siteReference=['Nearby street or intersection','Rue ou intersection à proximité']
const areaMessage=['We confirm availability, timing and cost for your address before booking.','Nous confirmons la disponibilité, le délai et le prix pour votre adresse avant la réservation.']
function cityQualifier(city,l){
 if(!l)return 'in '+city.name[0]
 return (city.key==='greater-sudbury'?'dans le ':'à ')+city.name[1]
}
function cityLead(i,l,city){
 const subject=catalog[i].name[l]+' '+cityQualifier(city,l)
 if(l){
  const start=['Le ','La ','Les '][i]+subject[0].toLowerCase()+subject.slice(1)
  return start+[
   ' protège les ouvertures après un bris de vitre ou une effraction. Nous confirmerons la disponibilité de l’équipe et son heure d’arrivée.',
   ' peut comprendre le placardage, la pose de panneaux de sécurité et des inspections. Nous fixerons les visites avec vous.',
   ' séparent les travaux des zones de passage. Nous vérifions les accès et les dates de pose avant de préparer votre devis.'
  ][i]
 }
 return subject+[
  ' secures damaged windows, doors and storefronts. We’ll confirm crew availability and arrival time for your address.',
  ' can include boarding, security panels and regular inspections. We’ll confirm site access and visit dates with you.',
  ' separates work areas from public walkways. Choose plain or printed panels. We’ll check site access and dates before quoting.'
 ][i]
}
// Inquiry locations only. These have no dedicated service page, map or dispatch promise.
const inquiryPlaces=Object.entries({
 AB:['Strathcona County','Sherwood Park','Rocky View County','Wood Buffalo'],
 BC:['Port Coquitlam','Langford'],
 NS:['Cape Breton','Dartmouth'],
 ON:['Norfolk County','Whitchurch-Stouffville','Haldimand County','Georgina',
  'Bradford West Gwillimbury','New Tecumseth','Innisfil','Scarborough','Etobicoke','North York'],
 QC:['Mirabel','Blainville','Mascouche','Châteauguay','Rimouski','Shawinigan','Dollard-des-Ormeaux']
}).flatMap(([code,names])=>names.map(name=>({
 code,name:[name,name],key:'inquiry-'+code+'-'+normalizePlace(name),inquiry:true
})))
const directoryPlaces=[...places,...inquiryPlaces]
function cityTerms(c){
 const names=[...c.name,...(c.inquiry?[]:[c.key]),...({
  'north-vancouver':['City of North Vancouver','District of North Vancouver'],
  langley:['City of Langley','Township of Langley','Langley Township'],
  'greater-sudbury':['Sudbury'],
  'inquiry-NS-capebreton':['Cap-Breton','Cape Breton Regional Municipality'],
  'inquiry-AB-woodbuffalo':['Regional Municipality of Wood Buffalo'],
  'inquiry-ON-norfolkcounty':['Comté de Norfolk'],
  'inquiry-ON-haldimandcounty':['Comté de Haldimand']
 }[c.key]||[])]
 return names.map(normalizePlace)
}
function matchesCity(c,q,exact=false){
 return cityTerms(c).some(n=>(exact?n===q:n.includes(q))||n+c.code.toLowerCase()===q)
}
function cityDirectory(l){
 const t=(a,b)=>l?b:a,locale=t('en-CA','fr-CA')
 const codes=Object.keys(regions).sort((a,b)=>regions[a][l].localeCompare(regions[b][l],locale))
 return `<section class="cityIntro"><div class="wrap"><div class="eyebrow">${leaf}Canada</div><h1>${directoryTitle[l]}</h1>
 <p>${t('Cities and services across Canada. Choose a service beside your city.','Villes et services au Canada. Choisissez un service à côté de votre ville.')} ${areaMessage[l]}</p></div></section>
 <section class="wrap finder" id="locations">
 <div class="filters">
 <label>${t('City','Ville')}<div>${icon('MapPin')}<input type="search" id="findCity" autocomplete="off" maxlength="80" placeholder="${t('Search by city name','Rechercher une ville')}"></div></label>
 <label>${t('Province or territory','Province ou territoire')}<select id="findRegion"><option value="">${t('All of Canada','Tout le Canada')}</option>${codes.map(code=>`<option value="${code}">${regions[code][l]}</option>`).join('')}</select></label>
 <label>Service<select id="findService"><option value="">${t('All services','Tous les services')}</option>${catalog.slice(0,3).map((c,k)=>`<option value="${k}">${c.name[l]}</option>`).join('')}</select></label>
 </div>
 <div class="tally"><strong id="matches" aria-live="polite">${directoryPlaces.length} ${t('locations','villes')}</strong><button data-reset>${t('Clear filters','Réinitialiser')}</button></div>
 <div id="unlisted" hidden><h2>${t('Check your address','Vérifiez votre adresse')}</h2><p>${t('You can still request a quote. Confirm your city or postal code in the form.','Vous pouvez quand même demander un devis. Vérifiez votre ville ou votre code postal dans le formulaire.')}</p><button class="btn orange" data-quote>${t('Get a quote','Obtenir un devis')}${icon('ArrowRight')}</button></div>
 ${codes.map(code=>`<section class="region" data-code="${code}"><h2>${regions[code][l]}</h2>
 ${directoryPlaces.filter(c=>c.code===code).sort((a,b)=>a.name[l].localeCompare(b.name[l],locale)).map(c=>`<div class="cityRow" data-key="${c.key}"><h3>${c.name[l]}${c.inquiry?`<small>${t('Check availability','Vérifier la disponibilité')}</small>`:''}</h3>
 ${catalog.slice(0,3).map((service,k)=>c.inquiry?
 `<button type="button" data-inquiry="${c.key}" data-item="${k}" aria-label="${service.name[l]} · ${c.name[l]} · ${t('Check availability','Vérifier la disponibilité')}">${service.name[l]}${icon('ArrowRight',17)}</button>`:
 `<a data-item="${k}" data-place="${c.key}" href="${pathFor(k,l,c)}" aria-label="${service.name[l]} · ${c.name[l]}">${service.name[l]}${icon('ArrowUpRight',17)}</a>`).join('')}</div>`).join('')}</section>`).join('')}
 <div class="outside"><h3>${t('Can’t find your community?','Votre ville ne figure pas dans la liste?')}</h3>
 <button class="btn black" data-quote>${t('Ask about your address','Vérifier votre adresse')}${icon('ArrowRight')}</button></div></section>`
}
function directoryLink(i,l){
 const t=(a,b)=>l?b:a
 return `<a class="cityLink" data-directory="${i}" href="${pathFor(-2,l)}">${icon('MapPin')} ${t('Find your city','Trouvez votre ville')} ${icon('ArrowRight',17)}</a>`
}
// Examples describe possible access situations, never completed jobs or guaranteed coverage.
const contexts=[
 ['toronto montreal quebec ottawa vancouver victoria halifax kingston hamilton st-johns saint-john fredericton charlottetown winnipeg new-westminster',
  ['If a shop shares an entrance with apartments, identify the damaged pane and which door residents still use.','Si un commerce partage son entrée avec des logements, précisez la vitre touchée et la porte utilisée par les résidents.'],
  ['For a vacant shop below occupied units, separate the storefront checks from the common stairwell and rear entrance.','Pour un commerce vacant sous des logements occupés, distinguez la vitrine, la cage d’escalier commune et l’entrée arrière.'],
  ['For a sidewalk-facing renovation, mark door swings, shared entrances and the section that needs a pedestrian passage on your sketch.','Pour des travaux en bordure de trottoir, indiquez le sens des portes, les entrées communes et le passage piéton sur votre croquis.']],
 ['mississauga brampton vaughan milton oshawa cambridge windsor sarnia delta abbotsford richmond langley edmonton laval longueuil leduc drummondville dieppe brantford surrey thunder-bay granby',
  ['For a warehouse or industrial unit, tell us whether the opening is at the office, a loading bay or a yard gate. Include the unit or bay number.','Pour un local industriel, précisez si les dommages touchent le bureau, le quai ou le portail de la cour. Indiquez le numéro du local ou du quai.'],
  ['For an empty industrial unit, list each loading door and gate to check. Identify any shared yard that remains active.','Pour un local industriel vacant, énumérez les portes de quai et les portails à vérifier. Précisez si une cour commune reste en activité.'],
  ['For work beside a loading yard, mark the truck entrance and delivery hours. Give each wall run separately if the enclosure turns a corner.','Pour des travaux près d’une cour de livraison, indiquez l’entrée des camions et les heures de livraison. Détaillez les sections de chaque côté des angles.']],
 ['iqaluit whitehorse yellowknife fort-mcmurray thompson prince-george timmins greater-sudbury north-bay sault-ste-marie grande-prairie corner-brook sydney saguenay',
  ['For a site outside the centre, add a building number or landmark and a local contact who can meet the crew. We’ll check travel and materials first.','Pour un site éloigné du centre, ajoutez le numéro de bâtiment ou un repère et le nom de la personne sur place. Nous vérifierons le trajet et les matériaux.'],
  ['If you manage the property from another city, name a local keyholder and set a reporting schedule. Mention any seasonal limits on access.','Si vous gérez le bâtiment à distance, désignez une personne sur place qui a les clés et fixez la fréquence des rapports. Précisez les contraintes saisonnières.'],
  ['For a site with limited delivery access, identify an unloading area and storage space. Include dates for both installation and removal.','Si les livraisons sont difficiles, indiquez une zone de déchargement et un espace de stockage. Ajoutez les dates de pose et de retrait.']],
 ['calgary red-deer lethbridge medicine-hat airdrie regina saskatoon moose-jaw prince-albert brandon vernon kelowna st-albert',
  ['For an address on a numbered street, include the direction or quadrant if it applies. Describe which side of the building has the broken opening.','Si la rue est numérotée, précisez la direction ou le quadrant, le cas échéant. Indiquez de quel côté du bâtiment se trouve l’ouverture endommagée.'],
  ['For a detached property, specify whether the garage, side gate and lane-facing windows need the same checks as the main building.','Pour une propriété individuelle, précisez si le garage, le portail latéral et les fenêtres sur la ruelle nécessitent les mêmes vérifications que le bâtiment principal.'],
  ['For a corner lot, give the run along each street and mark the entry for site deliveries. Add the quadrant or direction where applicable.','Pour un terrain en coin, indiquez la longueur sur chaque rue et marquez l’entrée des livraisons. Ajoutez le quadrant ou la direction, le cas échéant.']],
 ['caledon clarington halton-hills kawartha-lakes chatham-kent quinte-west leamington fort-erie grimsby mission chilliwack saanich maple-ridge levis gatineau terrebonne',
  ['For a long driveway or multiple buildings, include the community name and describe which entrance leads to the damage.','Pour une longue allée ou plusieurs bâtiments, indiquez la localité et décrivez l’entrée qui mène aux dommages.'],
  ['List the buildings at each address and indicate which outbuildings to include. The scheduler counts one visit per property per round.','Énumérez les bâtiments à chaque adresse et précisez les dépendances à inclure. Le calcul prévoit une visite par propriété à chaque tournée.'],
  ['If the boundary crosses several driveways, mark the breaks and the width of each opening. Give a separate length for each continuous wall.','Si la limite traverse plusieurs allées, marquez chaque interruption et sa largeur. Indiquez la longueur de chaque section continue.']],
 ['',
  ['For a storefront in a plaza, add the unit number and the nearest entrance. Mention if the broken glass faces the parking lot or a service lane.','Pour un commerce dans un centre commercial, indiquez le numéro du local et l’entrée la plus proche. Précisez si la vitre donne sur le stationnement ou la voie de service.'],
  ['For a vacant unit in a shared building, identify the entrances under your control and who can provide access to any common areas.','Pour un local vacant dans un immeuble partagé, identifiez les entrées sous votre responsabilité et la personne qui donne accès aux espaces communs.'],
  ['For a retail fit-out, give the storefront width, the depth of the side returns and the opening needed for deliveries.','Pour un aménagement commercial, indiquez la largeur de la vitrine, la profondeur des retours et la largeur de passage requise pour les livraisons.']]
]
function localPlan(i,l,city){
 const t=(a,b)=>l?b:a
 const note=accessPrompts[city.key]?.[i]?.[l]||contexts.find(group=>!group[0]||group[0].split(' ').includes(city.key))[i+1][l]
 const title=[t('Find the damaged entrance','Repérer l’entrée endommagée'),t('Plan access for inspections','Accès pour les inspections'),t('Locate the site entrance','Repérer l’accès au chantier')][i]
 return `<section class="wrap access" id="access"><div class="directions">
 <p class="location">${icon('MapPin',18)}${city.name[l]} · ${regions[city.code][l]}</p><h2>${title}</h2>
 <p>${note}</p><label for="nearby">${t('Choose a nearby street or enter a cross street','Choisissez une rue à proximité ou indiquez une rue transversale')}</label>
 <div class="roadOptions">${city.roads.map(([name],k)=>`<button data-road="${k}" aria-pressed="false"><b>${k+1}</b>${name}</button>`).join('')}</div>
 <input type="text" id="nearby" maxlength="100" autocomplete="off" placeholder="${t('Street or intersection (optional)','Rue ou intersection (facultatif)')}">
 </div><figure><div class="roadMap"><img width="1000" height="600" src="assets/maps/${city.id}.svg" alt="${t('Street map of part of ','Carte routière d’un secteur de ')+city.name[l]}">
 ${city.roads.map(([name],k)=>`<button class="pin pin${k}" data-road="${k}" aria-pressed="false" aria-label="${name}">${k+1}</button>`).join('')}
 </div><figcaption>${t('Adapted from','Adapté de')} <a href="https://www150.statcan.gc.ca/n1/${t('en','fr')}/catalogue/92-500-X2025001" target="_blank" rel="noopener noreferrer">${t('Statistics Canada, Road Network File, 2025','Statistique Canada, Fichier du réseau routier, 2025')}</a></figcaption></figure></section>`
}

// Link public-space work to the actual local authority. These prompts do not determine permit eligibility.
const localPermits={
 toronto:['https://www.toronto.ca/services-payments/building-construction/infrastructure-city-construction/construction-standards-permits/construction-permits/street-occupation-permit/','If panels or equipment extend onto a sidewalk, mark the occupied width and check Toronto’s street occupation process.','Si des panneaux ou du matériel empiètent sur le trottoir, indiquez la largeur occupée et vérifiez la procédure de la Ville de Toronto.'],
 montreal:['https://montreal.ca/sujets/occupation-du-domaine-public','Name the borough and indicate any use of the lane, sidewalk or roadway. Check the borough’s process before setting installation dates.','Précisez l’arrondissement et toute utilisation de la ruelle, du trottoir ou de la chaussée. Vérifiez les démarches de l’arrondissement avant de fixer les dates de pose.'],
 vancouver:['https://vancouver.ca/files/cov/sign-by-law-user-guides-hoarding-signs.pdf','For printed panels, distinguish signs on a construction fence from signs on a covered walkway. Check the City’s hoarding sign guide before printing.','Pour les panneaux imprimés, distinguez les enseignes sur clôture de celles sur passage couvert. Consultez le guide municipal avant l’impression.'],
 calgary:['https://www.calgary.ca/roads/permits/hoarding.html','Show the lane, boulevard and sidewalk on the plan. Check Calgary’s hoarding permit guidance if the enclosure uses City space.','Indiquez la ruelle, le boulevard et le trottoir sur le plan. Consultez les règles de Calgary si la palissade occupe le domaine public.'],
 edmonton:['https://www.edmonton.ca/business_economy/construction-permits','Flag work affecting a street or sidewalk and check Edmonton’s on-street construction and maintenance (OSCAM) process.','Signalez les travaux qui touchent la voie publique et consultez la procédure OSCAM de la Ville d’Edmonton.'],
 ottawa:['https://ottawa.ca/en/planning-development-and-construction/construction-right-way/temporary-construction-related-encroachments','Mark where equipment and panels will be staged. Check Ottawa’s temporary encroachment guidance if materials will occupy City property.','Indiquez où le matériel et les panneaux seront déposés. Consultez les règles d’Ottawa sur les empiétements temporaires si vous utilisez le domaine municipal.']
}
const buildingTypes=[['Detached house','Maison individuelle'],['Apartment or duplex','Appartement ou duplex'],['Row or semi-detached house','Maison en rangée ou jumelée']]
const buildingNotes=[
 [['Is the broken opening on the house or a detached garage? Identify the side of the building that faces the street.','L’ouverture se trouve-t-elle sur la maison ou le garage détaché? Précisez la façade donnant sur la rue.'],['Give the unit and floor. Explain whether the damage affects a private entrance or a shared lobby.','Indiquez le logement et l’étage. Précisez si les dommages touchent une entrée privée ou le hall commun.'],['Give the unit number and distinguish your entrance from the neighbouring door. Mention shared rear access.','Indiquez le numéro du logement et distinguez votre porte de celle du voisin. Signalez tout accès arrière commun.']],
 [['List the house, garage and outbuildings separately so the visit covers the right doors.','Énumérez la maison, le garage et les dépendances pour préciser les portes à vérifier.'],['Identify the vacant unit and who can authorize checks of common areas. The building may still be occupied.','Précisez le logement vacant et la personne qui autorise les visites des espaces communs. D’autres logements peuvent être occupés.'],['Mark shared paths and gates. Specify who can grant access to an enclosed yard.','Précisez les passages et les barrières partagés. Indiquez qui peut donner accès à la cour fermée.']],
 [['Show where materials can be unloaded and whether a driveway must remain usable.','Indiquez le point de déchargement et précisez si l’entrée de garage doit rester accessible.'],['Mark the main entrance, delivery area and resident access on the sketch. Include building work hours.','Indiquez l’entrée principale, la zone de livraison et le passage des résidents sur le croquis. Ajoutez les heures de travaux permises.'],['List the separate wall runs between driveways. Show shared paths and access to neighbouring homes.','Détaillez les sections entre les entrées de garage. Indiquez les allées communes et les accès aux maisons voisines.']]
]
function localContext(i,l,c){
 const t=(a,b)=>l?b:a
 const area=({'fort-mcmurray':'Wood Buffalo',sydney:'Cape Breton',langley:t('Langley city and township','Ville et canton de Langley'),'north-vancouver':t('North Vancouver city and district','Ville et district de North Vancouver')})[c.key]||c.name[l]
 const permit=i===2?localPermits[c.key]:null
 const resource=permit||(c.key==='montreal'&&i===1?['https://montreal.ca/articles/entretien-des-batiments-vos-obligations-comme-proprietaire-58471','Check the city’s maintenance guidance and identify the borough and the person responsible for the vacant building.','Consultez les consignes municipales sur l’entretien et précisez l’arrondissement et la personne responsable du bâtiment vacant.']:null)
 const order=[0,1,2].sort((a,b)=>c.housing[b]-c.housing[a])
 return `<section class="wrap localScope" id="local">
 <div><h2>${t('Planning for','Préparer le projet')}${l?' '+cityQualifier(c,l):' '+c.name[l]}</h2>
 <p>${t('What should I include for my building?','Quels détails fournir pour mon bâtiment?')}</p>
 ${resource?`<p class="permit">${resource[l+1]} <a target="_blank" rel="noopener noreferrer" href="${c.key==='ottawa'&&l?'https://ottawa.ca/fr/urbanisme-amenagement-et-construction/construction-sur-lemprise/empietements-temporaires-relies-la-construction':resource[0]}">${t('City guidance','Consignes municipales')} ↗</a></p>`:''}${localLinks(i,l,c)}</div>
 <div>${order.map((k,j)=>`<details id="building-${k}" ${j?'':'open'}><summary>${buildingTypes[k][l]} ${icon('Plus',17)}</summary><p>${buildingNotes[i][k][l]}</p></details>`).join('')}
 <small>${area} · ${t('Share of households by dwelling type','Ménages par type de logement')} · ${t('detached','individuel')} ${c.housing[0]}% · ${t('apartment or duplex','appartement ou duplex')} ${c.housing[1]}% · ${t('row or semi-detached','en rangée ou jumelé')} ${c.housing[2]}%. ${t('Rounded, selected types.','Catégories choisies, chiffres arrondis.')} <a target="_blank" rel="noopener noreferrer" href="https://www150.statcan.gc.ca/t1/tbl1/${t('en','fr')}/tv.action?pid=9810024001">${t('Statistics Canada, 2021 Census','Statistique Canada, Recensement de 2021')} ↗</a></small></div></section>`
}

// Editorial groupings for navigation, not dispatch zones.
const localGroups=[
 'toronto mississauga vaughan markham','mississauga brampton caledon milton',
 'vaughan richmond-hill markham aurora','aurora newmarket richmond-hill',
 'pickering ajax whitby oshawa clarington','burlington hamilton oakville milton halton-hills',
 'st-catharines niagara-falls welland grimsby fort-erie','kitchener waterloo cambridge guelph',
 'london st-thomas woodstock stratford','windsor leamington chatham-kent',
 'barrie orillia collingwood','peterborough kawartha-lakes','belleville quinte-west kingston',
 'ottawa gatineau','montreal laval longueuil brossard','laval terrebonne saint-jerome repentigny',
 'longueuil saint-jean-sur-richelieu saint-hyacinthe granby','quebec levis',
 'vancouver north-vancouver burnaby richmond','burnaby coquitlam new-westminster maple-ridge',
 'surrey langley delta richmond','abbotsford mission chilliwack','victoria saanich',
 'kelowna vernon','edmonton st-albert leduc','calgary airdrie','moncton dieppe','regina moose-jaw'
].map(s=>s.split(' '))
function localLinks(i,l,c){
 const nearby=new Set(localGroups.filter(g=>g.includes(c.key)).flat())
 nearby.delete(c.key)
 const links=Array.from(nearby).slice(0,4).map(key=>places.find(p=>p.key===key))
 return links.length?`<div class="nearCities"><strong>${l?'Autres villes à proximité':'Other nearby cities'}</strong>${links.map(place=>`<a href="${pathFor(i,l,place)}">${place.name[l]} ${icon('ArrowUpRight',15)}</a>`).join('')}</div>`:''
}
const accessPrompts={
 toronto:[['For a storefront on Queen Street, tell us if the unit number is on a side street and whether tenants enter beside the display.','Pour une vitrine sur la rue Queen, précisez si le numéro du local donne sur une rue latérale et si des locataires entrent à côté de la vitrine.'],['For a vacant shop below apartments on Bloor Street, list the shared stairwell separately from the commercial entrance.','Pour un local vacant sous des logements de la rue Bloor, distinguez l’escalier commun de l’entrée commerciale.']],
 montreal:[['For a duplex with exterior stairs, give the civic number and landing for the affected door. On a corner, include both street names.','Pour un duplex avec escalier extérieur, indiquez le numéro civique et le palier de la porte touchée. À un coin de rue, précisez les deux rues.'],['For a plex, identify which dwelling is vacant and who can open the common vestibule or rear lane gate.','Pour un plex, identifiez le logement vacant et la personne qui peut ouvrir le vestibule commun ou la barrière de la ruelle.']],
 ottawa:[['For a ByWard Market shop with a courtyard entrance, give the storefront address and the name of the access lane.','Pour un commerce du marché By avec entrée sur cour, donnez l’adresse de la vitrine et le nom de la voie d’accès.'],['For an outlying Ottawa property, include the community and whether the detached buildings need checks on the same visit.','Pour un bâtiment en périphérie d’Ottawa, indiquez la localité et les dépendances à vérifier pendant la visite.']],
 calgary:[['Include the street quadrant and say whether the broken opening faces the avenue or the rear lane.','Précisez le quadrant et indiquez si l’ouverture donne sur l’avenue ou sur la ruelle.'],['If a garage faces a back lane, list that entrance separately and supply the quadrant for the main address.','Si le garage donne sur une ruelle, inscrivez cette entrée séparément et précisez le quadrant de l’adresse principale.']],
 edmonton:[['On a numbered street, spell out Street or Avenue and include the quadrant and bay number.','Pour une voie numérotée, précisez s’il s’agit d’une rue ou d’une avenue, le quadrant et le numéro de la baie.'],['For a multi-bay unit, list the numbered avenue and each loading door to inspect, including access through a shared yard.','Pour un local à plusieurs quais, indiquez l’avenue numérotée, les portes à inspecter et les accès par la cour commune.']],
 vancouver:[['Give the east or west street prefix and say whether access is through a strata lobby, a shop or the lane.','Précisez le préfixe Est ou Ouest et l’accès par le hall de la copropriété, le commerce ou la ruelle.'],['If there is a laneway house, clarify whether the visit covers that dwelling, the main house or both.','En présence d’une maison de ruelle, précisez si la visite vise cette habitation, la maison principale ou les deux.']]
}
