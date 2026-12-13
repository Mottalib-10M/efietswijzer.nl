import { definePage } from '../../lib/guide-types';
import { reeks } from '../../lib/merken';
import { model } from '../../lib/engine/fiets';
const U = reeks('urban-arrow'), p = (n: string) => U.find((r) => r.naam === n)!.prijs, F = model('urban-arrow-family');
export default definePage({
  id: 'urban-arrow', group: 'merken', order: 6, galerie: (m) => m.merk === 'Urban Arrow', reeks: (r) => r.merk === 'Urban Arrow', related: ['duel-urban-arrow-family-lovens-explorer', 'duel-urban-arrow-family-tenways-cargo-one', 'elektrische-bakfiets'], sources: ['mUrban', 'rvoHelm', 'bdFietsplan'],
  nl: {
    slug: 'urban-arrow', nav: 'Urban Arrow', menu: 'Urban Arrow', card: 'Family, FamilyNext, Breeze en Shorty met prijs.',
    title: 'Urban Arrow 2026: prijzen van Family, FamilyNext en Shorty',
    description: 'Urban Arrow in 2026: wat kosten de Family, de FamilyNext, de Breeze en de Shorty, wat is het verschil, en wat betaalt u netto per maand via uw werkgever?',
    h1: 'Urban Arrow: Family, FamilyNext, Breeze of Shorty?',
    intro: 'Een Urban Arrow is er als bakfiets voor kinderen, als korte bak voor spullen en als longtail. Kies uw budget en zie wat elk model kost.',
    resume: (h) => `Urban Arrow uit Nederland maakte de elektrische bakfiets gewoon: een lange tweewieler met een bak van schuim, gordels en een huif. Het merk verkoopt nu zes uitvoeringen, van ${h.eur(p('Shorty'))} voor de Shorty tot ${h.eur(p('FamilyNext² Pro'))} voor de FamilyNext² Pro. De Family is de bekendste en kost ${h.eur(p('Family'))}. De FamilyNext is de nieuwere fiets, met bij de duurste uitvoeringen een sterkere motor en een accu naar keuze. De Breeze is iets anders, want daar zitten de kinderen achterop in plaats van voorop. De Shorty heeft een kortere bak en is bedoeld voor boodschappen, gereedschap of een hond. Eerst kiest u dus waar uw lading zit, daarna pas hoeveel kracht u nodig hebt. Wie vlak woont en één of twee kinderen vervoert, heeft de Pro niet nodig; wie elke dag een brug of een heuvel over moet met een volle bak, merkt het verschil direct.`,
    faqs: (h) => [
      { q: 'Wat is het verschil tussen de Urban Arrow Family en de FamilyNext?', a: `De FamilyNext begint bij ${h.eur(p('FamilyNext'))}, ${h.eur(p('FamilyNext') - p('Family'))} meer dan de Family. Het is de nieuwere fiets. Bij de FamilyNext² noemt het merk wél wat erin zit: een Bosch-motor van 75 Nm in de Advanced of 120 Nm in de Pro, en een accu van 400, 545 of 800 Wh. Bij de Family staat dat niet op de pagina; vraag het de dealer.` },
      { q: 'Hoeveel kinderen passen er in een Urban Arrow?', a: `In de Family passen volgens het merk ${h.num(F.kinderen!)} kinderen, met driepuntsgordels. Hoelang dat goed gaat, hangt af van hun lengte. Neem ze mee naar de winkel en zet de regenhuif erop: het hoofd van het grootste kind is meestal de grens. Als het voorstel van november 2026 doorgaat, draagt elk kind in de bak vanaf ${h.date(h.P.regels.helm_start)} een helm.` },
      { q: 'Blijft een tweedehands Urban Arrow zijn geld waard?', a: 'Er is veel vraag naar, dus een gebruikte Family is zelden goedkoop. Betaal niet meer dan de fiets u nog oplevert: vraag naar de leeftijd van de accu, kijk of de bak geen scheuren heeft en maak een rit met gewicht erin. Een fiets van voor 2020 heeft mogelijk een zwakkere motor dan wat er nu in de winkel staat.' },
    ],
    body: (h) => `
<h2>Urban Arrow kiezen: begin bij uw stalling</h2>
<p>De Family is volgens het merk 274 centimeter lang en 70 breed. Dat past niet in elke schuur, en vooral niet door elke poort. Meet de bocht, niet alleen de plek. Is het te krap, dan is de Breeze de oplossing van het merk zelf: kinderen op een lange drager in plaats van in een bak, dus een kortere fiets. Urban Arrow noemt daarvoor een laadvermogen tot 200 kilo en een motor van 85 Nm. Wat u opgeeft, is het zicht op de kinderen en de droge bak.</p>
<h2>Family of een ander merk</h2>
<p>Voor hetzelfde bedrag als de Family krijgt u bij Tenways een fiets met een grote accu en bij Lovens een bakfiets met een volledig beschreven uitrusting. Wat u bij Urban Arrow koopt, is bekendheid: veel dealers, accessoires die u makkelijk vindt en een fiets die u makkelijk weer verkoopt. Zet de cijfers naast elkaar in ${h.a('duel-urban-arrow-family-lovens-explorer', 'Family of Lovens Explorer')} en ${h.a('duel-urban-arrow-family-tenways-cargo-one', 'Family of Tenways Cargo One')}.</p>
<h2>Een Urban Arrow betalen</h2>
<p>Vijfduizend euro ineens is veel geld. Laat uw werkgever de fiets leasen, en u betaalt alleen belasting over ${h.P.fiscaal.bijtelling_pct}% van de prijs; het bedrag per maand staat in de tabel. U mag er dan ook privé mee naar de opvang. Hebt u een eigen zaak, dan telt de fiets als bedrijfsmiddel. De milieu-investeringsaftrek geldt alleen vanaf ${h.num(h.P.steun.mia_min_kg)} kilo leeg gewicht, en de Family weegt er ${h.num(F.gewicht!)}. Wat er wel aan regelingen bestaat, leest u op ${h.a('subsidie-elektrische-fiets', 'de subsidiepagina')}.</p>
<h2>Bereik: reken met uw zwaarste dag</h2>
<p>Urban Arrow noemt voor de Family een gemiddelde van ${h.num(F.bereik_max!)} kilometer per lading en voor de FamilyNext² circa 30 tot 100, afhankelijk van de accu. Dat eerste getal ligt lager dan wat andere merken beloven, omdat het een gemiddelde is en geen maximum. Rijdt u tweemaal per dag naar school en daarna naar het werk, tel die kilometers dan op en houd een derde over voor wind en kou.</p>`,
  },
});
