# Synthèse du tour 1 (2026-12-12, version 7d302ce)

Notes : testeur 1 (Sanne, fiets van de zaak) 8 / 8 / 7 ; testeur 2 (Daan, fatbike) 8 / 8 / 7 ; testeur 3 (Ria, coût par an) 8 / 8 / 7.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Exemple de l'accueil qui cite un salaire et un enfant absents du formulaire | 1, 2, 3 | corrigé : description d'exemple ramenée à « e-bike van € 3.000 en 3.000 km per jaar » ; la fiets van de zaak a son propre exemple (prix, loon) |
| Coût par an : le waardeverlies se lit comme une dépense, le total ne s'additionne pas à l'écran | 3 | corrigé : ligne « Uit eigen zak per jaar » + « Waardeverlies (de aankoop, verdeeld) » + « Per maand », alerte qui explique, détail par poste dans Details |
| Et après trois ans ? | 3 | corrigé : « Na drie jaar daalt het… » en tête de la note |
| Wh / kWh incompris | 3 | corrigé en partie : coût du courant donné « per 100 km » dans la note ; Wh restent sur les fiches (donnée du fabricant) |
| Cartes modèles sans coût par an | 3 | corrigé : « ± € … per jaar bij 3.000 km » sur chaque carte |
| Modèles hors budget (aucun sous 2 998 €) | 3 | non retenu : seuls 4 modèles ont une photo libre vérifiée ; le reste attend une photo |
| Fiets van de zaak : trois montants, lequel je paie ? | 1 | corrigé : alerte « Dit is alles wat u betaalt: de lease zelf betaalt uw werkgever », lignes renommées, bijtelling annuelle passée dans Details |
| Quelle année (2026 / 2027) ? | 1 | corrigé : le montant de l'autre année est affiché dans les lignes |
| Ligne grise en jargon (box 1, heffingskortingen) | 1 | corrigé : « Schatting met de belastingtarieven… Op uw loonstrook kan het een paar euro anders zijn » + condition d'usage privé en clair |
| « Volgende stap » à côté de la plaque | 1 | corrigé : eigen bijdrage, verzekering, overname |
| « Nauwkeuriger berekenen: nog 1 gegeven » | 1, 3 | non retenu : libellé de la trame commune (`libelles-trame.ts`), à traiter dans `_trame` |
| Fatbike : le motif du « Nee » parle de débridage alors que la vitesse saisie est 32 km/h | 2 | corrigé : la raison suit la saisie (vitesse > 25 km/h ou poignée) |
| Fatbike : « Helmplicht: niet voor deze berijder » sous un Nee | 2 | corrigé : « Helm : als speed pedelec altijd verplicht » quand le vélo n'est pas une e-bike ; règle Rijksoverheid (speed pedelec = helm verplicht) |
| Fatbike : pas de sortie après Nee | 2 | corrigé : étape suivante propre (version 25 km/h ou speed pedelec, lien) |
| Fatbike : la limite 25 km/h / 250 W cachée | 2 | corrigé : en gros, comme ligne principale |
| Dates « gelezen op 2026-12-12 » au format chiffré | 1, 2 | corrigé : date en toutes lettres dans toutes les notes |
| Titre coupé « wel-ke » | 2, 3 | corrigé : pas de césure dans les titres néerlandais |
| « 10 € » contre « € 810 » | 2, 3 | non retenu : le résumé replié vient de la trame commune (format du champ) ; à signaler à `_trame` |
| Fatbike absente du premier écran de l'accueil | 2 | non retenu : accessible par le menu « Regels » et « Andere vraag » ; l'accueil répond à la tête « elektrische fiets » |
| Réassurance « Gratis en zonder account » trop bas | 3 | non retenu : placée juste sous l'outil (gabarit) ; le bandeau doit rester court pour le premier écran |
| Liste des mois ouverte, contenu visible sous le menu | 2, 3 | non retenu : effets des captures (replis ouverts, menu figé) |
