# Rapport du testeur naïf 1 sur efietswijzer.nl (persona : Sanne, 45 ans, Utrecht)

J'ai ouvert les 24 images du lot dans l'ordre, en commençant par son cas (03-…). Je n'ai ouvert aucune image de la « Référence facultative ».

## 1. Concept
**Après 5 s (03-…-1)** : Google lui promettait « Bereken wat de bijtelling netto per maand kost ». Le titre « Fiets van de zaak: wat kost de bijtelling u netto per maand? » répond mot pour mot. Elle se dit : « c'est une calculette pour mon vélo de boulot, je mets le prix et mon salaire ». C'est très clair.
**Après 2 min** : elle voit un guide du vélo électrique (« E-fiets Wijzer ») qui a plusieurs calculettes : coût annuel, fatbike, fiets van de zaak. Il y a aussi des fiches de modèles et des règles (casque, speed pedelec). Pour qui : un salarié néerlandais à qui son employeur propose un vélo. Bénéfice concret : elle obtient en quelques secondes « € 7,67 » par mois.

## 2. « Tout le monde peut-il comprendre ? »
Oui pour le chiffre principal. Ça décroche ensuite, sur trois points :
- **Le bloc de résultat** : il aligne trois montants (« € 7,67 », « Bijtelling per jaar € 245 », « Extra belasting per jaar € 92 »). Elle ne sait pas lequel elle paie vraiment. 245 € lui fait peur.
- **La ligne en petit gris** : « Tarieven box 1 2026; Heffingskortingen niet meegerekend. Schatting: uw loonstrook is leidend. » C'est du jargon fiscal. Elle n'y comprend rien et se demande si les 7,67 € sont faux.
- **Le point qui la rassurerait le plus** : « de lease zelf betaalt de werkgever ». Cette phrase est cachée derrière « De rest van dit antwoord lezen ».

## 3. Parcours écran par écran
- **03-…-1 (compris)** : titre, intro et champs (3.500 €, 52.000 €) évidents ; l'aide « niet de leaseprijs per maand » est utile. « Belastingjaar 2026 / 2027 » la fait hésiter : son vélo démarrera sans doute en 2027 et c'est 2026 qui est sélectionné. Titre répété deux fois (bandeau et carte).
- **03-…-suite1 (compris, puis ça coince)** : « Nauwkeuriger berekenen: nog 1 gegeven » bizarre ; « Eigen bijdrage per maand: 0 € » : elle ne sait pas ce que c'est. « Netto kosten per maand (2026) € 7,67 » bien visible, rassurant ; 245 € et 92 € sèment le doute. « Belastingdienst, gelezen op 2026-12-12 » : date ISO qui détonne.
- **03-…-suite2 (mitigé)** : « Volgende stap: Vraag uw werkgever naar de adviesprijs… » inutile, elle connaît le prix. « Gratis en zonder account… » rassure. Paragraphe 7 % clair jusqu'à « De rest van dit antwoord lezen ».
- **03-…-suite3/suite4** : FAQ pertinentes (rachat en fin de contrat), probablement pas ouvertes.
- **03-…-replis-suite1** : « Eigen bijdrage » compréhensible une fois ouvert. **replis-suite2** : « Percentage 7% », « Uw tarief 2026 37,56% » utiles mais cachés. **replis-suite3** : texte rassurant (« de lease zelf betaalt de werkgever », accessoires onbelast), puis tranches : décroché.
- **02-menu** : clair (« Kosten → Fiets van de zaak »), sous-titres en question bien pensés.
- **01-accueil** : pas son sujet ; l'exemple « bruto jaarloon van € 45.000 en een kind geboren in 2012 » pour une calculette qui ne les demande pas la perd. Modèles en photos agréables ; « Andere vraag? Kies uw situatie » clair.

## 4. Chaque fonction
| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Calculette bijtelling | oui | oui | oui | 5/5 |
| Choix 2026 / 2027 | oui | à moitié | oui | 3/5 |
| « Nauwkeuriger berekenen » | oui | mal | moyen | 2/5 |
| Détail 245 € / 92 € | oui | non, inquiète | moyen | 2/5 |
| Details (7 %, 37,56 %) | caché | oui | faible | 2/5 |
| « De rest van dit antwoord lezen » | discret | oui | fort | 2/5 |
| FAQ | oui | oui | oui | 4/5 |
| Mémoire / « Mijn antwoorden vergeten » | oui | oui | rassurant | 4/5 |
| Menu | oui | oui | oui | 5/5 |
| Calculette d'accueil | oui | oui | non pour elle | 3/5 |

## 5. Enchaînement et navigation
Depuis Google, bonne page, résultat au deuxième écran. Fil d'Ariane, menu et « Andere vraag? » cohérents. Faible : la page ne l'aide pas à choisir l'année ni à savoir si 7,67 € est tout ce qu'elle paie. Exemple de l'accueil incohérent (salaire et enfant).

## 6. Difficultés classées
1. 03-suite1 : trois montants, lequel je paie ? Renommer « Bijtelling per jaar » → « Bedrag waarover u extra belasting betaalt (per jaar) », « Extra belasting per jaar » → « Wat u echt betaalt, per jaar » ; sous € 7,67 : « Dit is alles wat u betaalt. De lease zelf betaalt uw werkgever. »
2. 03-1/suite1 : quelle année ? Afficher les deux montants (« 2026: € 7,67 · 2027: € X ») ou « Gaat uw fiets in 2027 in? Kies 2027. »
3. 03-suite1 : jargon dans la ligne grise → « Schatting volgens de belastingtarieven van 2026. Op uw loonstrook kan het een paar euro anders zijn. »
4. 03-suite2 : la phrase rassurante (lease payée par l'employeur) est cachée → la remonter dans le résultat.
5. 03-suite1 : « Nauwkeuriger berekenen: nog 1 gegeven » → « Betaalt u zelf iets mee aan de fiets? (nu: € 0) ».
6. 03-suite2 : « Volgende stap » à côté → « vraag uw werkgever of u een eigen bijdrage betaalt en wat er gebeurt als u de fiets na de lease wilt overnemen. »
7. 03-suite1 : condition « privé mag gebruiken » en petit gris → « Alleen voor woon-werk en werk? Dan betaalt u niets. »
8. 01-accueil-replis-suite1 : exemple incohérent → « Voorbeeld: een e-bike van € 3.000 met een accu van 500 Wh en 3.000 km per jaar — niet uw resultaat. »

## 7. À garder
Titre = question exacte ; gros chiffre « € 7,67 (2026) » ; aide sous le prix ; « Gratis en zonder account » ; « Mijn antwoorden vergeten » ; FAQ ciblées ; menu ; « Andere vraag? ».

## 8. Notes
Clarté : 8/10
Facilité : 8/10
Utilité : 7/10
