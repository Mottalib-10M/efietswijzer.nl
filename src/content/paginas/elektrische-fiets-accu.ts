import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const K = (h: Helpers) => h.P.kosten;
const X = (h: Helpers) => h.P.exemple.valeurs;
const ex = (h: Helpers) => h.M.accu(X(h).wh, h.M.mediaanWhKm());
const tabel = (h: Helpers, nl: boolean) => h.table(nl ? ['Accu', 'Bereik bij middelste verbruik', 'Een volle lading', 'Nieuwe accu, per jaar gespreid'] : ['Battery', 'Range at median consumption', 'One full charge', 'New battery, spread per year'],
  [400, 500, 625, 750, 800].map((wh) => { const a = h.M.accu(wh, h.M.mediaanWhKm()); return [`${h.num(wh)} Wh`, `${h.num(a.bereik)} km`, h.eur(a.laadKosten, 2), h.eur(h.M.accuReserveJaar())]; }),
  nl ? `Verbruik ${h.num(h.M.mediaanWhKm(), 1)} Wh per km; stroom CBS ${h.maand(h.M.PRIJZEN.maand)}` : `Consumption ${h.num(h.M.mediaanWhKm(), 1)} Wh per km; electricity CBS ${h.maand(h.M.PRIJZEN.maand)}`);
export default definePage({
  id: 'elektrische-fiets-accu', group: 'kosten', order: 4, mini: 'accu', related: ['elektrische-fiets-tweedehands', 'elektrische-fiets-verzekering', 'elektrische-fiets-vergelijken'], sources: ['cbsEnergie', 'bosch', 'anwbOnderhoud'],
  nl: {
    slug: 'elektrische-fiets-accu', nav: 'Accu: bereik en laadkosten', menu: 'Accu en bereik', card: 'Hoe ver u komt op een volle accu en wat laden kost.',
    title: 'Elektrische fiets accu 2026: bereik, laadkosten, levensduur',
    description: 'Elektrische fiets accu 2026: reken uit hoe ver u komt op een volle accu, wat laden kost tegen de stroomprijs van het CBS en wat een nieuwe accu per jaar kost.',
    h1: 'Elektrische fiets accu: hoe ver komt u, en wat kost laden?',
    intro: 'De accu van uw elektrische fiets bepaalt hoe ver u komt. Vul de capaciteit van de accu en uw verbruik in. U ziet het bereik per lading en wat een volle accu en 100 kilometer aan stroom kosten.',
    resume: (h) => `De capaciteit van een e-bikeaccu staat in wattuur (Wh), meestal tussen 400 en 800. Hoe ver u ermee komt, hangt af van hoeveel energie de fiets per kilometer vraagt. Wie de accucapaciteit deelt door het bereik dat de fabrikant opgeeft, komt bij de modellen op deze site uit op een middelste verbruik van ${h.num(h.M.mediaanWhKm(), 1)} Wh per km. Tegenwind, een hoge ondersteuningsstand, kou en gewicht achterop maken dat hoger. Laden is goedkoop: een volle accu van 500 Wh kost tegen de stroomprijs van het CBS van ${h.maand(h.M.PRIJZEN.maand)} (${h.eur(h.M.PRIJZEN.stroom.per_kwh, 2)} per kWh) ongeveer ${h.eur(h.M.accu(500, 1).laadKosten, 2)}. De grote kostenpost is de accu zelf: de ANWB noemt ${h.eur(K(h).accu_vervangen_min)} tot ${h.eur(K(h).accu_vervangen_max)} voor een nieuwe, na ${K(h).accu_jaren_min} tot ${K(h).accu_jaren_max} jaar. Bosch, een grote motorfabrikant, zegt zelf dat een exacte levensduur niet te voorspellen is. <!--ex-->Een accu van ${h.num(X(h).wh)} Wh haalt bij het middelste verbruik ongeveer ${h.num(ex(h).bereik)} km per lading.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Hoe bewaar ik de accu in de winter?', a: `Bosch raadt aan de accu droog te bewaren tussen ${K(h).opslag_min_c} en ${K(h).opslag_max_c} °C en hem voor lange opslag tot ${K(h).opslag_lading_min} à ${K(h).opslag_lading_max}% te laden. Een accu die de hele winter in een koude schuur leeg staat, veroudert sneller. Laden doet u bij kamertemperatuur, niet direct na een koude rit.` },
      { q: 'Moet ik de accu helemaal leeg laten lopen voor het laden?', a: 'Nee. Lithium-ionaccu’s hebben geen geheugeneffect, schrijft Bosch: u kunt op elk moment bijladen. Helemaal leeg rijden en hem dan lang zo laten staan is juist slecht voor de accu. Wie de actuele capaciteit wil weten, laat de dealer een capaciteitstest doen.' },
      { q: 'Waarom haal ik minder kilometers dan de fabrikant belooft?', a: 'Fabrikanten meten onder gunstige omstandigheden: lage ondersteuning, vlak terrein, geen wind, een lichte berijder. In de praktijk rijden veel mensen in een hogere stand, met tegenwind en bagage. In de winter levert een koude accu ook minder. Reken daarom met het onderste getal van de fabrikant, of lager.' },
    ],
    body: (h) => `
<h2>Elektrische fiets accu: bereik en kosten per accugrootte</h2>
<p>De tabel houdt het verbruik gelijk en laat de accu groeien. Het bedrag voor een nieuwe accu is het midden van de ANWB-bandbreedte, gespreid over het midden van de levensduur. Dat is per jaar meer dan de stroom die u in een jaar laadt.</p>
${tabel(h, true)}
<h2>Een grotere accu of niet?</h2>
<p>Een grotere accu kost bij aankoop meer (de ANWB noemt ${h.eur(100)} tot ${h.eur(300)} meerprijs) en weegt meer. Wie dagelijks een korte rit maakt, laadt dan simpelweg minder vaak. Wie lange tochten of woon-werkritten van meer dan twintig kilometer heeft, merkt het verschil wel. Op ${h.a('elektrische-fiets-vergelijken', 'de vergelijkingspagina')} ziet u per model welke accu’s er zijn.</p>
<h2>Een gebruikte accu beoordelen</h2>
<p>De leeftijd zegt meer dan het aantal kilometers: ook een accu die stilstaat, veroudert. Bij een tweedehands fiets van vier jaar of ouder hoort een nieuwe accu dus in de rekensom. Hoe u dat in de vraagprijs verwerkt, staat op ${h.a('elektrische-fiets-tweedehands', 'de pagina over tweedehands e-bikes')}.</p>`,
  },
  en: {
    slug: 'e-bike-battery', nav: 'Battery: range and charging cost', menu: 'Battery and range', card: 'How far a full battery takes you and what charging costs.',
    title: 'E-bike battery Netherlands 2026: range, charging, lifespan',
    description: 'E-bike battery in the Netherlands 2026: how far a full battery takes you, what charging costs at the CBS electricity price and what a new battery costs a year.',
    h1: 'E-bike battery: how far does it take you, and what does charging cost?',
    intro: 'Your e-bike battery decides how far you get. Enter the battery capacity and your consumption. You see the range per charge and what a full battery and 100 kilometres cost in electricity.',
    resume: (h) => `An e-bike battery’s capacity is stated in watt-hours (Wh), usually between 400 and 800. How far it takes you depends on how much energy the bike uses per kilometre. Dividing battery capacity by the range the manufacturer gives yields a median consumption of ${h.num(h.M.mediaanWhKm(), 1)} Wh per km for the models on this site. Headwind, a high assistance mode, cold and weight on the rack push that up. Charging is cheap: at the Statistics Netherlands (CBS) electricity price for ${h.maand(h.M.PRIJZEN.maand)} (${h.eur(h.M.PRIJZEN.stroom.per_kwh, 2)} per kWh), a full 500 Wh battery costs about ${h.eur(h.M.accu(500, 1).laadKosten, 2)}. The big cost is the battery itself: the ANWB cites ${h.eur(K(h).accu_vervangen_min)} to ${h.eur(K(h).accu_vervangen_max)} for a new one, after ${K(h).accu_jaren_min} to ${K(h).accu_jaren_max} years. Bosch, a major motor maker, says an exact lifespan cannot be predicted. <!--ex-->A ${h.num(X(h).wh)} Wh battery covers about ${h.num(ex(h).bereik)} km per charge at median consumption.<!--/ex-->`,
    faqs: (h) => [
      { q: 'How should I store the battery in winter?', a: `Bosch advises keeping the battery dry between ${K(h).opslag_min_c} and ${K(h).opslag_max_c} °C and charging it to ${K(h).opslag_lading_min} to ${K(h).opslag_lading_max}% for long storage. A battery left empty in a cold shed all winter ages faster. Charge it at room temperature, not straight after a cold ride.` },
      { q: 'Should I run the battery flat before charging?', a: 'No. Lithium-ion batteries have no memory effect, Bosch writes: you can top up at any time. Running it completely flat and leaving it like that is actually harmful. To know the current capacity, ask a dealer for a capacity test with a tester.' },
      { q: 'Why do I get fewer kilometres than the manufacturer promises?', a: 'Manufacturers measure in favourable conditions: low assistance, flat ground, no wind, a light rider. In daily use many people ride in a higher mode, into the wind and with luggage. In winter a cold battery also delivers less. So work with the manufacturer’s lower figure, or less.' },
    ],
    body: (h) => `
<h2>E-bike battery: range and cost by battery size</h2>
<p>The table keeps consumption fixed and lets the battery grow. The new-battery amount is the middle of the ANWB range, spread over the middle of the lifespan. A year, that is more than the electricity you charge.</p>
${tabel(h, false)}
<h2>A larger battery or not?</h2>
<p>A larger battery costs more up front (the ANWB cites ${h.eur(100)} to ${h.eur(300)} extra) and weighs more. If you make a short trip each day, you simply charge less often. For long rides or commutes of more than twenty kilometres you will notice the difference. ${h.a('elektrische-fiets-vergelijken', 'The comparison page')} shows which batteries each model offers.</p>
<h2>Judging a used battery</h2>
<p>Age says more than mileage: a battery that stands still also ages. On a second-hand bike of four years or older, a new battery belongs in the sum. How to factor that into the asking price is on ${h.a('elektrische-fiets-tweedehands', 'the used e-bike page')}.</p>`,
  },
});
