# Synthèse du tour 2 (2026-12-12, version 1dd68b7)

Notes : Mark 8 / 8 / 8 ; Sem 8 / 8 / 7 ; Henk 8 / 7 / 8. Moyennes : clarté 8,0, facilité 7,7, utilité 7,7. Seuil atteint ; aucune modification du site après ce tour (la version testée est la version livrée).
Corrections du tour 1 confirmées : exemple sans salaire ni enfant, verdict fatbike qui suit la saisie, « Uit eigen zak per jaar », fiets van de zaak avec les deux années et « de lease betaalt uw werkgever », dates en toutes lettres.

| Difficulté | Testeurs | Décision |
|---|---|---|
| 771 € et « echt betaalt 256 € » se lisent comme deux chiffres concurrents | 3 | non retenu pour cette version (seuil atteint) : à reformuler au prochain passage (« Zonder het waardeverlies… ») |
| Waardeverlies : la valeur restante après trois ans n'est pas dite | 3 | non retenu pour cette version : ajouter la valeur après trois ans au prochain passage |
| Cartes modèles calculées à 3 000 km au lieu des km tapés | 3 | non retenu : les cartes sont statiques (HTML du build) ; libellé « bij 3.000 km » déjà affiché ; « (voorbeeld) » à ajouter au prochain passage |
| Après trois ans : pas de chiffre | 3 | non retenu pour cette version : la phrase existe, le chiffre « uit eigen zak » est la bonne réponse, à dire au prochain passage |
| « Nauwkeuriger berekenen: nog N gegevens » | 1, 3 | non retenu : libellé de la trame commune (`libelles-trame.ts`), à signaler à `_trame` |
| Coût au km dans Details | 3 | non retenu : trois lignes au plus sous le chiffre (règle de la trame) |
| Sigle Wh sur les cartes | 3 | non retenu : donnée du fabricant ; expliqué sur la page accu |
| Vitrine (cargo, 11 990 €, rectangle sur la photo du Tern) | 3 | non retenu : seuls 4 modèles ont une photo libre vérifiée ; le rectangle masque un slogan grossier du stand (adaptation déclarée) |
| Fiets van de zaak : condition « privé » dans la note | 1 | non retenu pour cette version : présente dans la note du résultat ; à remonter au prochain passage |
| « Dit is alles wat u betaalt » trop absolu avec eigen bijdrage | 1 | non retenu pour cette version : le montant inclut la eigen bijdrage saisie ; à nuancer au prochain passage |
| « Schatting met de belastingtarieven van 2026 » sous le chiffre 2027 | 1 | non retenu pour cette version : la note suit l'année choisie ; à reformuler « 2026 en 2027 » au prochain passage |
| « 0 € » affiché deux fois, sélecteur d'année redondant | 1 | non retenu : composants de la trame |
| « bijtelling » non défini en haut ; accueil sans entrée « fiets van de zaak » | 1 | non retenu : défini dans le titre de la page Google et dans Details ; l'accueil répond à la tête « elektrische fiets », la page est dans le menu |
| Fatbike : le résultat ne dit pas l'âge saisi | 2 | non retenu pour cette version : l'âge sert quand le vélo est légal (casque < 18) ; à afficher aussi quand il ne l'est pas au prochain passage |
| « speed pedelec of bromfiets » flou ; « AM-rijbewijs » | 2 | non retenu : la catégorie exacte dépend de l'homologation ; AM expliqué sur la page speed pedelec liée |
| FAQ « fatbike in de winkel legaal? » repliée et basse | 2 | non retenu : FAQ visible sur la page ; « Volgende stap » renvoie vers la plaque et le manuel |
| Gashendel présélectionnée sur « Nee » | 2 | non retenu pour cette version : aide « Kijk in de advertentie » à ajouter au prochain passage |
| « beoogde ingang » administratif ; textes et volets en doublon ; accueil sans raccourci règles | 2 | non retenu : formulation de la source ; structure de la trame ; règles dans le menu et « Andere vraag » |
| Liste des mois dépliée, page visible sous le menu | 2 | non retenu : effet du dispositif de capture |
