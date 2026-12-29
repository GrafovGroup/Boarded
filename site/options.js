// Comparison cards choose an editable request scope, never a reservation.
const bundles=[
 [
  [['Window or door','Fenêtre ou porte'],['Cover the damaged opening. Ask for a separate glass or door repair quote if available.','Couvrez l’ouverture endommagée. Demandez un devis distinct pour le verre ou la porte si le service est disponible.'],[],[2]],
  [['Storefront protection','Protection de vitrine'],['Identify display panes, the customer entrance and the doors that must stay accessible.','Précisez les vitrines touchées, l’entrée de la clientèle et les portes à garder accessibles.'],[2],[]],
  [['Insurance records','Dossier d’assurance'],['Request temporary covers, before-and-after photos and an itemized invoice for your file.','Demandez des panneaux temporaires, des photos avant et après les travaux et une facture détaillée.'],[],[0,1]]
 ],[
  [['Secure once','Protection ponctuelle'],['Board exposed openings. Ask us to compare plywood with steel panels for longer vacancies.','Protégez les ouvertures. Pour une longue vacance, demandez une comparaison du contreplaqué et de l’acier.'],[0],[2]],
  [['Scheduled visits','Visites planifiées'],['Choose a frequency and request a dated photo report for each visit.','Choisissez la fréquence et demandez un rapport photo daté après chaque visite.'],[2],[0,1]],
  [['Property portfolio','Parc immobilier'],['Group multiple sites. Request separate site pricing, reporting and a contact plan for exceptions.','Regroupez vos sites. Demandez les prix et les rapports par immeuble et une procédure en cas d’anomalie.'],[1,2],[0,1,3]]
 ],[
  [['Plain partitions','Cloisons simples'],['Split off a work area. Include the wall runs and mark any gates or turns.','Isolez les travaux. Indiquez les longueurs, les accès et les angles de la palissade.'],[0],[]],
  [['Printed storefront','Vitrine imprimée'],['Enclose a shopfront and price the graphics separately. Add your artwork deadline.','Fermez la devanture et faites chiffrer l’impression à part. Indiquez la date limite du visuel.'],[1,2],[0]],
  [['Phased project','Projet par étapes'],['Plan installation, changes between phases and final removal. Request separate costs by stage.','Planifiez la pose, les déplacements et le démontage. Demandez un prix par étape.'],[0],[1,2]]
 ],[
  [['Complete kit','Ensemble complet'],['Plan a new rink. Ask for boards, liner, connectors and delivery broken out by item.','Planifiez une patinoire neuve. Demandez le détail des bandes, de la toile, des raccords et du transport.'],[0],[0,1]],
  [['Replacement liner','Toile de rechange'],['Supply inside dimensions and board height. We’ll confirm the required overhang.','Indiquez les dimensions intérieures et la hauteur des bandes. Nous vérifierons le débord nécessaire.'],[2],[]],
  [['Extend or install','Agrandir ou installer'],['Match existing panels. Ask about seasonal installation and spring removal at your address.','Trouvez des bandes compatibles. Vérifiez la disponibilité de la pose saisonnière et du démontage au printemps.'],[1],[2]]
 ],[
  [['Single gift','Cadeau individuel'],['Choose maple or walnut and preview a name or message before requesting a proof.','Choisissez l’érable ou le noyer et essayez un nom ou un message avant de demander une épreuve.'],[0],[0]],
  [['Corporate gifts','Cadeaux d’entreprise'],['Use one logo across a batch. Add your event date and ask about individual names.','Utilisez un logo commun. Indiquez la date de l’événement et demandez la personnalisation des noms.'],[1],[0,1]],
  [['Wholesale orders','Commandes en gros'],['Compare quantities, packaging and repeat orders. Confirm dimensions before production.','Comparez les volumes, l’emballage et les commandes récurrentes. Confirmez le format avant la production.'],[2],[1,2]]
 ]
]
const budgetBasis=[['per opening','par ouverture'],['per visit','par visite'],['per square foot','par pied carré'],['per linear foot of boards','par pied linéaire de bande'],['per board','par planche']]
const exampleScope=[
 ['Two storefront panes and a door. Specify which entrance stays open and request photos before and after the work.','Deux vitrines et une porte. Précisez quelle entrée doit rester ouverte et demandez des photos avant et après les travaux.'],
 ['Three properties visited every two weeks means six visits in four weeks. Request a separate report for each address.','Trois immeubles visités toutes les deux semaines donnent six visites en quatre semaines. Demandez un rapport par adresse.'],
 ['A 40 ft front and a 12 ft return, both 8 ft high, give 416 sq ft on one face before openings. Price graphics separately.','Une façade de 40 pi et un retour de 12 pi sur 8 pi de haut donnent 416 pi² sur une face avant déduction des ouvertures. Faites chiffrer les visuels à part.'],
 ['A 40 × 20 ft rink has a 120 ft perimeter. Confirm corners, fasteners, liner margins and freight before ordering.','Une patinoire de 40 × 20 pi a un périmètre de 120 pi. Vérifiez les coins, les attaches, la marge de toile et le transport avant de commander.'],
 ['For 24 maple gifts, start with a logo proof. Confirm name variations, packaging and the event deadline before engraving.','Pour 24 cadeaux en érable, commencez par une épreuve du logo. Confirmez les noms, l’emballage et la date de l’événement avant la gravure.']
]
function packageChooser(i,l){
 const t=(a,b)=>l?b:a
 return `<section class="wrap compare" id="options"><h2>${[t('What should we cover?','Que faut-il couvrir?'),t('Compare protection plans','Comparer les plans de protection'),t('Choose an enclosure','Choisir une palissade'),t('Kits, parts and installation','Ensembles, pièces et installation'),t('From one gift to a full batch','Du cadeau unique à la série')][i]}</h2>
 <p>${t('Start with an option and edit the details in your request. We’ll confirm availability and pricing.','Choisissez une option et modifiez les détails dans la demande. Nous confirmerons la disponibilité et le prix.')}</p>
 <div class="scopeGrid">${bundles[i].map(([name,body],k)=>`<button data-bundle="${k}"><b>0${k+1}</b><strong>${name[l]}</strong><span>${body[l]}</span><em>${t('Choose this option','Choisir cette option')} ${icon('ArrowUpRight',18)}</em></button>`).join('')}</div>
 ${i===1?`<details class="sample"><summary>${t('What goes in a visit report?','Que contient le rapport de visite?')} ${icon('Plus')}</summary><p>${t('Sample entry · Site A, 9:30 a.m. Front panels intact. Rear gate latch loose. Photo 02 attached. Manager notified at 9:40 a.m. Approval pending for latch repair.','Exemple · Site A, 9 h 30. Panneaux avant intacts. Loquet arrière desserré. Photo 02 jointe. Gestionnaire avisé à 9 h 40. Réparation en attente d’autorisation.')}</p></details>`:''}</section>`
}
function budgetTool(i,l){
 const t=(a,b)=>l?b:a
 return `<details class="budget" id="budget"><summary>${t('Check your budget','Calculer votre budget')} ${icon('Plus',20)}</summary>
 <p>${exampleScope[i][l]}</p><p>${t('Use your own rates in CAD. This planning total excludes tax and stays on your device. It is not a quote.','Entrez vos propres tarifs en dollars canadiens. Le total avant taxes reste sur votre appareil. Il ne constitue pas un devis.')}</p>
 <div class="budgetFields">${[t('Rate','Tarif')+' '+budgetBasis[i][l],t('Fixed charges','Frais fixes')].map((s,k)=>`<label>${s}<input data-cost="${k}" type="text" inputmode="decimal" maxlength="12" placeholder="${k?'0':t('Your rate','Votre tarif')}"></label>`).join('')}</div>
 <div class="total" role="status"></div></details>`
}
function gallery(l){
 const t=(a,b)=>l?b:a
 return `<section id="projects" class="projects wrap">
 <div class="sectionhead"><h2>${t('Project examples','Exemples de projets')}</h2><div class="browse">
 <button data-turn="-1" aria-label="${t('Previous project','Projet précédent')}">${icon('ArrowRight')}</button>
 <button data-turn="1" aria-label="${t('Next project','Projet suivant')}">${icon('ArrowRight')}</button></div></div>
 <div class="galleryBody" aria-live="polite">${catalog.map((c,i)=>`<article data-project="${i}" ${i?'hidden':''}>
 <img src="assets/${c.image}.webp" loading="lazy" alt="${c.alt[l]}"><div><span>0${i+1} / 05</span><h3>${c.name[l]}</h3><p>${exampleScope[i][l]}</p>
 <button class="btn orange" data-example="${i}">${t('Use this example','Utiliser cet exemple')} ${icon('ArrowUpRight')}</button></div></article>`).join('')}</div>
 <div class="thumbs">${catalog.map((c,i)=>`<button data-thumb="${i}" aria-pressed="${!i}" aria-label="${c.name[l]}"><img src="assets/${c.image}.webp" loading="lazy" alt=""><span>${c.name[l]}</span></button>`).join('')}</div></section>`
}
function company(l){
 const t=(a,b)=>l?b:a
 return `<section class="wrap company" id="about"><div><h2>${t('About Boarded.ca','À propos de Boarded.ca')}</h2>
 <p>${t('We secure damaged and vacant properties, plan temporary enclosures and take custom orders for rink components and hardwood boards across Canada. Our team checks each address or delivery area before confirming a price and date.','Nous protégeons les bâtiments endommagés ou vacants, planifions des palissades et prenons des commandes de patinoires et de planches en bois franc au Canada. Notre équipe vérifie chaque adresse ou zone de livraison avant de confirmer le prix et la date.')}</p>
 <h3 id="contact">${t('Contact us','Nous joindre')}</h3>${phoneLink(l)}<button class="textlink" data-quote>${t('Request a quote','Demander un devis')} ${icon('ArrowUpRight',17)}</button></div>
 <div id="privacy"><h2>${t('Privacy','Confidentialité')}</h2>
 <p>${t('We use your contact details, location and project information to review your request and respond. Photos are optional. Leave out faces, personal documents, access codes and alarm details.','Nous utilisons vos coordonnées, votre emplacement et les détails du projet pour étudier votre demande et vous répondre. Les photos sont facultatives. Évitez les visages, les documents personnels et les codes d’accès ou d’alarme.')}</p>
 <p>${t('On the public site, Formspree handles submitted requests and images for our team. Unsent drafts stay in this tab until you clear them or close it. Call us with questions about your information or to request a correction or deletion.','Sur le site public, Formspree traite les demandes et les images envoyées à notre équipe. Les brouillons restent dans cet onglet jusqu’à leur suppression ou sa fermeture. Appelez-nous pour toute question ou pour demander une correction ou une suppression.')}</p>
 <p>${t('We count interactions such as call taps and requests by language and offering. These counts exclude form contents, pictures and search terms.','Nous comptons les clics d’appel et les demandes par langue et par offre. Ces comptes excluent le contenu des formulaires, les photos et les recherches.')}</p></div></section>`
}
