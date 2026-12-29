// Guide index is route -3. Article IDs follow in stable publication order.
const guideSources={
 claims:[['Financial Consumer Agency of Canada · Making an insurance claim','https://www.canada.ca/en/financial-consumer-agency/services/insurance/make-claim.html'],['Agence de la consommation en matière financière du Canada · Présenter une réclamation','https://www.canada.ca/fr/agence-consommation-matiere-financiere/services/assurance/presenter-reclamation.html']],
 garage:[['Garaga · Garage door safety','https://www.garaga.com/blog/june-its-garage-door-safety-month'],['Garaga · Sécurité des portes de garage (en anglais)','https://www.garaga.com/blog/june-its-garage-door-safety-month']],
 escape:[['Government of Canada · Home fire prevention','https://www.canada.ca/en/department-national-defence/services/benefits-military/military-housing/home-fire-prevention-booklet.html'],['Québec · Plan d’évacuation de la maison','https://www.quebec.ca/securite-situations-urgence/urgences-sinistres-risques-naturels/quoi-faire-avant-pendant-apres-urgence-sinistre/evacuer-maison/faire-le-plan-devacuation-de-sa-maison']],
 police:[['Guelph Police · Residential safety','https://www.guelphpolice.ca/homesafety'],['Sûreté du Québec · Soyez vigilant (PDF, p. 12)','https://www.sq.gouv.qc.ca/wp-content/uploads/2016/11/soyez-vigilant-document-information.pdf#page=12']],
 weather:[['Government of Canada · Thunderstorms','https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/thunderstorms/how-prepare.html'],['Gouvernement du Canada · Orages','https://www.canada.ca/fr/services/police/urgences/protection/preparez-vous/risques-urgences/orages/comment-preparer.html']],
 fire:[['Calgary · Returning after an emergency','https://www.calgary.ca/emergencies/recovering-from-emergency.html'],['Calgary · Retour après un sinistre (en anglais)','https://www.calgary.ca/emergencies/recovering-from-emergency.html']],
 vacancy:[['Montréal · Building maintenance (in French)','https://montreal.ca/articles/entretien-des-batiments-vos-obligations-comme-proprietaire-58471'],['Montréal · Entretien des bâtiments','https://montreal.ca/articles/entretien-des-batiments-vos-obligations-comme-proprietaire-58471']],
 street:[['Toronto · Street occupation permits','https://www.toronto.ca/services-payments/building-construction/infrastructure-city-construction/construction-standards-permits/construction-permits/street-occupation-permit/'],['Montréal · Occupation du domaine public','https://montreal.ca/sujets/occupation-du-domaine-public']]
}
const guideIndex={path:['board-up-guides','guides-de-placardage'],title:['Board-up guides','Guides de placardage'],
 intro:['Board-up guides help you plan a repair, protect a vacant building or compare quotes. You’ll also find buying guides for rinks and engraved boards.','Les guides de placardage vous aident à planifier une réparation, à protéger un immeuble vacant ou à comparer des devis. Consultez aussi les guides d’achat des patinoires et des planches gravées.']}
const guides=[
{
 path:['broken-window','fenetre-cassee'],title:['Broken window','Fenêtre cassée'],subtitle:['A board or a glass repair?','Panneau ou remplacement du verre?'],
 kind:0,service:0,image:'window',sources:['escape'],related:[4,2],
 intro:['A broken window needs temporary protection if it leaves a gap that people or weather can get through while you wait for a glazier.','Une fenêtre cassée peut nécessiter un panneau temporaire si elle laisse passer la pluie ou permet à quelqu’un d’entrer avant la visite du vitrier.'],
 sections:[
 ['Compare two panes','Deux vitres, deux décisions',
 'A stone chips the outer pane of a sealed bedroom window. The inner pane is still in place. A glazier can assess whether the unit can safely stay in place until the replacement arrives. Covering the whole window may take away light and a way out without solving the problem.',
 'Un caillou a ébréché la vitre extérieure d’une fenêtre à double vitrage dans une chambre. La vitre intérieure tient encore. Un vitrier peut vérifier si le vitrage peut rester en place en attendant son remplacement. Couvrir toute la fenêtre risque de priver la pièce de lumière et de bloquer une issue.'],
 ['What changes at ground level?','Pourquoi le rez-de-chaussée change la donne',
 'Now picture a missing pane beside a patio door. Someone outside could reach the latch. Even a small opening can matter more here than a long crack upstairs. Keep people and pets away from the glass. Describe what is missing from a safe distance, without testing the pane.',
 'Imaginez plutôt une vitre manquante à côté de la porte du jardin. Quelqu’un pourrait atteindre le loquet de l’extérieur. Même une petite ouverture peut alors poser plus de problèmes qu’une longue fissure à l’étage. Tenez les gens et les animaux à l’écart du verre. Décrivez les dégâts à distance, sans toucher à la vitre.'],
 ['Plan for the return visit','Prévoir le retour du vitrier',
 'Tell the crew if anyone relies on that window to escape in a fire. Keep required exits usable. Ask who will remove the panel when the glass arrives and whether the glazier will need a second visit to measure the opening.',
 'Précisez si la fenêtre sert d’issue en cas d’incendie. Gardez les sorties nécessaires accessibles. Demandez qui retirera le panneau à la livraison du verre et si le vitrier devra revenir prendre des mesures.']],
 note:['Which floor, which room, how many panes and whether the window serves as an exit.','L’étage, la pièce, le nombre de vitres et le rôle de la fenêtre dans le plan d’évacuation.']
},
{
 path:['storefront-after-a-break-in','vitrine-apres-effraction'],title:['Storefront after a break-in','Vitrine après effraction'],subtitle:['How much glass needs covering?','Quelle partie faut-il couvrir?'],
 kind:1,service:0,image:'shop',sources:['police'],related:[9,7],
 intro:['A storefront after a break-in can have one missing display pane and a perfectly usable door. Separate the damaged area from the access your shop still needs.','Une vitrine après effraction peut avoir perdu un carreau alors que la porte fonctionne encore. Distinguez la partie endommagée des accès dont le commerce a besoin.'],
 sections:[
 ['Let police check first','Laisser la police vérifier les lieux',
 'If someone may still be inside, stay out, move to safety and call 911. Report the incident to police. Leave glass, displays and door hardware untouched until police have finished examining the scene and cleared the area for work.',
 'Si quelqu’un se trouve peut-être encore à l’intérieur, restez dehors, mettez-vous à l’abri et composez le 911. Signalez l’effraction à la police. Laissez le verre, les présentoirs et la quincaillerie en place jusqu’à la fin de l’examen des lieux et attendez le feu vert de la police.'],
 ['Think in sections of glass','Repérer les sections de la façade',
 'A café has three display panes between metal uprights. The middle pane is gone, the next one is cracked and the third looks intact. Ask a glazier to assess the neighbouring glass. Before covering the exposed section, the crew should check whether the adjacent frame can support the panel.',
 'Un café compte trois vitrines séparées par des montants métalliques. Il manque la vitre du milieu, celle de gauche est fissurée et celle de droite semble intacte. Faites examiner les vitres voisines par un vitrier. Avant de couvrir la section ouverte, l’équipe doit vérifier l’état du cadre.'],
 ['Decide where people can go','Prévoir les déplacements',
 'A board closes a gap in the wall. It does nothing about loose glass over the pavement. Keep customers clear and ask building management to arrange protection for the sidewalk if needed. Confirm safe entrances and exits before reopening, including access to any apartments above the shop.',
 'Un panneau ferme une ouverture dans le mur. Du verre peut encore tomber sur le trottoir. Éloignez la clientèle et demandez au gestionnaire de protéger le passage au besoin. Avant de rouvrir, vérifiez les entrées et les sorties, y compris celles des logements au-dessus du commerce.']],
 note:['Number of display sections, condition of the entrance and any shared access to neighbouring units.','Le nombre de sections vitrées, l’état de l’entrée et les accès partagés avec les locaux voisins.']
},
{
 path:['forced-door','porte-forcee'],title:['Forced door','Porte forcée'],subtitle:['When is a locksmith enough?','Quand appeler un serrurier?'],
 kind:0,service:0,image:'door',sources:['police','escape'],related:[1,6],
 intro:['A forced door can look closed even when the bolt has nothing left to grip. The repair depends on whether the lock, the frame or the opening itself has failed.','Une porte forcée peut sembler fermée même si le pêne ne tient plus. La réparation dépend de l’état de la serrure, du cadre et de l’ouverture.'],
 sections:[
 ['Start outside','Rester à l’extérieur',
 'If you discover signs of a break-in, stay outside and contact police from a safe place. Call 911 for immediate danger. Wait until police release the scene before anyone handles the lock or moves debris.',
 'Si vous constatez des traces d’effraction, restez à l’extérieur et appelez la police depuis un endroit sûr. En cas de danger immédiat, composez le 911. Attendez que la police libère les lieux avant de toucher à la serrure ou de déplacer les débris.'],
 ['Look beyond the lock','Vérifier ce qui retient la porte',
 'A locksmith may be able to restore access the same day when only the cylinder is damaged. If the timber around the strike plate has split, a new lock still needs solid material to catch. Ask a door specialist whether the frame can be repaired now or needs a replacement.',
 'Un serrurier peut parfois rétablir l’accès le jour même si seul le cylindre est endommagé. Si le bois autour de la gâche a éclaté, même une serrure neuve aura besoin d’un appui solide. Demandez à un spécialiste si le cadre peut être réparé sur place ou doit être remplacé.'],
 ['Keep a way out','Garder une issue libre',
 'A fixed panel may suit a damaged side entrance to an empty storage unit. A household’s only exit needs a different solution. Tell the crew who is inside and which routes must stay open. Ask about a temporary working door if the original one cannot be secured.',
 'Un panneau fixe peut convenir à une entrée latérale d’un entrepôt vide. Une famille qui dépend d’une seule sortie a besoin d’une autre solution. Indiquez qui se trouve à l’intérieur et quelles issues doivent rester libres. Si la porte ne ferme plus, demandez une porte temporaire fonctionnelle.']],
 note:['Whether the door is shared, whether it is a required exit and which part appears damaged.','L’usage commun ou privé de la porte, son rôle comme issue et la partie qui semble abîmée.']
},
{
 path:['vacant-house','maison-vacante'],title:['Vacant house','Maison vacante'],subtitle:['What should stay accessible?','Quels accès garder libres?'],
 kind:2,service:1,image:'house',sources:['vacancy'],related:[6,4],
 intro:['A vacant house needs someone to notice when a secure opening becomes an easy way in. Start with the doors and windows that no longer close properly.','Une maison vacante a besoin de visites régulières pour repérer les nouveaux points d’entrée. Commencez par les portes et les fenêtres qui ne ferment plus correctement.'],
 sections:[
 ['Make a list by opening','Dresser la liste des ouvertures',
 'Take a house between tenants. The front door locks, the kitchen window is intact and the basement sash is missing. A panel over that basement opening may be enough while a replacement is on order. Covering every window would make inspections darker and add removal work for the next tenant.',
 'Prenons une maison entre deux locations. La porte se verrouille et la fenêtre de cuisine est intacte, mais il manque un châssis au sous-sol. Un panneau à cet endroit peut suffire en attendant le remplacement. Placarder toutes les fenêtres compliquerait les visites et la remise des clés.'],
 ['Give each visit a purpose','Donner un but à chaque visite',
 'Use the same labels each time, such as “lane door” and “north basement window”. Record the date, who visited, any change since the previous visit and who will arrange a repair. A note that a panel has shifted is useful only if someone follows up.',
 'Utilisez toujours les mêmes repères, par exemple « porte côté ruelle » et « fenêtre nord du sous-sol ». Notez la date, la personne sur place, les changements observés et la personne chargée de la réparation. Si un panneau a bougé, fixez aussi une date de suivi.'],
 ['Plan for a longer vacancy','Prévoir une absence prolongée',
 'If the renovation slips by months, review access with the owner and contractors. Ask the municipality about vacant-building rules and permitted coverings. Ask your insurer directly about inspection intervals and records for your particular policy. Set a date to revisit the plan.',
 'Si les travaux sont repoussés de plusieurs mois, revoyez les accès avec le propriétaire et les entrepreneurs. Vérifiez auprès de la municipalité les règles applicables aux bâtiments vacants et les protections permises. Demandez à votre assureur quelle fréquence de visite et quelles pièces justificatives votre contrat prévoit. Fixez une date de révision.']],
 note:['Expected vacancy, damaged openings, keyholder and the next planned visit.','La durée prévue de la vacance, les ouvertures endommagées, la personne qui détient les clés et la prochaine visite.']
},
{
 path:['storm-damage','degats-apres-un-orage'],title:['Storm damage','Dégâts après un orage'],subtitle:['Which openings can a panel protect?','Que peut protéger un panneau?'],
 kind:0,service:0,image:'storm',sources:['weather'],related:[0,6],
 intro:['Storm damage can leave two different paths for water to enter. A panel can shield a broken window from wind-driven rain while a roof leak needs a roofer.','Les dégâts après un orage peuvent laisser entrer l’eau à plusieurs endroits. Un panneau peut limiter la pluie qui entre par une fenêtre brisée. Une fuite du toit exige un couvreur.'],
 sections:[
 ['Wait for safe conditions','Attendre que les lieux soient sûrs',
 'Stay sheltered during the storm. Keep away from fallen wires, trees leaning on the building and hanging glass. If a line is down, stay at least 10 metres away and call the local utility from a safe location. Leave any inspection near those hazards to professionals.',
 'Restez à l’abri pendant l’orage. Éloignez-vous des fils tombés, des arbres appuyés sur le bâtiment et du verre suspendu. Restez à au moins 10 mètres de tout fil au sol et appelez le service d’électricité depuis un endroit sûr. Confiez l’inspection de ces zones à des spécialistes.'],
 ['Trace the problem from what you know','Distinguer les points d’entrée de l’eau',
 'A branch broke a living-room window. Rain is blowing onto the sill and a new wet patch is spreading across the upstairs ceiling. Tell the repair team about both. Closing the window opening may reduce further spray, but it will not stop water travelling down from the roof.',
 'Une branche a cassé la fenêtre du salon. La pluie mouille le rebord et une nouvelle tache s’étend au plafond de l’étage. Signalez les deux problèmes. Fermer la fenêtre peut réduire les projections, mais l’eau du toit peut continuer à descendre dans les murs.'],
 ['Check the next forecast','Prévoir la prochaine averse',
 'Ask when a glazier can replace the pane and who will check the temporary cover after the next bout of wind. Report any water still getting in. A board does not dry wet insulation or make the opening watertight.',
 'Demandez quand le vitrier pourra remplacer le verre et qui vérifiera le panneau après les prochaines rafales. Signalez toute infiltration persistante. Un panneau ne sèche pas l’isolant mouillé et ne garantit pas l’étanchéité de l’ouverture.']],
 note:['Affected floor, number of openings, visible obstacles and any separate roof or water damage.','L’étage touché, le nombre d’ouvertures, les obstacles visibles et les autres dégâts liés au toit ou à l’eau.']
},
{
 path:['board-up-after-a-fire','placardage-apres-incendie'],title:['Board-up after a fire','Placardage après incendie'],subtitle:['Who can authorize access?','Qui peut autoriser l’accès?'],
 kind:0,service:0,image:'fire',sources:['fire'],related:[3,9],
 intro:['Board-up after a fire can limit access to a damaged building once the authorities allow work. A boarded entrance tells you nothing about whether it is safe to go inside.','Le placardage après incendie peut limiter l’accès à un bâtiment endommagé dès que les autorités autorisent les travaux. Une entrée placardée ne signifie pas que les lieux sont sûrs.'],
 sections:[
 ['Ask what has been released','Vérifier les autorisations',
 'Stay outside the perimeter set by emergency crews. Ask the fire service who controls the scene, whether contractors may approach and which areas remain off limits. Permission to work on the exterior does not give residents permission to move back in.',
 'Respectez le périmètre établi par les secours. Demandez au service incendie qui contrôle les lieux, si les entrepreneurs peuvent s’approcher et quelles zones restent interdites. Une autorisation de travailler à l’extérieur ne permet pas aux occupants de réintégrer le bâtiment.'],
 ['Separate the openings from the repairs','Distinguer protection et réparation',
 'For example, a duplex may have an open rear door and two missing upstairs windows. The entry may need access control while the upper openings need weather protection. A qualified person must assess damaged supports before anyone attaches panels. Smoke, water and structural damage need separate attention.',
 'Dans un duplex, la porte arrière peut être ouverte et deux fenêtres à l’étage peuvent manquer. Il faut alors contrôler l’accès à la porte et limiter l’exposition à la pluie à l’étage. Une personne qualifiée doit évaluer les supports endommagés avant toute fixation. La fumée, l’eau et les dommages à la structure exigent des interventions distinctes.'],
 ['Coordinate the next entry','Organiser la prochaine visite',
 'Agree on a contact for investigators, the adjuster and restoration crews. Record which openings were covered and who can arrange to reopen them. Preserving an agreed access point can spare the next crew a second trip.',
 'Désignez une personne-ressource pour les enquêteurs, l’expert en sinistre et l’équipe de restauration. Notez quelles ouvertures ont été couvertes et qui peut les faire rouvrir. Un accès convenu à l’avance peut éviter un déplacement supplémentaire.']],
 note:['Who authorized exterior work, restricted areas and which entry the restoration team needs.','La personne qui a autorisé les travaux extérieurs, les zones interdites et l’entrée réservée à la restauration.']
},
{
 path:['garage-and-shed-security','protection-du-garage-et-du-cabanon'],title:['Garage and shed security','Protection du garage et du cabanon'],subtitle:['Why check the side entrance?','Pourquoi vérifier la porte latérale?'],
 kind:2,service:1,image:'garage',sources:['garage'],related:[2,3],
 intro:['Garage and shed security often comes down to a small opening away from the street. A broken side window can leave tools and bicycles exposed even when the main door locks.','La protection du garage et du cabanon dépend parfois d’une petite ouverture à l’abri des regards. Une fenêtre latérale brisée peut exposer les outils et les vélos même si la porte principale se verrouille.'],
 sections:[
 ['Follow the path from the lane','Partir de la ruelle',
 'Consider a detached garage behind a rental house. Everyone uses the overhead door, so a missing pane facing the lane goes unnoticed. If the window cannot be replaced before the next visit, a fitted panel can close the gap while leaving the main entrance available.',
 'Prenons un garage détaché derrière une maison en location. Tout le monde emprunte la grande porte et personne ne remarque le carreau manquant côté ruelle. Si le remplacement doit attendre la prochaine visite, un panneau ajusté peut fermer l’ouverture tout en laissant l’entrée principale libre.'],
 ['Describe what has moved','Décrire ce qui a bougé',
 'A missing pane in a fixed wall and a bent overhead door are different jobs. Stay clear of a displaced door and leave its tracks, cables and springs to a garage door technician. Explain if the door is stuck open so the crew can plan around the full width of the bay.',
 'Un carreau manquant dans un mur fixe et une porte de garage déformée demandent des interventions différentes. Éloignez-vous d’une porte déplacée et laissez les rails, les câbles et les ressorts au technicien. Précisez si la porte est bloquée en position ouverte et indiquez la largeur approximative de la baie si vous la connaissez.'],
 ['Leave access for the owner','Préserver les accès utiles',
 'Identify the door that leads into an attached house, any required exits and ventilation openings. Tell the crew what must remain clear. For seasonal storage, arrange a follow-up visit before the next long absence and name the person who will book permanent repairs.',
 'Repérez la porte qui mène à la maison attenante, les issues nécessaires et les ouvertures de ventilation. Dites à l’équipe ce qui doit rester libre. Pour un rangement saisonnier, prévoyez une visite avant la prochaine longue absence et désignez la personne qui commandera les réparations.']],
 note:['Detached or attached building, lane access, damaged window or door and the next visit date.','Le type de bâtiment, l’accès par la ruelle, la fenêtre ou la porte endommagée et la date de la prochaine visite.']
},
{
 path:['construction-hoarding-or-board-up','palissade-ou-placardage'],title:['Construction hoarding or board-up','Palissade ou placardage'],subtitle:['Where should the barrier go?','Où placer la barrière?'],
 kind:1,service:2,image:'fence',sources:['street'],related:[1,3],
 intro:['Construction hoarding or board-up? Both can be useful during a renovation. The key question is whether you need to close a hole in the building or keep people away from the work area.','Palissade ou placardage? Pour choisir, déterminez si vous devez fermer une ouverture du bâtiment ou séparer le public de la zone de travaux.'],
 sections:[
 ['Start with the shopfront','Commencer par la devanture',
 'A shop is replacing a display window overnight. If the work stays behind the storefront and the only gap is where the glass came out, a temporary panel can close that opening until the new unit arrives.',
 'Une boutique remplace sa vitrine pendant la nuit. Si les travaux restent à l’intérieur et que la seule ouverture correspond au vitrage retiré, un panneau temporaire peut fermer cette section en attendant la livraison.'],
 ['Draw the route customers will take','Tracer le trajet de la clientèle',
 'Now the same shop is removing the entire façade beside a busy mall corridor. Workers need space for materials and deliveries beyond the old window line. A temporary wall can set a clear boundary around that space. A panel at the old window would leave the work area exposed.',
 'La même boutique retire ensuite toute sa façade près d’un corridor très fréquenté. Les équipes ont besoin de place devant l’ancienne vitrine pour les matériaux et les livraisons. Une cloison temporaire peut délimiter cet espace. Un panneau à l’emplacement de la vitre laisserait la zone de travail exposée.'],
 ['Check the boundary before ordering','Valider les limites avant de commander',
 'Mark entrances, accessible paths, exits and delivery gates on a sketch. Confirm the layout with the property manager and local authority. In Toronto, for example, extending a work zone into a public right of way can require a street occupation permit. Revisit the layout as construction moves.',
 'Sur un croquis, indiquez les entrées, les parcours accessibles, les sorties et les portes de livraison. Validez le plan avec le gestionnaire et la municipalité. À Montréal, par exemple, vérifiez auprès de l’arrondissement si les travaux sur le trottoir exigent un permis d’occupation du domaine public. Revoyez le plan à chaque étape du chantier.']],
 note:['Length of the work area, public routes, gates, installation dates and any site restrictions.','La longueur de la zone, les passages publics, les portes, les dates de pose et les contraintes du site.']
},
{
 path:['board-up-cost','prix-du-placardage'],title:['Board-up cost','Prix du placardage'],subtitle:['How do you compare two quotes?','Comment comparer deux devis?'],
 kind:3,service:0,image:'estimate',sources:['claims'],related:[9,0],
 intro:['Board-up cost depends on the size and number of openings, the access available and the timing of the visit. You can request a quote without taking measurements near broken glass.','Le prix du placardage dépend de la taille et du nombre d’ouvertures, de leur accessibilité et de l’heure de la visite. Vous pouvez demander un devis sans vous approcher du verre brisé pour prendre des mesures.'],
 sections:[
 ['How many openings need a cover?','Combien d’ouvertures faut-il couvrir?',
 'Two broken panes in one window frame may fit behind a single cover. Two broken windows on opposite sides of a house mean separate covers and two places to work. If you have a photo from a safe spot, show the edge of each frame and the ground below it. A description is enough to start.',
 'Deux carreaux brisés dans un même cadre peuvent parfois être protégés par un seul panneau. Deux fenêtres sur des façades opposées exigent des protections distinctes et deux zones de travail. Si vous avez une photo prise en lieu sûr, montrez les bords du cadre et le sol en dessous. Une description suffit pour commencer.'],
 ['Compare the same visit','Comparer des visites équivalentes',
 'Picture a shop with a broken display and an entrance that must still open. One estimate covers the display only. A second allows for work around the door and a later visit to remove the panels. Ask each provider to list travel, labour, materials, any after-hours charge, removal and taxes. Mark each item as included, extra or unnecessary.',
 'Prenons une boutique dont la vitrine est brisée et dont la porte doit rester fonctionnelle. Un devis prévoit seulement la vitrine. Un autre inclut le travail autour de la porte et une visite pour retirer les panneaux. Vérifiez le déplacement, la main-d’œuvre, les matériaux, le supplément hors des heures normales, le retrait et les taxes. Notez ce qui est inclus, en supplément ou inutile.'],
 ['Check what happens afterwards','Prévoir la suite',
 'Ask whether a return visit is required before a glazier can take measurements. Keep the price of temporary protection separate from the cost of new glass or a replacement door. If you intend to make a claim, ask your insurer what records to keep before authorizing further repairs.',
 'Demandez si une autre visite est nécessaire pour que le vitrier puisse prendre les mesures. Distinguez le coût de la protection temporaire de celui du verre ou de la porte de remplacement. Si vous envisagez une réclamation, demandez à votre assureur quels documents conserver avant d’autoriser d’autres réparations.']],
 note:['Your city, number of separate openings, floor, access restrictions and how soon you need help.','Votre ville, le nombre d’ouvertures distinctes, l’étage, les contraintes d’accès et le délai souhaité.']
},
{
 path:['board-up-insurance-records','dossier-assurance-placardage'],title:['Board-up insurance records','Dossier d’assurance pour le placardage'],subtitle:['Which details should you keep?','Quels renseignements conserver?'],
 kind:3,service:0,image:'report',sources:['claims','police'],related:[8,1],
 intro:['Board-up insurance records help you explain which openings were damaged, what was done to secure them and what still needs repair. Ask your insurer which documents your policy requires.','Un dossier d’assurance pour le placardage permet de décrire les ouvertures endommagées, les protections posées et les réparations à prévoir. Demandez à votre assureur quels documents votre contrat exige.'],
 sections:[
 ['Before work begins','Avant les travaux',
 'Note when you first noticed the damage and how you identified each opening. Use simple labels like “front display, left of door”. If a break-in is suspected, stay out and wait for police clearance. Use photos you already have or ask the crew for pictures once access is safe. There is no need to approach a hazard to complete a checklist.',
 'Notez quand vous avez constaté les dommages. Donnez à chaque ouverture un nom facile à reconnaître, par exemple « vitrine à gauche de la porte ». Si vous soupçonnez une effraction, restez dehors et attendez le feu vert de la police. Utilisez les photos que vous avez déjà ou demandez à l’équipe d’en prendre lorsque les lieux seront sûrs. Ne vous exposez pas à un danger pour compléter le dossier.'],
 ['Match each photo to the work','Associer les photos aux travaux',
 'Request before-and-after photos and an itemized invoice. For a shop with two damaged panes, the record might read “left display covered, right display awaiting glass assessment”. Keep the original files, the work date and any receipt together. Put the permanent repair estimate in a separate section.',
 'Demandez des photos avant et après les travaux ainsi qu’une facture détaillée. Pour deux vitrines abîmées, la note pourrait indiquer « vitrine gauche placardée, vitrine droite à évaluer par le vitrier ». Conservez ensemble les fichiers originaux, la date et le reçu. Classez à part le devis des réparations permanentes.'],
 ['Keep claim details private','Protéger vos renseignements',
 'Contact your insurer promptly to check deadlines, coverage and how to send supporting documents. Share your policy and claim numbers directly with the insurer. Boarded.ca only needs the work details for a quote. A request for documentation does not open a claim or confirm reimbursement.',
 'Contactez rapidement votre assureur pour vérifier les délais, la couverture et le mode de transmission des pièces justificatives. Communiquez vos numéros de police et de réclamation directement à l’assureur. Pour le devis, Boarded.ca a seulement besoin des détails des travaux. Demander des documents ne déclenche aucune réclamation et ne garantit aucun remboursement.']],
 note:['Which openings need protection and whether you want photos, an itemized invoice or both. Leave policy documents out of the upload.','Les ouvertures à protéger et les documents souhaités, photos ou facture détaillée. Ne joignez pas votre contrat d’assurance.']
}
]

// New entries are appended to keep existing guide IDs and links stable.
guideSources.away=[['Insurance Bureau of Canada · Unoccupied dwellings in winter','https://www.ibc.ca/news-insights/in-focus/unoccupied-dwellings-in-winter'],['Bureau d’assurance du Canada · Immeubles inoccupés en hiver (en anglais)','https://www.ibc.ca/news-insights/in-focus/unoccupied-dwellings-in-winter']]
guideSources.rink=[['Boarded.ca · Rink planner','https://boarded.ca/backyard-hockey-rinks.html#planner'],['Boarded.ca · Planificateur de patinoire','https://boarded.ca/patinoires-de-cour.html#planner']]
guideSources.gift=[['Boarded.ca · Engraving preview','https://boarded.ca/custom-cutting-boards.html#planner'],['Boarded.ca · Aperçu de la gravure','https://boarded.ca/planches-a-decouper.html#planner']]
guides.push(
{
 path:['plywood-or-steel','contreplaque-ou-acier'],title:['Plywood or steel','Contreplaqué ou acier'],subtitle:['How long will you need panels?','Pour quelle durée?'],kind:2,service:1,image:'house',sources:['vacancy'],related:[3,12],
 intro:['Plywood or steel depends on how long the opening needs protection, how often you need access and what the frame can support. Ask for the full installed and removal cost of each option.','Contreplaqué ou acier, le choix dépend de la durée, des accès nécessaires et du support disponible. Comparez les prix de pose et de retrait pour chaque option.'],
 sections:[
 ['A short wait for glass','En attendant le verre','For a single window awaiting replacement, ask whether one fitted plywood cover can stay in place until the glazier arrives. Include a return visit if someone has to open up for measurements.','Pour une fenêtre en attente de remplacement, demandez si un panneau de contreplaqué peut rester en place jusqu’à l’arrivée du vitrier. Prévoyez une autre visite si la prise de mesures exige le retrait du panneau.'],
 ['A building between tenants','Entre deux locations','For a longer vacancy, ask whether steel panels are available, how they attach and which entry can be reopened for inspections. Include any hire charges and collection date.','Pour une vacance prolongée, vérifiez la disponibilité des panneaux d’acier, leur fixation et l’accès pour les visites. Demandez les frais de location éventuels et la date de récupération.'],
 ['Compare like for like','Comparer à portée égale','List each opening once. Compare fitting, access visits, replacement after damage and removal over the same number of weeks. Ask who will check the fastening points.','Dressez la liste des ouvertures. Comparez la pose, les visites, le remplacement en cas de dommage et le retrait pour une même période. Précisez qui vérifiera les fixations.']],
 note:['Vacancy period, number of openings, access dates and preferred panel type.','Durée de vacance, nombre d’ouvertures, dates d’accès et matériau souhaité.']
},{
 path:['board-up-or-glass-repair','placardage-ou-vitrage'],title:['Board-up or glass repair','Placardage ou vitrage'],subtitle:['What can be done today?','Que faire aujourd’hui?'],kind:0,service:0,image:'window',sources:['claims'],related:[0,8],
 intro:['Board-up or glass repair depends on whether a permanent replacement is ready and the frame can take it. Temporary panels cover the gap while you wait.','Placardage ou vitrage, le choix dépend de la disponibilité du verre et de l’état du cadre. Un panneau peut fermer l’ouverture en attendant.'],
 sections:[
 ['Ask about the frame','Vérifier le cadre','Tell the technician whether a door still closes, whether the glass is in the door or beside it and whether the frame has shifted. Describe what you can see from a safe position.','Dites au technicien si la porte ferme encore, si le verre est dans la porte ou à côté et si le cadre semble déplacé. Décrivez ce que vous voyez depuis un endroit sûr.'],
 ['When the glass is ready','Si le verre est disponible','If the correct unit and installer are available immediately, ask whether replacement can be completed in one visit. Confirm who handles the damaged material.','Si le bon vitrage et un installateur sont disponibles, demandez si une seule visite suffit. Vérifiez qui prendra en charge les débris.'],
 ['When the pane must be ordered','Si le verre est sur commande','Ask for separate prices for a temporary cover, the later repair and removal of the cover. Agree on who will let the glazier in.','Faites chiffrer séparément le panneau, la réparation et le démontage. Précisez qui ouvrira au vitrier.']],
 note:['Location, window or door, and whether a repair appointment is already set.','Lieu, fenêtre ou porte et rendez-vous de réparation déjà prévu.']
},{
 path:['vacant-home-inspections','visites-de-maison-vacante'],title:['Vacant home inspections','Visites de maison vacante'],subtitle:['How often should someone visit?','À quelle fréquence?'],kind:2,service:1,image:'report',sources:['away','vacancy'],related:[3,10],
 intro:['Vacant home inspections should follow your insurer’s written conditions and the needs of the property. Confirm how your insurer classifies the vacancy before selecting a schedule.','Les visites de maison vacante doivent tenir compte des conditions écrites de votre assureur et des besoins du bâtiment. Vérifiez comment l’assureur définit votre situation avant de fixer les dates.'],
 sections:[
 ['Choose an interval','Choisir un intervalle','One visit every four weeks, every other week and weekly mean one, two and four visits respectively per property in a four-week period. Ask for a different interval if your instructions require it.','En quatre semaines, une visite toutes les quatre semaines, toutes les deux semaines ou chaque semaine donne une, deux ou quatre visites par immeuble. Demandez un autre intervalle au besoin.'],
 ['Define each inspection','Définir la visite','List which doors, covers and exterior areas to check. If interior access is needed, agree on the keyholder and what should be recorded inside.','Énumérez les portes, les panneaux et les zones extérieures à vérifier. Pour une visite intérieure, désignez la personne qui détient les clés et précisez les observations à consigner.'],
 ['Set an escalation plan','Prévoir les anomalies','Ask for a dated photo log. Give a primary and backup contact and decide who can approve additional work if a panel has moved.','Demandez un rapport photo daté. Désignez deux contacts et précisez qui peut autoriser des travaux si un panneau a bougé.']],
 note:['Number of addresses, required interval, access authority and reporting needs.','Nombre d’adresses, fréquence requise, autorisations et rapports souhaités.']
},{
 path:['storefront-reopening','reouverture-du-commerce'],title:['Storefront reopening','Réouverture du commerce'],subtitle:['What follows a break-in?','Que prévoir après une effraction?'],kind:1,service:0,image:'shop',sources:['claims'],related:[1,9],
 intro:['Storefront reopening after a break-in starts with a plan for the damaged opening, the entrances people need and the handoff to the repair team. A temporary panel alone cannot confirm that a shop can reopen.','La réouverture du commerce après une effraction exige un plan pour la vitrine, les accès nécessaires et la réparation. La pose d’un panneau ne suffit pas à confirmer la réouverture.'],
 sections:[
 ['Coordinate access','Coordonner les accès','Once the scene is released, name the person who can meet the crew. Distinguish the shop entrance from any separate residential doorway or loading area.','Une fois les lieux libérés, désignez la personne qui accueillera l’équipe. Distinguez l’entrée du commerce, celle des logements et le quai de livraison.'],
 ['Record the handoff','Documenter les travaux','Request photos of each affected opening and ask which doors remain usable. Share those details with the property manager before setting a reopening time.','Demandez des photos de chaque ouverture et vérifiez quelles portes restent utilisables. Informez le gestionnaire avant de fixer une heure de réouverture.'],
 ['Arrange the return','Organiser le retour','Book the glass measurement, identify who removes the cover and tell staff whom to call if its condition changes. Keep temporary and permanent invoices separate.','Fixez la prise de mesures, précisez qui retirera le panneau et donnez au personnel un contact en cas de changement. Séparez les factures des travaux temporaires et définitifs.']],
 note:['Store unit, damaged sections, separate entrances and site contact.','Numéro du local, sections endommagées, entrées distinctes et contact sur place.']
},{
 path:['construction-hoarding-cost','prix-des-palissades'],title:['Construction hoarding cost','Prix des palissades'],subtitle:['Linear feet or square feet?','Pieds linéaires ou pieds carrés?'],kind:3,service:2,image:'fence',sources:['street'],related:[7,13],
 intro:['Construction hoarding cost per linear foot is useful only when the height, finish and work included are the same. Compare wall area separately when heights change.','Le prix des palissades au pied linéaire se compare à hauteur, finition et travaux équivalents. Si les hauteurs varient, comparez aussi la surface.'],
 sections:[
 ['Measure each run','Mesurer chaque section','A front wall 40 ft long and 8 ft high covers 320 sq ft on one side. A 12 ft return at 6 ft adds 72 sq ft. That makes 52 linear ft and 392 sq ft of gross area.','Une façade de 40 pi sur 8 pi représente 320 pi² sur une face. Un retour de 12 pi sur 6 pi ajoute 72 pi². Le total atteint 52 pieds linéaires et 392 pi² bruts.'],
 ['Check the unit price','Vérifier le tarif','Divide the wall-only subtotal by 52 to compare linear rates for this exact layout. Divide by 392 to compare single-face area rates. Check whether gates and graphics are separate.','Divisez le sous-total des murs par 52 pour comparer les tarifs linéaires de ce tracé ou par 392 pour comparer les tarifs au pied carré sur une face. Vérifiez les frais des accès et des visuels.'],
 ['Plan the last day','Planifier le dernier jour','Confirm the removal date, access window and disposal charge. Ask the municipality about public space use before committing to the proposed layout.','Confirmez la date de démontage, les heures d’accès et les frais d’évacuation. Renseignez-vous auprès de la municipalité sur l’occupation du domaine public avant de retenir le tracé.']],
 note:['Wall runs and heights, access points, printing and removal dates.','Longueurs et hauteurs, accès, impression et dates de démontage.']
},{
 path:['rink-liner-size','dimensions-de-toile'],title:['Rink liner size','Dimensions de toile'],subtitle:['How much extra material?','Quelle marge prévoir?'],kind:4,service:3,image:'rink',sources:['rink'],related:[16,8],
 intro:['Rink liner size depends on the inside length and width, the height needed along each side and the fastening allowance. The ice footprint alone is too small for an order.','Les dimensions de toile dépendent de la surface intérieure, de la hauteur à couvrir de chaque côté et de la marge de fixation. La surface glacée seule ne suffit pas pour commander.'],
 sections:[
 ['Start inside the boards','Mesurer entre les bandes','Measure the longest inside length and width. For a rectangle 40 ft by 20 ft, the distance around the boards is 120 ft. That number helps plan boards, not liner area.','Mesurez la longueur et la largeur intérieures maximales. Un rectangle de 40 pi sur 20 pi a un périmètre de 120 pi. Cette mesure sert à prévoir les bandes.'],
 ['Allow for each edge','Prévoir chaque bord','If the agreed allowance were 2 ft on each edge, the example would need 44 ft by 24 ft before rounding to an available size. That allowance is an example. Verify it for your own boards and slope.','Avec une marge convenue de 2 pi sur chaque bord, il faudrait 44 pi sur 24 pi avant de choisir un format disponible. Cette marge sert d’exemple. Faites-la vérifier selon les bandes et la pente.'],
 ['Confirm compatibility','Confirmer la compatibilité','Send board height, corner type and the difference in ground level across the yard. Ask which clips and delivery charges are included.','Indiquez la hauteur des bandes, le type de coins et le dénivelé. Demandez quelles attaches et quels frais de transport sont inclus.']],
 note:['Inside dimensions, board height, grade change and delivery postal code.','Dimensions intérieures, hauteur des bandes, dénivelé et code postal de livraison.']
},{
 path:['corporate-cutting-boards','planches-cadeaux'],title:['Corporate cutting boards','Planches cadeaux'],subtitle:['How to plan a group order','Préparer une commande de groupe'],kind:4,service:4,image:'wood',sources:['gift'],related:[15,9],
 intro:['Corporate cutting boards are easiest to order when you decide the quantity, engraving and delivery date before approving the artwork. Start with one proof for the whole batch.','Les planches cadeaux se commandent plus facilement une fois la quantité, la gravure et la livraison définies. Commencez par une épreuve pour la série.'],
 sections:[
 ['Choose a common design','Choisir un motif commun','For 24 gifts, compare one shared logo with a logo and an individual name on each board. Specify maple or walnut and ask for the finished dimensions.','Pour 24 cadeaux, comparez un logo commun avec une version qui ajoute un nom sur chaque planche. Précisez le bois, érable ou noyer, et demandez les dimensions finales.'],
 ['Check the proof','Vérifier l’épreuve','Confirm the orientation of the handle, logo size, accents and line breaks. Use artwork you have permission to reproduce. A reference photo is enough to start a request.','Vérifiez le sens de la poignée, les dimensions du logo, les accents et les retours à la ligne. Utilisez un motif autorisé. Une photo suffit pour commencer la demande.'],
 ['Work back from delivery','Partir de la date de livraison','Ask for the proof deadline, engraving time and shipping window. Compare packaging and delivery separately, especially if gifts go to several offices.','Demandez la date limite d’approbation, le délai de gravure et le calendrier d’expédition. Comparez séparément l’emballage et le transport, surtout pour plusieurs bureaux.']],
 note:['Quantity, design variations, preferred wood, destination and event date.','Quantité, variantes, essence de bois, destination et date de l’événement.']
})


const guidePath=(slug,l)=>guides.find(g=>g.path[0]===slug).path[l]+'.html'
const guideAt=i=>i===-3?guideIndex:guides[-i-4]
const guideQuestions=[
 ['What can a board actually prevent?','À quoi sert un panneau?',
 'A fitted cover makes an open window or doorway harder to enter and can reduce the rain, snow and debris that get inside. Think of a shop with a missing pane on a Friday evening. The board protects the opening over the weekend while the glazier orders the right glass. It cannot guarantee security or seal out every leak.',
 'Un panneau ajusté rend l’accès plus difficile et peut limiter les infiltrations de pluie, de neige et de débris. Prenons un commerce dont la vitrine se brise un vendredi soir. Le panneau protège l’ouverture pendant la fin de semaine, le temps que le vitrier commande le verre. Il ne garantit ni la sécurité ni l’étanchéité.'],
 ['What else is worth checking?','Quoi vérifier en plus des fenêtres?',
 'Consider basement openings, patio doors, loading bays, service counters and the side doors of sheds or garages. Ask what a person could reach through the gap, what the weather could damage and how soon a permanent repair is possible. An intact opening that still locks may need only a routine check.',
 'Pensez aux ouvertures du sous-sol, aux portes-fenêtres, aux quais de chargement, aux comptoirs de service et aux portes latérales des remises ou des garages. Que peut-on atteindre par l’ouverture? Que risque la pluie d’abîmer? Quand la réparation aura-t-elle lieu? Une simple vérification peut suffire si tout est intact et se verrouille.'],
 ['When should the boards come off?','Quand retirer les panneaux?',
 'Agree on the next inspection and removal date before the crew leaves. If a repair is delayed, confirm who will check the cover, how authorized people will enter and which exits must stay clear. For an extended vacancy, ask your municipality about local requirements and your insurer about the terms of your policy.',
 'Avant le départ de l’équipe, convenez des dates de la prochaine visite et du retrait des panneaux. Si les réparations tardent, précisez qui vérifiera la protection, comment les personnes autorisées entreront et quelles issues resteront libres. En cas de vacance prolongée, renseignez-vous auprès de votre municipalité et de votre assureur.']
]
const guideCategories=[['All guides','Tous les guides'],['Damage & repairs','Bris et réparations'],['Shops & worksites','Commerces et chantiers'],['Vacant homes & garages','Maisons et garages'],['Costs & records','Prix et documents'],['Rinks & gifts','Patinoires et cadeaux']]
let guideFilter=0
// Keep a static image if scripts are unavailable. The shared motion bundle
// supplies each animated drawing once, including on pages with related guides.
function guideImage(name,thumb=false){
 if(name==='window'&&!thumb)return motionArt.window
 const scene=motionArt[name]?` data-scene="${name}"`:''
 return `<img width="330" height="220" src="assets/guides/${name}.svg"${scene}${thumb?' loading="lazy"':''} alt="">`
}
function guideLinks(ids,l,level=3){
 return ids.map(id=>{
  const g=guides[id]
  return `<a class="readGuide" href="${pathFor(-4-id,l)}" data-topic="${g.kind+1}">
   ${guideImage(g.image,true)}
   <div><h${level}>${g.title[l]}</h${level}><span>${g.subtitle[l]}</span></div>${icon('ArrowUpRight',23)}</a>`
 }).join('')
}
function relatedGuides(i,l){
 const ids=i===-1?[0,3,8]:i===0?[8,11,13]:i===1?[3,10,12]:i===2?[7,14,13]:i===3?[15]:[16]
 return `<section class="wrap guideStrip"><div class="sectionhead"><h2>${i>=3?(l?'Guide d’achat':'Buying guide'):guideIndex.title[l]}</h2><a class="textlink" href="${pathFor(-3,l)}">${l?'Tous les guides':'All guides'} ${icon('ArrowRight',18)}</a></div><div class="guidePicks">${guideLinks(ids,l)}</div></section>`
}
const guideDates=i=>-i-4<10
 ? {datePublished:'2026-12-27',dateModified:'2026-12-28'}
 : {datePublished:'2026-12-29',dateModified:'2026-12-29'}
function guidePage(i,l){
 const t=(en,fr)=>l?fr:en,g=guideAt(i)
 if(i===-3)return `<section class="libraryHero"><div class="wrap">
 <div class="libraryIntro"><div class="eyebrow">${leaf} ${t('Property protection','Protection des bâtiments')}</div>
 <h1>${t('Board-up <em>guides</em>','Guides de <em>placardage</em>')}</h1>
 <p>${g.intro[l]}</p>
 <a class="btn orange" href="#articles">${t('Explore the guides','Explorer les guides')} ${icon('ArrowDown',19)}</a></div>
 <div class="guideStreet">${motionArt.street}
 ${[[1,'Storefront','Vitrine'],[3,'Vacant house','Maison vacante'],[7,'Job site','Chantier']].map(([id,en,fr])=>`<a class="spot" href="${pathFor(-4-id,l)}">${t(en,fr)} ${icon('ArrowUpRight',15)}</a>`).join('')}</div></div></section>
 <section class="wrap guideShelf" id="articles">
 <h2>${t('What do you need help with?','Que cherchez-vous?')}</h2>
 <div class="guideTabs" role="group" aria-label="${t('Filter by situation','Filtrer par situation')}">${guideCategories.map((c,k)=>`<button data-filter-guide="${k}" aria-pressed="${k===0}">${c[l]}</button>`).join('')}<span role="status"></span></div>
 <div class="guideList">${guideLinks(guides.map((_,k)=>k),l)}</div>
 </section>
 <section class="wrap faq" id="basics"><h2>${t('Why board up?','Pourquoi placarder?')}</h2>
 <div>${guideQuestions.map(([en,fr,p,q],k)=>`<details id="basics-${k}"${k===0?' open':''}><summary>${t(en,fr)}${icon('Plus')}</summary><p>${t(p,q)}</p></details>`).join('')}</div></section>
 <section class="guideHelp"><div class="wrap"><div><h2>${t('An opening to secure?','Une ouverture à protéger?')}</h2><p>${t('Tell us what happened and which city you’re in.','Indiquez ce qui s’est passé et dans quelle ville.')}</p></div><button class="btn orange" data-quote>${t('Get a quote','Obtenir un devis')} ${icon('ArrowUpRight')}</button></div></section>`
 const back=pathFor(-3,l)
 const {datePublished,dateModified}=guideDates(i)
 const dateLabel=new Intl.DateTimeFormat(l?'fr-CA':'en-CA',{dateStyle:'long',timeZone:'UTC'}).format(new Date(dateModified))
 return `<article class="guideArticle">
 <div class="guideMast"><div class="wrap">
 <div><a class="textlink" href="${back}">${icon('ArrowRight',19)} ${guideIndex.title[l]}</a>
 <h1>${g.title[l]}</h1><p>${g.intro[l]}</p>
 <div class="byline">Boarded.ca · ${datePublished===dateModified?t('Published','Publication'):t('Updated','Mise à jour')} <time datetime="${dateModified}">${dateLabel}</time></div></div>
 ${guideImage(g.image)}</div></div>
 <div class="wrap guideBody">
 <div>${g.sections.map(([en,fr,p,q])=>`<section><h2>${t(en,fr)}</h2><p>${t(p,q)}</p></section>`).join('')}
 ${[8,12,14,15,16].includes(-i-4)?`<a class="btn orange guideCalc" href="${pathFor(g.service,l)}#planner">${t('Open the planner','Ouvrir le planificateur')} ${icon('ArrowRight')}</a>`:''}
 ${i===-12?`<div class="workedCost"><h3>${t('How to compare a two-opening quote','Comparer un devis pour deux ouvertures')}</h3><p>${t('If two identical openings are billed at the same rate, double that rate and add the callout once. Ask whether labour, materials, travel and after-hours work are already included. Add removal only if it is quoted separately. Compare both subtotals before tax.','Pour deux ouvertures identiques au même tarif, doublez le tarif et ajoutez les frais de déplacement une seule fois. Vérifiez si la main-d’œuvre, les matériaux et le travail hors des heures normales sont compris. Ajoutez le retrait seulement s’il est facturé à part. Comparez les deux sous-totaux avant taxes.')}</p></div>`:''}
 <div class="guideSources"><strong>${t('Further reading','Pour en savoir plus')}</strong>${g.sources.map(key=>{const [label,url]=guideSources[key][l];if(key==='rink'||key==='gift')return `<a href="${pathFor(g.service,l)}#planner">${label} ${icon('ArrowRight',17)}</a>`;return `<a href="${url}" rel="noopener noreferrer" target="_blank">${label} ${icon('ArrowUpRight',17)}</a>`}).join('')}</div></div>
 <aside class="guideAside"><div class="guideNote"><strong>${t('What to tell us','Détails à nous transmettre')}</strong>
 <p>${g.note[l]}</p><a class="textlink" data-item="${g.service}" href="${pathFor(g.service,l)}">${catalog[g.service].name[l]} ${icon('ArrowRight',18)}</a>
 <button class="btn orange" data-quote>${t('Get a quote','Obtenir un devis')} ${icon('ArrowUpRight')}</button></div>
 <button class="printGuide" data-print>${t('Print or save as PDF','Imprimer ou enregistrer en PDF')}</button></aside>
 </div></article>
 <section class="wrap guideShelf guideMore"><div class="sectionhead"><h2>${t('Related guides','Sur le même sujet')}</h2><a class="textlink" href="${back}">${t('All guides','Tous les guides')} ${icon('ArrowRight',18)}</a></div><div class="guideList">${guideLinks(g.related,l)}</div></section>`
}

function schemaFor(i,l,{title,description},url,root,city=null){
 const isPartOf={'@type':'WebSite',name:'Boarded.ca',url:root,publisher:{'@type':'Organization',name:'Boarded.ca',url:root,telephone:businessPhone.number}}
 const schema={'@context':'https://schema.org','@type':i<-3?'Article':i<=-2?'CollectionPage':'WebPage',name:title,description,inLanguage:l?'fr-CA':'en-CA',url,isPartOf}
 const provider=isPartOf.publisher
 provider['@id']=root+'#organization'
 provider.logo=root+'assets/shield.svg'
 if(i>=0){
  const name=catalog[i].name[l]
  schema.mainEntity=i<3?{'@type':'Service',name,serviceType:name,provider:{'@id':provider['@id']},areaServed:city?{'@type':'Place',name:locationLabel(city,l)}:{'@type':'Country',name:'Canada'},url,description}:
   {'@type':'Product',name,description,url,image:root+'assets/'+catalog[i].image+'.webp',brand:{'@type':'Brand',name:'Boarded.ca'}}
 }
 if(i<-3)Object.assign(schema,{...guideDates(i),publisher:{'@id':provider['@id']},headline:guideAt(i).title[l],image:root+'assets/guides/'+guideAt(i).image+'.svg',author:{'@type':'Organization',name:'Boarded.ca',url:root},citation:guideAt(i).sources.map(k=>guideSources[k][l][1])})
 if(i===-3)schema.hasPart=guides.map(g=>({'@type':'Article',headline:g.title[l],url:root+g.path[l]+'.html'}))
 if(i!==-1){
  const trail=[[l?'Accueil':'Home',root+pathFor(-1,l).replace('index.html','')]]
  if(city)trail.push([catalog[i].name[l],root+pathFor(i,l)])
  else if(i>=0)trail.push([i<3?'Services':l?'Produits':'Products',trail[0][1]+(i<3?'#services':'#products')])
  else if(i<-3)trail.push([guideIndex.title[l],root+pathFor(-3,l)])
  trail.push([title.split(' | ')[0],url])
  schema.breadcrumb={'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],k)=>({'@type':'ListItem',position:k+1,name,item}))}
 }
 return schema
}
