import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const bak = (h: Helpers) => h.M.vanCategorie('bakfiets');
const r = (h: Helpers) => h.P.regels;
export default definePage({
  id: 'elektrische-bakfiets', group: 'kiezen', order: 4, galerie: 'bakfiets', related: ['duel-urban-arrow-family-gazelle-makki-load', 'helmplicht-e-bike-2027', 'fiets-van-de-zaak', 'elektrische-fiets-verzekering'], sources: ['rvoHelm', 'babboe', 'rvoRegels'],
  nl: {
    slug: 'elektrische-bakfiets', nav: 'Elektrische bakfiets', menu: 'Bakfiets', card: 'Hoeveel kinderen, welk budget, en de helm vanaf 2027.',
    title: 'Elektrische bakfiets 2026: modellen, prijs en helm in 2027',
    description: 'Elektrische bakfiets 2026: modellen met prijs, accu en aantal kinderen volgens de fabrikant, wat het faillissement van Babboe betekent en de helm vanaf 2027.',
    h1: 'Elektrische bakfiets: welke past bij uw gezin, en wat verandert er in 2027?',
    intro: 'Elektrische bakfietsen met foto, prijs, accu en gewicht. Filter op budget en aantal kinderen, en lees wat de helmplicht van 2027 voor uw kinderen betekent.',
    resume: (h) => { const l = bak(h); const g = [...l].sort((a, b) => a.prijs - b.prijs)[0]; return `Een elektrische bakfiets vervangt in veel gezinnen de tweede auto, en dat zie je aan de prijs: de ${l.length} bakfietsen op deze site beginnen bij ${h.eur(g.prijs)} (de ${h.naam(g)}) en lopen op tot ${h.eur(Math.max(...l.map((m) => m.prijs_max)))} voor de duurste uitvoering. Wettelijk is het een gewone e-bike met ondersteuning tot ${r(h).ebike_max_kmh} km/h: geen kenteken, geen verplichte verzekering. Er verandert wel iets voor de kinderen in de bak. Volgens het voorstel van 13 november 2026 draagt vanaf ${h.date(r(h).helm_start)} iedereen onder de ${r(h).helm_plicht_tot} een helm, ook als passagier in een elektrische bakfiets; voor bakfietsen in de kinderopvang gaat de minimumleeftijd van de bestuurder naar ${r(h).bakfiets_kinderopvang_min_leeftijd_straks} jaar. Wie een tweedehands Babboe overweegt: Accell NL, dat de Babboe-activiteiten droeg, is op 11 augustus 2026 failliet gegaan; de lopende terugroepreparaties worden niet meer uitgevoerd. <!--ex-->Voor ${h.P.exemple.valeurs.kinderen} kinderen en een budget van ${h.eur(h.P.exemple.valeurs.budget_bak)} passen ${l.filter((m) => (m.kinderen ?? 0) >= h.P.exemple.valeurs.kinderen && m.prijs <= h.P.exemple.valeurs.budget_bak).length} van de ${l.length} modellen.<!--/ex-->`; },
    faqs: (h) => [
      { q: 'Wat betekent het faillissement van Babboe voor mijn bakfiets?', a: 'Accell NL, waaronder de Babboe-activiteiten vielen, kreeg op 5 augustus 2026 surseance en ging op 11 augustus failliet. Garantieclaims worden niet vanzelf gehonoreerd, en inspecties en reparaties uit de terugroepactie worden niet meer uitgevoerd. Het eerdere advies van de NVWA blijft gelden. Een claim dient u in bij de curatoren via de pagina van Babboe.' },
      { q: 'Moeten kinderen in de bak straks een helm dragen?', a: `Ja, volgens het voorstel dat het kabinet op 13 november 2026 naar de Tweede Kamer stuurde. Vanaf ${h.date(r(h).helm_start)} draagt iedereen onder de ${r(h).helm_plicht_tot} een helm op een elektrisch voertuig, ook kinderen in de bak van een elektrische bakfiets. Op een bakfiets zonder motor verandert niets.` },
      { q: 'Twee of drie wielen: wat is het verschil?', a: 'Een tweewieler stuurt en rijdt als een lange fiets, is smaller en sneller, maar vraagt wat oefening bij het wegrijden. Een driewieler staat vanzelf stil zonder om te vallen, wat prettig is bij het in- en uitladen van kinderen, maar helt niet in de bocht en is breder. De meeste modellen op deze site zijn tweewielers.' },
    ],
    body: (h) => `
<h2>Bak voorop of kinderen achterop?</h2>
<p>Een bakfiets met bak voorop is lang en overzichtelijk: u ziet de kinderen. Een longtail draagt ze achter u en is korter. Die staan niet in deze lijst maar wel in ${h.a('beste-elektrische-fiets', 'het volledige overzicht')}, onder transportfietsen. Van een aantal bakfietsen noemt de fabrikant niet hoeveel kinderen er mee mogen; die vallen weg zodra u op kinderen filtert.</p>
<h2>De bakfietsen op deze site</h2>
<p>De tabel toont de gegevens zoals de fabrikanten ze publiceren. Let bij het bereik op het verschil tussen een lege bak en een bak met twee kinderen en boodschappen: zwaarder beladen haalt u minder.</p>
${h.modellen(bak(h), 'Elektrische bakfietsen, gegevens van de fabrikanten')}
<h2>Waar u op let bij het kiezen</h2>
<p>Het aantal kinderen bepaalt de bak, de bak bepaalt de lengte. Een bak voor drie kinderen is handig, maar maakt de fiets langer en lastiger te stallen. Kijk of de bak gordels heeft (driepuntsgordels zijn het veiligst) en of er een regenhuif bij kan. Vraag bij een duurder model naar ABS op de voorrem: bij een zware, beladen bakfiets maakt dat bij een noodstop verschil.</p>
<p>Een elektrische bakfiets is ook een fiets van de zaak waard. De bijtelling van ${h.P.fiscaal.bijtelling_pct}% geldt over de adviesprijs, en bij een bakfiets van enkele duizenden euro’s is het netto maandbedrag nog steeds beperkt. Reken het uit op ${h.a('fiets-van-de-zaak', 'de pagina over de fiets van de zaak')}.</p>
<h2>Tweedehands: let op de herkomst</h2>
<p>Bakfietsen houden hun waarde goed, maar een gebruikt exemplaar van een merk dat niet meer bestaat, brengt risico’s mee: onderdelen en service zijn lastiger te vinden en lopende terugroepacties worden soms niet meer afgerond. Vraag naar de aankoopbon, het framenummer en eventuele reparaties uit een terugroepactie. Met ${h.a('elektrische-fiets-tweedehands', 'de tweedehandscheck')} zet u de vraagprijs tegenover de waarde.</p>`,
  },
  en: {
    slug: 'electric-cargo-bike', nav: 'Electric cargo bike', menu: 'Cargo bike', card: 'How many children, what budget, and the 2027 helmet rule.',
    title: 'Electric cargo bike Netherlands 2026: models, price, helmets',
    description: 'Electric cargo bikes in the Netherlands 2026: models with price, battery and seats from the maker, what the Babboe bankruptcy means, and child helmets in 2027.',
    h1: 'Electric cargo bike in the Netherlands: which suits your family, and what changes in 2027?',
    intro: 'Electric cargo bikes with photo, price, battery and weight. Filter by budget and number of children, and read what the 2027 helmet rule means for your children.',
    resume: (h) => { const l = bak(h); const g = [...l].sort((a, b) => a.prijs - b.prijs)[0]; return `An electric cargo bike (bakfiets) replaces the second car in many Dutch families, and the price shows it: the ${l.length} cargo bikes on this site start at ${h.eur(g.prijs)} (the ${h.naam(g)}) and run to ${h.eur(Math.max(...l.map((m) => m.prijs_max)))} for the most expensive version. Legally it is an ordinary e-bike with assistance up to ${r(h).ebike_max_kmh} km/h: no plate, no compulsory insurance. Something does change for the children in the box. Under the proposal of 13 November 2026, from ${h.date(r(h).helm_start)} everyone under ${r(h).helm_plicht_tot} wears a helmet, including passengers in an electric cargo bike; for cargo bikes in childcare the rider’s minimum age rises to ${r(h).bakfiets_kinderopvang_min_leeftijd_straks}. If you are considering a used Babboe: Accell NL, which ran the Babboe business, went bankrupt on 11 August 2026, and pending recall repairs will no longer be carried out. <!--ex-->For ${h.P.exemple.valeurs.kinderen} children and a budget of ${h.eur(h.P.exemple.valeurs.budget_bak)}, ${l.filter((m) => (m.kinderen ?? 0) >= h.P.exemple.valeurs.kinderen && m.prijs <= h.P.exemple.valeurs.budget_bak).length} of the ${l.length} models fit.<!--/ex-->`; },
    faqs: (h) => [
      { q: 'What does the Babboe bankruptcy mean for my cargo bike?', a: 'Accell NL, which included the Babboe business, was granted a suspension of payments on 5 August 2026 and went bankrupt on 11 August. Warranty claims are not automatically honoured, and inspections and repairs under the recall will no longer be done. The earlier advice of the NVWA food and product safety authority still applies. You file a claim with the trustees via Babboe’s page.' },
      { q: 'Will children in the box need a helmet?', a: `Yes, under the proposal the cabinet sent to parliament on 13 November 2026. From ${h.date(r(h).helm_start)} everyone under ${r(h).helm_plicht_tot} wears a helmet on an electric vehicle, including children in the box of an electric cargo bike. On a cargo bike without a motor nothing changes.` },
      { q: 'Two wheels or three: what is the difference?', a: 'A two-wheeler steers and rides like a long bike, is narrower and quicker, but takes some practice when pulling away. A three-wheeler stands still without toppling, which helps when loading children, but does not lean into bends and is wider. Most models on this site are two-wheelers.' },
    ],
    body: (h) => `
<h2>Box up front or children on the back?</h2>
<p>A cargo bike with the box up front is long and easy to oversee: you can see the children. A longtail carries them behind you and is shorter. Those are not in this list but in ${h.a('beste-elektrische-fiets', 'the full overview')}, under longtail and utility bikes. For several cargo bikes the maker does not say how many children may ride; they drop out as soon as you filter by children.</p>
<h2>Electric cargo bikes on this site</h2>
<p>The table shows the figures as the manufacturers publish them. For range, mind the difference between an empty box and one carrying two children and the shopping: heavier loads mean less range.</p>
${h.modellen(bak(h), 'Electric cargo bikes, manufacturer data')}
<h2>What to look for when choosing</h2>
<p>The number of children decides the box, and the box decides the length. A box for three children is handy but makes the bike longer and harder to park. Check whether the box has belts (three-point belts are safest) and whether a rain cover is available. On a dearer model, ask about ABS on the front brake: on a heavy, loaded cargo bike it makes a difference in an emergency stop.</p>
<p>An electric cargo bike is also worth considering as a company bike. The ${h.P.fiscaal.bijtelling_pct}% addition applies to the recommended price, and even for a cargo bike costing several thousand euros the net monthly amount stays modest. Work it out on ${h.a('fiets-van-de-zaak', 'the company bike page')}.</p>
<h2>Second-hand: check where it comes from</h2>
<p>Cargo bikes hold their value well, but a used bike from a brand that no longer exists carries risks: parts and service are harder to find and pending recalls are sometimes never completed. Ask for the receipt, the frame number and any recall repairs. ${h.a('elektrische-fiets-tweedehands', 'The used-bike check')} sets the asking price against the value.</p>`,
  },
});
