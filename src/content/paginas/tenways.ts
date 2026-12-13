import { definePage } from '../../lib/guide-types';
import { reeks } from '../../lib/merken';
import { model } from '../../lib/engine/fiets';
const T = reeks('tenways'), p = (n: string) => T.find((r) => r.naam === n)!;
const pro = model('tenways-cgo600-pro');
export default definePage({
  id: 'tenways', group: 'merken', order: 5, galerie: (m) => m.merk === 'Tenways', reeks: (r) => r.merk === 'Tenways', related: ['duel-tenways-cgo600-pro-tenways-cgo009', 'duel-tenways-ago-t-tenways-ago-air', 'lichte-elektrische-fiets'], sources: ['mTenways', 'bdFietsplan', 'rvoRegels'],
  nl: {
    slug: 'tenways', nav: 'Tenways', menu: 'Tenways', card: 'CGO, AGO en Cargo One: elf modellen met prijs en actie.',
    title: 'Tenways 2026: alle e-bikes met prijs, van CGO tot AGO',
    description: 'Tenways in 2026: elf elektrische fietsen met prijs en actieprijs, het verschil tussen CGO, AGO en Cargo One, en welke u neemt voor de stad of lange ritten.',
    h1: 'Tenways: welke CGO of AGO past bij uw ritten?',
    intro: 'Tenways maakt betaalbare stadsfietsen met een riem en is sinds kort ook sterk in grotere modellen. Kies uw budget en vergelijk de hele reeks.',
    resume: (h) => `Tenways verkoopt in Nederland ${T.length} elektrische fietsen, van ${h.eur(p('CGO600').actie!)} in de actie voor de CGO600 tot ${h.eur(p('Cargo One').prijs)} voor de bakfiets Cargo One. De naam zegt waar u aan toe bent. CGO staat voor lichte stadsfietsen met een riem en meestal zonder versnellingen: stil, weinig onderhoud en makkelijk op te tillen. AGO is de grotere broer met een middenmotor, een drager en een accu van rond de vijfhonderd wattuur, voor wie elke dag verder rijdt of iets meeneemt. Daarnaast zijn er een longtail met een lange drager en de bakfiets. De meeste modellen kosten minder dan een vergelijkbare fiets van een oud Nederlands merk. Dat heeft een reden: het merk werkt met minder bekende motoren en verkoopt veel via internet. Dat is geen bezwaar zolang u weet waar u met een storing terechtkunt, dus vraag dat voor u bestelt.`,
    faqs: (h) => [
      { q: 'Wat is het verschil tussen de CGO600, de CGO600 Pro en de CGO009?', a: `De CGO600 is het instapmodel: ongeveer ${h.num(15)} kilo en een bereik tot 70 kilometer volgens het merk. De Pro weegt ${h.num(pro.gewicht!)} kilo, haalt volgens Tenways tot ${h.num(pro.bereik_max!)} kilometer en heeft een accu die u uit het frame neemt. De CGO009 is de strakke versie met de meeste afwerking. Alle drie hebben ze een riem en een motor in het achterwiel.` },
      { q: 'Heeft Tenways een fiets met lage instap?', a: `Ja. De AGO T en de AGO Air hebben een laag frame en een middenmotor; de CGO800S is de lichtere stadsversie met lage instap, voor ${h.eur(p('CGO800S').prijs)}. Wie moeite heeft met opstappen, let ook op het gewicht: de AGO T weegt volgens winkelketen Mantel 31 kilo. Dat merkt u bij het op de standaard zetten.` },
      { q: 'Zijn de acties van Tenways echte korting?', a: 'Op de leesdatum waren vier modellen afgeprijsd ten opzichte van de prijs die Tenways er zelf bij zet. Wij tonen beide bedragen en rekenen in onze duels met de gewone prijs. Vergelijk ook met winkels als Mantel: daar krijgt u dezelfde fiets afgesteld mee en kunt u er voor een beurt mee terug.' },
    ],
    body: (h) => `
<h2>Tenways CGO: licht en eenvoudig door de stad</h2>
<p>De CGO’s zijn fietsen voor ritten tot een kilometer of tien over vlakke wegen. Er valt niets te schakelen. Dat is heerlijk in de stad en vervelend op een steile brug met een zware tas. Bij de Pro zit er geen drager op; koop die meteen mee als u ermee naar het werk gaat. De CGO Compact heeft kleinere wielen en een grotere accu van 500 Wh en past beter in een kleine berging. Twijfelt u tussen de twee lichte modellen, lees dan ${h.a('duel-tenways-cgo600-pro-tenways-cgo009', 'CGO600 Pro of CGO009')}.</p>
<h2>AGO: voor elke dag en met bagage</h2>
<p>De AGO T heeft een traploze naaf en een riem, dus geen ketting en geen stappen in de versnelling. De AGO Air is lichter, heeft negen versnellingen met een ketting en een grotere accu voor minder geld. Dat klinkt tegenstrijdig, maar het klopt: u betaalt bij de T voor het gemak van de naaf. Wat dat in de praktijk scheelt, staat in ${h.a('duel-tenways-ago-t-tenways-ago-air', 'AGO T of AGO Air')}. De AGO Performance heeft als enige een motor van Bosch. Voor wie elk jaar veel kilometers maakt is dat een veilige keuze, omdat bijna elke werkplaats die motor kent.</p>
<h2>Kinderen en vracht</h2>
<p>Met de Longtail neemt u kinderen achterop voor ${h.eur(p('Longtail').prijs)}, en dat is minder dan de meeste longtails in ons overzicht. Een foto onder een vrije licentie vonden wij er niet van, dus hij staat alleen in de tabel. De Cargo One heeft een bak voorop en de grootste accu van alle bakfietsen die wij vergelijken. Bekijk hem naast de andere op ${h.a('elektrische-bakfiets', 'de pagina over elektrische bakfietsen')}.</p>
<h2>Voor u bestelt</h2>
<p>Vraag bij welke werkplaats in uw buurt u met een Tenways terechtkunt, en of die ook de motor nakijkt. Controleer uw maat op de site. En kies bij het bestellen de uitvoering die u zag, want enkele namen bestaan in een gewone en een Plus- of Belt-versie met een andere prijs.</p>`,
  },
});
