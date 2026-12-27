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
 [['Do you replace the broken glass too?','Remplacez-vous aussi les vitres brisées?'],['Board-up is temporary. Mention any glass or door repairs in the notes so we can check availability for a separate repair quote.','Le placardage est temporaire. Décrivez les réparations souhaitées dans les notes pour que nous puissions vérifier la disponibilité et préparer un devis distinct.']],
 [['How do I order a rink or cutting boards?','Comment commander une patinoire ou des planches?'],['Pick a product and enter the dimensions or quantity in the quote form. Product pricing, shipping and delivery dates are confirmed before you order.','Choisissez un produit et indiquez les dimensions ou la quantité dans la demande de devis. Le prix, les frais de livraison et les dates sont confirmés avant la commande.']]
]
