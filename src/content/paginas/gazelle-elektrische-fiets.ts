import { definePage } from '../../lib/guide-types';
import { reeks, nu } from '../../lib/merken';
const G = reeks('gazelle-elektrische-fiets'), laagste = Math.min(...G.map(nu)), hoogste = Math.max(...G.map(nu));
const prijs = (n: string) => G.find((r) => r.naam === n)!.prijs;
export default definePage({
  id: 'gazelle-elektrische-fiets', group: 'merken', order: 1, galerie: (m) => m.merk === 'Gazelle', reeks: (r) => r.merk === 'Gazelle', related: ['elektrische-fiets-dames', 'duel-urban-arrow-family-gazelle-makki-load', 'elektrische-fiets-lease'], sources: ['mGazelle', 'gazelleLease', 'bdFietsplan'],
  nl: {
    slug: 'gazelle-elektrische-fiets', nav: 'Gazelle elektrische fiets', menu: 'Gazelle', card: 'Alle Gazelle e-bikes met prijs, van Paris tot Makki.',
    title: 'Gazelle elektrische fiets 2026: alle modellen en prijzen',
    description: 'Gazelle elektrische fiets 2026: alle modellen met prijs, van Paris en Grenoble tot Ultimate en Makki, wat de letters betekenen en wat hij netto per maand kost.',
    h1: 'Gazelle elektrische fiets: welk model past bij uw budget?',
    intro: 'Een Gazelle elektrische fiets kiest u hier op prijs. Stel uw budget in en u ziet elk model dat eronder valt, met het bedrag per maand via uw werkgever.',
    resume: (h) => `Gazelle verkoopt op de leesdatum ${G.length} elektrische modellen in Nederland, van ${h.eur(laagste)} tot ${h.eur(hoogste)}. Dat lijkt onoverzichtelijk, maar de reeks is logisch opgebouwd. De naam vooraan zegt wat voor fiets het is: Paris, Esprit en Bloom zijn stadsfietsen, Orange en Grenoble zijn gemaakt voor elke dag, Ultimate, Avignon en Eclipse voor lange ritten en de Makki’s voor kinderen. De letters erachter vertellen hoe hij schakelt: een C staat voor een naaf in het achterwiel met het aantal versnellingen erachter, een T voor een derailleur. Een plus is een duurdere uitvoering van dezelfde fiets. Bijna elk model is er met een lage instap, en de meeste hebben een middenmotor van Bosch. Het verschil tussen een model van tweeënhalf en een van vijfduizend euro zit vooral in kracht, accu en vering, niet in hoe u erop zit. Wie op vlakke wegen tot een kilometer of tien rijdt, heeft aan het begin van de reeks genoeg.`,
    faqs: (h) => [
      { q: 'Wat is de goedkoopste elektrische fiets van Gazelle?', a: `Op de leesdatum begint de reeks bij ${h.eur(laagste)}: de Curb C1, de Curb T9 en de Paris C7 kosten evenveel. De Paris is een klassieke stadsfiets met een Bosch-motor in het midden, de Curb is lichter van opzet met een motor in het achterwiel. Een winkel kan daarvan afwijken, vooral bij een model van vorig jaar.` },
      { q: 'Wat is het verschil tussen de Gazelle Grenoble en de Ultimate?', a: `De Grenoble C8 begint bij ${h.eur(prijs('Grenoble C8'))} en is een stevige fiets voor elke dag. De Ultimate C380 kost ${h.eur(prijs('Ultimate C380'))} en heeft een sterkere motor en een traploze naaf: u draait aan het handvat en voelt geen stappen. Voor korte ritten in vlak land merkt u weinig van dat verschil; met wind, heuvels of lange afstanden wel.` },
      { q: 'Kan ik een Gazelle in termijnen betalen of leasen?', a: `Ja, Gazelle biedt beide aan en noemt de bedragen per model. Voor de Paris C7 van ${h.eur(2399)} was dat op de leesdatum ${h.eur(52.77, 2)} per maand bij een lening over vijf jaar, met ${h.num(11.99, 2)}% rente, of ${h.eur(94.01, 2)} per maand bij een private lease van drie jaar met onderhoud en verzekering erin. Het eerste bedrag lijkt lager, maar u betaalt langer en zonder service.` },
    ],
    body: (h) => `
<h2>Een Gazelle elektrische fiets kiezen: de letters uitgelegd</h2>
<p>Een C7 heeft zeven versnellingen in de naaf, een C8 acht en een C5 vijf. Bij de Grenoble is de C5 toch duurder dan de C8; het cijfer zegt dus niets over de prijs. C310 en C380 zijn traploos: u draait tot het goed voelt. Een T9 of T11 heeft een derailleur zoals een sportfiets, lichter maar met meer onderhoud. Een naaf kunt u ook stilstaand schakelen, en dat scheelt als u vaak voor een stoplicht staat.</p>
<h2>Drie Gazelles om mee te beginnen</h2>
<p>Voor boodschappen en korte ritten is de Paris C7 de gewone keuze. Gazelle geeft bij de kleinste accu van 400 Wh een bereik op van 45 kilometer in de sterkste stand tot 120 in de zuinigste. Rijdt u elke dag naar het werk, dan ligt de Orange C8 (${h.eur(prijs('Orange C8'))}) voor de hand: dezelfde accumaten, een motor met iets meer kracht. Wilt u lange tochten maken, kijk dan naar de Ultimate C380 (${h.eur(prijs('Ultimate C380'))}): daar zit de accu in het frame en kunt u tot 800 Wh gaan.</p>
<h2>Kinderen mee op een Gazelle</h2>
<p>De Makki Urban en Makki Travel dragen kinderen achterop, de Makki Load en de Cabby voorop in een bak. Alleen de Makki Load staat met foto en alle gegevens in ons overzicht, omdat er van de andere modellen geen vrije foto van de huidige uitvoering is. Twijfelt u tussen deze en een andere bakfiets, lees dan ${h.a('duel-urban-arrow-family-gazelle-makki-load', 'het duel met de Urban Arrow')}.</p>
<h2>Waar u op let bij de dealer</h2>
<p>Gazelle verkoopt via fietsenwinkels, dus de prijs is vaak bespreekbaar en een proefrit is gratis. Vraag welke accu bij de getoonde prijs hoort: de vanafprijs geldt voor de kleinste. Laat ook uw framemaat meten; de maten met lage instap vallen anders uit dan die met een stang. En vraag of de fiets via ${h.a('fiets-van-de-zaak', 'uw werkgever')} kan, want dan betaalt u alleen belasting over een klein deel van de prijs.</p>`,
  },
});
