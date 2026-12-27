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
function cityDirectory(l){
 const t=(a,b)=>l?b:a,locale=t('en-CA','fr-CA')
 const codes=Object.keys(regions).sort((a,b)=>regions[a][l].localeCompare(regions[b][l],locale))
 return `<section class="cityIntro"><div class="wrap"><div class="eyebrow">${leaf}Canada</div><h1>${directoryTitle[l]}</h1>
 <p>${t('Cities and services are grouped by province and territory. Select a city to see your options.','Villes et services sont regroupés par province et territoire. Choisissez une ville pour voir les services offerts.')} ${areaMessage[l]}</p></div></section>
 <section class="wrap finder" id="locations">
 <div class="filters">
 <label>${t('City','Ville')}<div>${icon('MapPin')}<input type="search" id="findCity" autocomplete="off" maxlength="80" placeholder="${t('Search by city name','Rechercher une ville')}"></div></label>
 <label>${t('Province or territory','Province ou territoire')}<select id="findRegion"><option value="">${t('All of Canada','Tout le Canada')}</option>${codes.map(code=>`<option value="${code}">${regions[code][l]}</option>`).join('')}</select></label>
 <label>Service<select id="findService"><option value="">${t('All services','Tous les services')}</option>${catalog.slice(0,3).map((c,k)=>`<option value="${k}">${c.name[l]}</option>`).join('')}</select></label>
 </div>
 <div class="tally"><strong id="matches" aria-live="polite">${places.length} ${t('locations','villes')}</strong><button data-reset>${t('Clear filters','Réinitialiser')}</button></div>
 <div id="unlisted" hidden><h2>${t('No city found','Aucune ville trouvée')}</h2><p>${t('Try a different spelling or enter your city or postal code in a quote request.','Essayez une autre orthographe ou indiquez votre ville ou votre code postal dans une demande de devis.')}</p><button class="btn orange" data-quote>${t('Get a quote','Obtenir un devis')}${icon('ArrowRight')}</button></div>
 ${codes.map(code=>`<section class="region" data-code="${code}"><h2>${regions[code][l]}</h2>
 ${places.filter(c=>c.code===code).sort((a,b)=>a.name[l].localeCompare(b.name[l],locale)).map(c=>`<div class="cityRow" data-key="${c.key}"><h3>${c.name[l]}</h3>
 ${catalog.slice(0,3).map((service,k)=>`<a data-item="${k}" data-place="${c.key}" href="${pathFor(k,l,c)}" aria-label="${service.name[l]} · ${c.name[l]}">${service.name[l]}${icon('ArrowUpRight',17)}</a>`).join('')}</div>`).join('')}</section>`).join('')}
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
 const note=contexts.find(group=>!group[0]||group[0].split(' ').includes(city.key))[i+1][l]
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
