import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const X = (h: Helpers) => h.P.exemple.valeurs, MAX = (h: Helpers) => h.P.krediet.max_rente_pct;
const af = (h: Helpers, maanden: number) => h.M.afbetaling({ prijs: X(h).prijs, aanbetaling: 0, rente: MAX(h), maanden });
export default definePage({
  id: 'elektrische-fiets-op-afbetaling', group: 'kosten', order: 3, mini: 'afbetaling', related: ['elektrische-fiets-lease', 'fiets-van-de-zaak', 'goedkope-elektrische-fiets'], sources: ['rvoKrediet', 'gazelleLease', 'bdFietsplan'],
  nl: {
    slug: 'elektrische-fiets-op-afbetaling', nav: 'Elektrische fiets op afbetaling', menu: 'Op afbetaling', card: 'Wat kost betalen in termijnen per maand en in totaal?',
    title: 'Elektrische fiets op afbetaling 2026: kosten per maand',
    description: 'Elektrische fiets op afbetaling in 2026: reken uit wat u per maand en in totaal betaalt, hoeveel rente mag en welke manieren om te spreiden goedkoper zijn.',
    h1: 'Elektrische fiets op afbetaling: wat betaalt u in totaal?',
    intro: 'Een elektrische fiets op afbetaling kost meer dan de prijs op het kaartje. Vul prijs, looptijd en rente in en zie het maandbedrag en de rente.',
    resume: (h) => `Wie een elektrische fiets op afbetaling koopt, sluit een lening af, ook als de winkel het ‘gespreid betalen’ of ‘in termijnen’ noemt. Over die lening betaalt u rente. De overheid stelt daar een grens aan: sinds 1 januari 2026 mag een aanbieder hoogstens ${MAX(h)}% per jaar rekenen, alle kosten samen. Veel winkels zitten daar vlak onder. Gazelle bijvoorbeeld noemde op 13 december 2026 ${h.num(h.P.lease_gazelle.rente_pct, 2)}%. Hoe langer u spreidt, hoe lager het maandbedrag en hoe hoger het totaal, en dat tweede getal staat zelden groot op de pagina. Reken daarom altijd beide uit. Leen ook niet langer dan de fiets meegaat zonder grote kosten: na ${h.P.kosten.accu_jaren_min} tot ${h.P.kosten.accu_jaren_max} jaar is volgens de ANWB de accu aan vervanging toe. <!--ex-->Een fiets van ${h.eur(X(h).prijs)} in ${h.num(X(h).maanden)} maanden kost bij ${MAX(h)}% rente ${h.eur(af(h, X(h).maanden).perMaand, 2)} per maand, en ${h.eur(af(h, X(h).maanden).rentekosten)} aan rente.<!--/ex-->`,
    faqs: () => [
      { q: 'Kan ik een elektrische fiets op afbetaling kopen zonder BKR?', a: 'Reken er niet op. Een aanbieder die geld uitleent, kijkt meestal in het register van het BKR en meldt de lening daar. Adverteert iemand met ‘zonder BKR’, lees dan extra goed wat u tekent en of de rente binnen het maximum blijft. Een renteloze lening van uw werkgever is wel een weg zonder kredietverstrekker.' },
      { q: 'Is betalen in drie termijnen zonder rente echt gratis?', a: 'Dat kan, als u elke termijn op tijd betaalt. De kosten zitten in de aanmaning als u te laat bent. Vraag wat er gebeurt als u de fiets terugbrengt: de termijnen lopen soms door tot de winkel de retour heeft verwerkt. Zet de data in uw agenda en zorg dat het geld er staat.' },
      { q: 'Mag ik een lening voor een fiets eerder aflossen?', a: 'Bij een gewone consumentenlening kan dat. In het contract staat of de aanbieder daar een vergoeding voor vraagt, en hoeveel. Eerder aflossen scheelt rente over de maanden die overblijven. Vraag vóór u tekent om dat op papier, want aan de balie weet niet iedereen het antwoord.' },
    ],
    body: (h) => `
<h2>Elektrische fiets op afbetaling: wat de looptijd doet</h2>
<p>De tabel rekent met een fiets van ${h.eur(X(h).prijs)} en de hoogste rente die in 2026 mag. Zo ziet u het slechtste geval.</p>
${h.table(['Looptijd', 'Per maand', 'Rente', 'Totaal'], [12, 24, 36, 48, 60].map((m) => [`${m} maanden`, h.eur(af(h, m).perMaand, 2), h.eur(af(h, m).rentekosten), h.eur(af(h, m).totaal)]), `Fiets van ${h.eur(X(h).prijs)}, ${MAX(h)}% rente per jaar, geen aanbetaling`)}
<p>Met een aanbetaling leent u minder en daalt de rente mee. Heeft u een deel van het geld, steek dat dan in de fiets en niet in een duurder model.</p>
<h2>Vier manieren om niet alles ineens te betalen</h2>
<p>De voordeligste is meestal ${h.a('fiets-van-de-zaak', 'de fiets van de zaak')}: uw werkgever betaalt, en u betaalt alleen belasting over ${h.P.fiscaal.bijtelling_pct}% van de prijs. Daarna komt een renteloze lening van de werkgever. De Belastingdienst laat die toe, en u mag hem aflossen met de onbelaste kilometervergoeding van hoogstens ${h.eur(h.P.fiscaal.km_vergoeding, 2)} per kilometer. Heeft u geen werkgever die meewerkt, dan blijven ${h.a('elektrische-fiets-lease', 'private lease')} en een lening over. Bij lease zitten onderhoud en verzekering in het bedrag, bij een lening niet, maar dan is de fiets na afloop wel van u.</p>
<h2>Lees dit voor u tekent</h2>
<p>Zoek in de offerte naar drie dingen: het jaarlijks kostenpercentage, het totaalbedrag en wat er gebeurt als u een maand overslaat. Let ook op verplichte extra’s zoals een verzekering, want die maken de lening duurder zonder dat de rente stijgt. En vraag of de lening doorloopt als de fiets wordt gestolen. Zonder diefstalverzekering betaalt u dan jaren voor een fiets die u niet meer hebt. Kunt u het bedrag niet missen, kijk dan eerst naar ${h.a('goedkope-elektrische-fiets', 'goedkopere fietsen')} of naar een tweedehands.</p>`,
  },
});
