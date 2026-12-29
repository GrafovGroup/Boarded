const businessPhone={number:'+18336969996',display:'(833) 696-9996'}
const catalog = [
{
 image:'store', icon:'Siren',
 name:['Emergency board-up','Placardage d’urgence'],
 alt:['A shop window covered with a fitted plywood panel','Vitrine de commerce protégée par un panneau de contreplaqué'],
 description:['We board up windows, doors and storefronts after break-ins, vandalism, fires and storms.','Nous placardons les fenêtres, portes et vitrines après une effraction, un acte de vandalisme, un incendie ou une tempête.'],
 info:['Tell us which openings are exposed. We’ll check local availability and confirm a price and arrival time before dispatch. Permanent repairs are quoted separately.','Indiquez les ouvertures à protéger. Nous confirmerons la disponibilité, le prix et l’heure d’arrivée avant d’envoyer une équipe. Les réparations permanentes font l’objet d’un devis distinct.'],
 prompt:['What needs securing?','Que faut-il protéger?'],
 choices:[['Window','Door','Storefront','Other opening'],['Fenêtre','Porte','Vitrine','Autre ouverture']],
 count:['Openings','Ouvertures']
},
{
 image:'home', icon:'House',
 name:['Vacant property protection','Protection de bâtiments vacants'],
 alt:['Vacant brick house with boarded doors and windows','Maison de briques vacante aux portes et fenêtres placardées'],
 description:['We secure vacant homes and commercial buildings with boarding, security panels and regular inspections.','Nous protégeons les bâtiments vacants par le placardage, la pose de panneaux de sécurité et des inspections régulières.'],
 info:['Choose temporary coverage, ongoing checks or both. Let us know how long the building will be vacant and who needs access. Ask for a dated photo report after each check.','Demandez une protection temporaire, un suivi ou les deux. Précisez la durée d’inoccupation et les besoins d’accès. Vous pouvez demander un rapport photo daté après chaque visite.'],
 prompt:['What do you need?','De quoi avez-vous besoin?'],
 choices:[['Board-up','Security panels','Recurring inspections'],['Placardage','Panneaux de sécurité','Inspections régulières']],
 count:['Properties','Immeubles']
},
{
 image:'site', icon:'Fence',
 name:['Construction hoarding','Palissades de chantier'],
 alt:['Long plywood construction barrier beside a downtown sidewalk','Palissade en contreplaqué longeant un trottoir au centre-ville'],
 description:['We install temporary walls and storefront enclosures with your choice of plain panels or printed graphics.','Nous installons des cloisons temporaires et des palissades de vitrine avec ou sans visuels imprimés.'],
 info:['Share the approximate length of the boundary and any access points. Include your preferred height, site dates and artwork requirements in the notes.','Précisez la longueur approximative et les points d’accès. Indiquez la hauteur, les dates et les besoins d’impression dans les notes.'],
 prompt:['What should the quote include?','Que doit comprendre le devis?'],
 choices:[['Temporary walls','Storefront enclosure','Printed graphics'],['Cloisons temporaires','Palissade de vitrine','Visuels imprimés']],
 count:['Length (ft)','Longueur (pi)']
},
{
 image:'rink', icon:'Snowflake',
 name:['Backyard hockey rinks','Patinoires de cour'],
 alt:['Outdoor backyard hockey rink with modular boards and a red goal','Patinoire extérieure dans une cour avec bandes et filet rouge'],
 description:['We supply modular rink boards, liners and complete kits sized for your backyard.','Nous fournissons des bandes modulaires, des toiles et des ensembles complets adaptés à votre cour.'],
 info:['Enter the playing surface you have in mind to estimate the perimeter. We’ll use those dimensions to quote the components and confirm liner sizing separately.','Entrez les dimensions de la surface de jeu pour estimer le périmètre. Nous préparerons un devis pour les composantes et confirmerons les dimensions de la toile séparément.'],
 prompt:['Which components?','Quelles composantes?'],
 choices:[['Complete kit','Modular boards','Liner'],['Ensemble complet','Bandes modulaires','Toile']],
 count:['Length (ft)','Longueur (pi)']
},
{
 image:'wood', icon:'Package',
 name:['Custom cutting boards','Planches à découper'],
 alt:['Maple and walnut cutting boards with rounded edges','Planches à découper en érable et en noyer aux coins arrondis'],
 description:['We personalize hardwood cutting boards with names or logos for gifts, events and wholesale orders.','Nous personnalisons des planches en bois franc avec un nom ou un logo pour des cadeaux, des événements et des commandes en gros.'],
 info:['Tell us the quantity and preferred dimensions. Add engraving text or attach a logo for a personalized quote. We’ll confirm the design with you before production.','Précisez la quantité et les dimensions souhaitées. Ajoutez un texte à graver ou un logo. Nous confirmerons le motif avec vous avant la production.'],
 prompt:['What are you planning?','Quel est votre projet?'],
 choices:[['Personal engraving','Corporate gifts','Wholesale order'],['Gravure personnalisée','Cadeaux d’entreprise','Commande en gros']],
 count:['Quantity','Quantité']
}]
const steps=[
 ['MapPin',['Describe the damage','Décrivez les dommages'],['Share your location, the openings to cover and any photos you already have.','Indiquez votre emplacement et les ouvertures à couvrir. Ajoutez des photos si vous en avez.']],
 ['ClipboardCheck',['Confirm the work','Confirmez les travaux'],['We check coverage and confirm the scope, cost and timing with you before sending a crew.','Nous vérifions la disponibilité et confirmons avec vous les travaux, le prix et l’horaire avant le déplacement.']],
 ['Camera',['Keep a record','Conservez un dossier'],['Request before-and-after photos and an itemized invoice for your property or insurance file.','Demandez des photos avant et après les travaux et une facture détaillée pour votre dossier ou votre assureur.']]
]
const faq=[
 [['How soon can a crew arrive?','Quand une équipe peut-elle arriver?'],['Timing depends on your location, access and crew availability. Choose emergency help for an exposed property. A request alone does not confirm dispatch.','Le délai dépend de votre emplacement, de l’accès et des disponibilités. Choisissez l’aide urgente pour un bâtiment exposé. Une demande seule ne confirme pas l’envoi d’une équipe.']],
 [['What does a board-up cost?','Combien coûte le placardage?'],['The number and size of openings, material, access and time of day affect the price. Measurements are helpful if you have them, but you can request a quote without them.','Le prix dépend du nombre et de la taille des ouvertures, des matériaux, de l’accès et de l’heure. Vous pouvez demander un devis sans connaître les dimensions.']],
 [['Can I arrange inspections for several properties?','Puis-je demander des inspections pour plusieurs immeubles?'],['Yes. Select vacant property protection and recurring inspections. Include the number of properties, their cities and how often you need visits.','Oui. Choisissez la protection de bâtiments vacants et les inspections régulières. Précisez le nombre d’immeubles, les villes et la fréquence des visites.']],
 [['Do you replace the broken glass too?','Remplacez-vous aussi les vitres brisées?'],['Board-up is temporary. Select the separate repair quote option for glass or doors. We’ll check availability for your address.','Le placardage est temporaire. Choisissez un devis de réparation distinct pour la vitre ou la porte. Nous vérifierons la disponibilité à votre adresse.']],
 [['How do I order a rink or cutting boards?','Comment commander une patinoire ou des planches?'],['Pick a product and enter the dimensions or quantity in the quote form. Product pricing, shipping and delivery dates are confirmed before you order.','Choisissez un produit et indiquez les dimensions ou la quantité dans la demande de devis. Le prix, les frais de livraison et les dates sont confirmés avant la commande.']]
]

// A request can include preferences, never a promised price, service or arrival.
const requestOptions=[
 [['Before-and-after photos','Photos avant et après les travaux'],['Itemized invoice','Facture détaillée'],['Separate repair quote, if available','Devis de réparation distinct, si possible']],
 [['Dated photo report','Rapport photo daté'],['Separate pricing for repeat visits','Prix distinct pour les visites régulières']],
 [['Price for printed graphics','Prix des visuels imprimés'],['Removal as a separate item','Démontage chiffré séparément']],
 [['Itemized kit contents','Détail des pièces de l’ensemble'],['Delivery cost shown separately','Frais de livraison détaillés']],
 [['Engraving layout for review','Aperçu de la gravure à approuver'],['Pricing for larger quantities','Tarifs pour de plus grandes quantités']]
]
requestOptions[1].push(['Steel panel availability','Disponibilité des panneaux en acier'],['Multi-site reporting','Rapports pour plusieurs sites'])
requestOptions[2].push(['Pricing by installation phase','Prix par étape de pose'],['Gates and openings','Accès et ouvertures'])
requestOptions[3].push(['Seasonal installation and removal, if available','Pose et démontage saisonniers, si disponibles'])
requestOptions[4].push(['Individual packaging','Emballage individuel'])
const priceNotes=[
 ['Two windows in separate frames may need two covers. The size of each opening, height above ground, access and time of day all affect the price.','Deux fenêtres dans des cadres distincts peuvent exiger deux panneaux. Le prix dépend des dimensions, de la hauteur, de l’accès et de l’heure de la visite.',
 'We confirm price and timing before dispatch. Ask whether removal is included. Permanent glass or door repairs need a separate quote.','Nous confirmons le prix et le délai avant le déplacement. Demandez si le retrait est inclus. La réparation du verre ou de la porte exige un devis distinct.'],
 ['The number of openings and the choice of plywood or security panels affect the initial work. Each additional address and inspection adds a visit to plan.','Le nombre d’ouvertures et le choix entre contreplaqué et panneaux de sécurité déterminent les travaux initiaux. Chaque adresse et chaque inspection ajoutent une visite à prévoir.',
 'Compare the initial installation with the cost of follow-up visits. Tell us which entrances must stay usable and what you need documented.','Comparez le prix de la pose initiale et celui des visites de suivi. Précisez les entrées à garder accessibles et les éléments à documenter.'],
 ['Two walls of the same length can cost different amounts. Height, corners, access gates, printing and limits on work hours can change the installation.','Deux palissades de même longueur peuvent coûter des montants différents. La hauteur, les angles, les accès, l’impression et les heures de travail permises influencent la pose.',
 'Tell us which faces need graphics. Check whether the quote covers delivery, installation, moves during construction and final removal.','Indiquez les faces à imprimer. Vérifiez si le devis comprend la livraison, la pose, les déplacements pendant le chantier et le démontage.'],
 ['A longer perimeter needs more boards. The ice surface, yard slope and equipment you already own help determine the liner and kit contents.','Un périmètre plus long exige plus de bandes. La superficie de glace, la pente et les pièces que vous avez déjà influencent le choix de la toile et de l’ensemble.',
 'Compare the parts list with what you own. We confirm the liner size, number of boards and shipping to your postal code before you order.','Comparez la liste des pièces avec votre équipement. Nous confirmons les dimensions de la toile, le nombre de bandes et les frais de livraison avant la commande.'],
 ['Wood, dimensions, engraving and order size affect the unit price. A single logo repeated on every board is a different job from a list of individual names.','Le bois, les dimensions, la gravure et la quantité influencent le prix unitaire. Répéter un logo sur toutes les planches demande un travail différent de celui de graver un nom par planche.',
 'Tell us how many different designs you need and when the order must arrive. We confirm the layout and delivery costs before production.','Indiquez le nombre de motifs différents et la date de réception souhaitée. Nous confirmons la mise en page et les frais de livraison avant la production.']
]
// Each scenario links to one of the existing guides and only preselects facts the visitor chose.
const situations=[
 {guide:0,opening:0,label:['Broken window','Fenêtre cassée'],advice:['Keep clear of loose glass. Tell us the floor and whether a pane is missing. A photo from a safe spot showing the whole frame helps.','Éloignez-vous du verre brisé. Précisez l’étage et indiquez s’il manque une vitre. Une photo du cadre entier prise en lieu sûr peut aider.']},
 {guide:2,opening:1,label:['Forced door','Porte forcée'],advice:['If you suspect a break-in, stay outside and wait for police clearance. Tell us if this door is the only way out.','En cas d’effraction présumée, restez dehors et attendez le feu vert de la police. Dites-nous si cette porte est la seule issue.']},
 {guide:1,opening:2,label:['Storefront','Vitrine'],advice:['Keep people away from damaged glass. Tell us how many display sections are exposed and which entrances must stay open.','Tenez les passants à l’écart du verre endommagé. Indiquez le nombre de sections exposées et les entrées à garder libres.']},
 {guide:4,cause:2,label:['Storm damage','Tempête'],advice:['Stay sheltered during the storm and clear of fallen wires. Once safe, describe each opening and any obstacles to reaching it.','Restez à l’abri pendant l’orage et loin des fils tombés. Une fois en sécurité, décrivez les ouvertures et les obstacles à l’accès.']},
 {guide:5,cause:3,label:['After a fire','Après un incendie'],advice:['Stay outside the safety perimeter. Before any work starts, tell us which areas the fire service has cleared for access.','Respectez le périmètre de sécurité. Avant les travaux, précisez les endroits où le service incendie a autorisé l’accès.']},
 {guide:3,service:1,kind:0,label:['Vacant house','Maison vacante'],advice:['Tell us when the house will be empty and who needs access. We can quote one-time protection or recurring inspections.','Précisez la période d’inoccupation et les accès à maintenir. Demandez un devis pour une protection ponctuelle ou des inspections régulières.']}
]
