import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const K = (h: Helpers) => h.P.kosten;
const X = (h: Helpers) => h.P.exemple.valeurs;
const ex = (h: Helpers) => h.M.lease({ prijs: X(h).prijs, leaseMaand: 99, maanden: 36, onderhoud: X(h).onderhoud, verzekeringMaand: X(h).verzekering });
const grens = (h: Helpers) => { const x = ex(h); return (x.koop) / 36; };
const leaseTabel = (h: Helpers, nl: boolean) => h.table(nl ? ['Fiets', 'Prijs', 'Lease per maand, 36 maanden', 'Lease, totaal', 'Kopen, drie jaar'] : ['Bike', 'Price', 'Lease a month, 36 months', 'Lease, total', 'Buying, three years'],
  h.P.lease_gazelle.fietsen.map(([n, p, l36]) => [nl ? String(n) : String(n).replace('duurste accu', 'top battery'), h.eur(Number(p)), h.eur(Number(l36), 2), h.eur(Number(l36) * 36), h.eur(h.M.lease({ prijs: Number(p), leaseMaand: Number(l36), maanden: 36, onderhoud: X(h).onderhoud, verzekeringMaand: X(h).verzekering }).koop)]),
  nl ? 'Private lease bij Gazelle, gelezen op 13 december 2026' : 'Private lease at Gazelle, read on 13 December 2026');
export default definePage({
  id: 'elektrische-fiets-lease', group: 'kosten', order: 2, mini: 'lease', related: ['fiets-van-de-zaak', 'elektrische-fiets-op-afbetaling', 'elektrische-fiets-verzekering', 'gazelle-elektrische-fiets'], sources: ['gazelleLease', 'anwbOnderhoud', 'anwbKopen', 'bdFietsplan'],
  nl: {
    slug: 'elektrische-fiets-lease', nav: 'E-bike leasen of kopen', menu: 'Leasen of kopen', card: 'Privé leasen tegenover kopen: wat u na drie jaar echt kwijt bent.',
    title: 'Elektrische fiets lease 2026: privé leasen of toch kopen?',
    description: 'Elektrische fiets lease 2026: zet de lease tegenover kopen met waardeverlies, onderhoud en verzekering. Zie bij welk maandbedrag privé leasen voordeliger is.',
    h1: 'Elektrische fiets leasen of kopen: wat is na drie jaar goedkoper?',
    intro: 'Vul de prijs van de fiets en het leasebedrag per maand in. U ziet wat leasen en kopen u over de looptijd kosten, en wat u na afloop overhoudt.',
    resume: (h) => `Privé leasen van een e-bike lijkt duur als u het maandbedrag maal 36 neemt, en goedkoop als u het naast de aankoopprijs zet. Beide vergelijkingen kloppen niet. Wie koopt, betaalt niet de hele prijs: na drie jaar heeft de fiets nog een restwaarde. Volgens de ANWB verliest een e-bike ${K(h).afschrijving_pct[0]}% van zijn waarde in het eerste jaar en ${K(h).afschrijving_pct[1]}% in elk van de twee jaren daarna. Daarnaast betaalt de koper onderhoud (de ANWB noemt ${h.eur(K(h).onderhoud_min)} tot ${h.eur(K(h).onderhoud_max)} per jaar voor een beurt) en meestal een verzekering. Een privélease dekt die posten vaak, maar niet altijd. De rekenhulp zet dus het totaal van de lease tegenover waardeverlies, onderhoud en verzekering bij kopen, voor dezelfde looptijd. Wie via de werkgever least, rekent anders: daar telt alleen de bijtelling. <!--ex-->Een fiets van ${h.eur(X(h).prijs)} kost bij kopen over drie jaar ${h.eur(ex(h).koop)}; boven ongeveer ${h.eur(grens(h))} per maand is leasen duurder.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Wat zit er meestal in een privélease van een e-bike?', a: 'Bij de meeste aanbieders: de fiets, onderhoud en reparaties, pechhulp en een verzekering tegen diefstal, soms met eigen risico. Accessoires, een tweede accu of een duurder slot zijn vaak extra. Kijk naar het eigen risico bij diefstal en naar wat er gebeurt als u het contract eerder wilt beëindigen.' },
      { q: 'Kan ik de fiets na afloop van de lease overnemen?', a: `Dat verschilt per aanbieder. Sommige bieden een overnameprijs, andere nemen de fiets terug. Leg de overnameprijs naast de waarde die de ANWB-afschrijving geeft: na drie jaar is dat ongeveer ${h.pct(h.M.waardeNa(100, 3), 0)} van de nieuwprijs. Een overnameprijs ver daarboven maakt de lease in feite duurder.` },
      { q: 'Is leasen voordeliger als ik veel kilometers maak?', a: 'Vaak wel, omdat onderhoud en slijtage dan zwaarder wegen en die in de lease zitten. Kettingen, banden en remblokken slijten sneller bij veel kilometers. Kijk wel of het contract een kilometergrens heeft; bij fietsen is dat zeldzaam, maar het komt voor.' },
    ],
    body: (h) => `
<h2>Elektrische fiets lease of kopen: drie jaar uitgesplitst</h2>
<p>De tabel volgt een fiets van ${h.eur(X(h).prijs)} drie jaar lang. Het waardeverlies is het verschil tussen nieuwprijs en waarde aan het eind van elk jaar.</p>
${h.table(['Jaar', 'Waarde aan het eind', 'Waardeverlies dat jaar', 'Onderhoud en verzekering'], [1, 2, 3].map((j) => [String(j), h.eur(h.M.waardeNa(X(h).prijs, j)), h.eur(h.M.waardeNa(X(h).prijs, j - 1) - h.M.waardeNa(X(h).prijs, j)), h.eur(X(h).onderhoud + X(h).verzekering * 12)]), `Fiets van ${h.eur(X(h).prijs)}, onderhoud ${h.eur(X(h).onderhoud)} en verzekering ${h.eur(X(h).verzekering)} per maand`)}
<h2>Waar het omslagpunt ligt</h2>
<p>Deel de kosten van kopen door het aantal maanden, en u hebt het leasebedrag waarbij beide even duur zijn. Ligt de leaseprijs daaronder, dan is leasen goedkoper, zolang het contract dezelfde zaken dekt. Bij het voorbeeld is dat ongeveer ${h.eur(grens(h))} per maand. Een lease van ${h.eur(99)} per maand ligt daar ${99 > grens(h) ? 'boven' : 'onder'}.</p>
<p>Wat de som niet laat zien: bij kopen hebt u na drie jaar nog een fiets die u kunt blijven gebruiken, en dan dalen de kosten per jaar verder. Bij leasen begint u na afloop opnieuw. Wie een fiets lang wil houden, komt met kopen meestal goedkoper uit; wie elke drie jaar een nieuwe wil, met leasen.</p>
<h2>Wat een private lease echt kost: het voorbeeld van Gazelle</h2>
<p>Gazelle is een van de weinige merken die de leaseprijs per model op de site zetten. Onderhoud, verzekering zonder eigen risico en pechhulp zitten erin. De laatste kolom is wat dezelfde fiets u in drie jaar kost als u hem koopt, met waardeverlies, onderhoud en verzekering volgens ons voorbeeld.</p>
${leaseTabel(h, true)}
<p>In al deze gevallen is kopen over drie jaar goedkoper, als u het geld hebt en de fiets niet wordt gestolen. Wat u bij de lease extra betaalt, is gemak en zekerheid. Let op: het lage bedrag ‘per maand vanaf’ in de overzichtslijst van Gazelle is geen lease maar een lening over vijf jaar. Wat zo’n lening kost, staat op ${h.a('elektrische-fiets-op-afbetaling', 'de pagina over afbetaling')}. Voor een private lease wordt u getoetst en geregistreerd bij het BKR.</p>
<h2>Lease via de werkgever is iets anders</h2>
<p>Een fietsplan van de werkgever is geen privélease: de werkgever betaalt de lease, en u betaalt alleen belasting over ${h.P.fiscaal.bijtelling_pct}% van de adviesprijs. Dat is per maand bijna altijd goedkoper dan privé leasen of kopen. Wat het u kost, rekent u uit op ${h.a('fiets-van-de-zaak', 'de pagina over de fiets van de zaak')}.</p>`,
  },
  en: {
    slug: 'e-bike-lease', nav: 'Lease or buy an e-bike', menu: 'Lease or buy', card: 'Private lease against buying: what you really spend over three years.',
    title: 'E-bike lease Netherlands 2026: private lease or buy it?',
    description: 'E-bike lease in the Netherlands 2026: set the lease against buying, with loss of value, maintenance and insurance. See at which monthly price leasing pays off.',
    h1: 'Leasing or buying an electric bike: which is cheaper after three years?',
    intro: 'Enter the bike’s price and the monthly lease. You see what leasing and buying cost you over the term, and what you keep at the end.',
    resume: (h) => `Leasing an e-bike privately looks expensive if you multiply the monthly fee by 36, and cheap if you set it against the purchase price. Neither comparison holds. A buyer does not pay the whole price: after three years the bike still has a residual value. According to the ANWB, the Dutch motoring club, an e-bike loses ${K(h).afschrijving_pct[0]}% of its value in the first year and ${K(h).afschrijving_pct[1]}% in each of the two years after. On top of that the buyer pays maintenance (the ANWB cites ${h.eur(K(h).onderhoud_min)} to ${h.eur(K(h).onderhoud_max)} a year for a service) and usually insurance. A private lease often covers those, but not always. The calculator therefore sets the lease total against loss of value, maintenance and insurance when buying, over the same term. Leasing through your employer works differently: there only the tax addition counts. <!--ex-->A ${h.eur(X(h).prijs)} bike costs ${h.eur(ex(h).koop)} over three years when bought; above about ${h.eur(grens(h))} a month, leasing is dearer.<!--/ex-->`,
    faqs: (h) => [
      { q: 'What does a Dutch private e-bike lease usually include?', a: 'With most providers: the bike, maintenance and repairs, roadside help and theft insurance, sometimes with an excess. Accessories, a second battery or a better lock are often extra. Check the theft excess and what happens if you want to end the contract early.' },
      { q: 'Can I take over the bike at the end of the lease?', a: `That depends on the provider. Some offer a takeover price, others take the bike back. Compare the takeover price with the value from the ANWB depreciation: after three years that is about ${h.pct(h.M.waardeNa(100, 3), 0)} of the new price. A takeover price well above that makes the lease more expensive in effect.` },
      { q: 'Is leasing better value if I ride a lot?', a: 'Often yes, because maintenance and wear weigh more and are included in the lease. Chains, tyres and brake pads wear faster at high mileage. Do check whether the contract has a mileage cap; it is rare for bikes, but it happens.' },
    ],
    body: (h) => `
<h2>E-bike lease or buying: three years, item by item</h2>
<p>The table follows a ${h.eur(X(h).prijs)} bike for three years. Loss of value is the difference between the new price and the value at the end of each year.</p>
${h.table(['Year', 'Value at year end', 'Loss of value that year', 'Maintenance and insurance'], [1, 2, 3].map((j) => [String(j), h.eur(h.M.waardeNa(X(h).prijs, j)), h.eur(h.M.waardeNa(X(h).prijs, j - 1) - h.M.waardeNa(X(h).prijs, j)), h.eur(X(h).onderhoud + X(h).verzekering * 12)]), `${h.eur(X(h).prijs)} bike, maintenance ${h.eur(X(h).onderhoud)} and insurance ${h.eur(X(h).verzekering)} a month`)}
<h2>Where the break-even lies</h2>
<p>Divide the cost of buying by the number of months, and you have the lease price at which both cost the same. Below it, leasing is cheaper, provided the contract covers the same things. In the example that is about ${h.eur(grens(h))} a month. A lease of ${h.eur(99)} a month is ${99 > grens(h) ? 'above' : 'below'} it.</p>
<p>What the sum does not show: after buying you still have a bike you can keep riding, and the yearly cost keeps falling. With a lease you start over at the end. If you want to keep a bike for a long time, buying usually works out cheaper; if you want a new one every three years, leasing does.</p>
<h2>What a private lease really costs: Gazelle as an example</h2>
<p>Gazelle is one of the few brands that print the lease price of each model. Maintenance, insurance without an excess and roadside help are included. The last column is what the same bike costs you over three years if you buy it, with loss of value, maintenance and insurance as in our example.</p>
${leaseTabel(h, false)}
<p>In each of these cases buying is cheaper over three years, provided you have the money and the bike is not stolen. The extra you pay for the lease is convenience and certainty. Mind that the low ‘per month from’ figure in Gazelle’s list is not a lease but a five-year loan. For a private lease you are checked and registered with BKR, the Dutch credit register.</p>
<h2>An employer lease is something else</h2>
<p>An employer bike scheme is not a private lease: the employer pays the lease and you only pay tax on ${h.P.fiscaal.bijtelling_pct}% of the recommended price. A month, that is nearly always cheaper than leasing privately or buying. Work out your cost on ${h.a('fiets-van-de-zaak', 'the company bike page')}.</p>`,
  },
});
