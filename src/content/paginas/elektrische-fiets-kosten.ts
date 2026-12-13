import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const jaar = (h: Helpers, prijs: number) => { const v = h.P.exemple.valeurs; return h.M.kostenJaar({ prijs, km: v.km, whkm: h.M.mediaanWhKm(), onderhoud: v.onderhoud, verzekeringMaand: v.verzekering }); };
const tabel = (h: Helpers, nl: boolean) => h.table(nl ? ['Prijs van de fiets', 'Waardeverlies per jaar', 'Uit eigen zak per jaar', 'Samen per jaar'] : ['Price of the bike', 'Loss of value a year', 'Out of pocket a year', 'Together a year'],
  [1500, 2500, 3500, 5000, 7000].map((p) => { const k = jaar(h, p); return [h.eur(p), h.eur(k.afschrijving), h.eur(k.totaal - k.afschrijving), h.eur(k.totaal)]; }),
  nl ? `De eerste drie jaar, bij ${h.num(h.P.exemple.valeurs.km)} km per jaar` : `The first three years, at ${h.num(h.P.exemple.valeurs.km)} km a year`);
const x = (h: Helpers) => ({ wk: h.M.mediaanWhKm(), v: h.P.exemple.valeurs, k: jaar(h, h.P.exemple.valeurs.prijs) });
export default definePage({
  id: 'elektrische-fiets-kosten', group: 'kosten', order: 0, mini: 'kosten', related: ['fiets-van-de-zaak', 'elektrische-fiets-lease', 'beste-elektrische-fiets'], sources: ['anwbOnderhoud', 'cbsEnergie', 'anwbKopen'],
  nl: {
    slug: 'elektrische-fiets-kosten', nav: 'Kosten van een e-bike per jaar', menu: 'Kosten per jaar', card: 'Waardeverlies, stroom, accu, onderhoud en verzekering bij elkaar.',
    title: 'Elektrische fiets kosten 2026: wat een e-bike per jaar kost',
    description: 'Elektrische fiets kosten in 2026: vul prijs en kilometers in en zie waardeverlies, stroom, accu, onderhoud en verzekering per jaar, met cijfers van de ANWB.',
    h1: 'Wat kost een elektrische fiets per jaar?',
    intro: 'Vul de prijs van de fiets en uw kilometers in. U ziet wat een elektrische fiets per jaar en per maand kost, en welk deel daarvan u echt uitgeeft.',
    resume: (h) => `Een elektrische fiets kost meer dan de aankoopprijs, maar veel minder dan vaak gedacht. De grootste post is het waardeverlies: volgens de ANWB ${h.P.kosten.afschrijving_pct[0]}% in het eerste jaar en ${h.P.kosten.afschrijving_pct[1]}% in het tweede en derde. Daarna komen verzekering en onderhoud, en een reservering voor een nieuwe accu, die volgens de ANWB ${h.eur(h.P.kosten.accu_vervangen_min)} tot ${h.eur(h.P.kosten.accu_vervangen_max)} kost na ${h.P.kosten.accu_jaren_min} tot ${h.P.kosten.accu_jaren_max} jaar. Stroom is bijna verwaarloosbaar: met ${h.num(x(h).wk, 1)} Wh per kilometer en ${h.eur(h.M.PRIJZEN.stroom.per_kwh, 2)} per kWh van het CBS kost 100 km zo’n ${h.eur(h.M.accu(1, x(h).wk).per100, 2)}. Houd twee dingen uit elkaar. Het waardeverlies merkt u pas als u de fiets verkoopt; de rest gaat elk jaar van uw rekening. <!--ex-->Een e-bike van ${h.eur(x(h).v.prijs)} met ${h.num(x(h).v.km)} km per jaar kost de eerste drie jaar ongeveer ${h.eur(x(h).k.totaal)} per jaar, ${h.eur(x(h).k.perKm ?? 0, 2)} per kilometer.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Hoeveel stroom verbruikt een elektrische fiets per jaar?', a: `Heel weinig. Met het middelste verbruik uit ons overzicht en ${h.num(x(h).v.km)} km per jaar betaalt u ongeveer ${h.eur(x(h).k.stroom)} aan stroom, gerekend met de gemiddelde prijs van het CBS. Met een dynamisch contract of eigen zonnepanelen is het nog minder.` },
      { q: 'Is een dure fiets per jaar veel duurder?', a: 'In de eerste jaren wel, omdat het waardeverlies een percentage van de prijs is. Houdt u de fiets langer dan drie jaar, dan wordt het verschil per jaar kleiner: stroom, onderhoud en accu kosten bij een dure fiets ongeveer evenveel als bij een goedkope.' },
      { q: 'Moet ik geld opzij zetten voor een nieuwe accu?', a: `Dat is verstandig. De ANWB rekent op ${h.P.kosten.accu_jaren_min} tot ${h.P.kosten.accu_jaren_max} jaar. Wij zetten daarvoor ${h.eur(h.M.accuReserveJaar())} per jaar opzij. Vraag bij een onbekend merk of de accu over zes jaar nog te koop is; zonder accu is de fiets weinig waard.` },
    ],
    body: (h) => `
<h2>Elektrische fiets: kosten per prijsklasse</h2>
<p>De tabel houdt verzekering, onderhoud en kilometers gelijk, zodat alleen de prijs van de fiets verschilt. Zo ziet u dat een twee keer zo dure fiets per jaar niet twee keer zo veel kost.</p>
${tabel(h, true)}
<h2>Zo rekent de rekenhulp bovenaan</h2>
<p>De kosten per jaar bestaan uit vijf posten.</p><ol><li>Waardeverlies: het verschil tussen de prijs en de waarde na drie jaar volgens de ANWB gedeeld door drie.</li><li>Stroom: uw kilometers maal het verbruik maal de gemiddelde stroomprijs van het CBS voor ${h.maand(h.M.PRIJZEN.maand)}.</li><li>Een reservering voor een nieuwe accu: het midden van ${h.eur(h.P.kosten.accu_vervangen_min)} tot ${h.eur(h.P.kosten.accu_vervangen_max)} gedeeld door het midden van ${h.P.kosten.accu_jaren_min} tot ${h.P.kosten.accu_jaren_max} jaar.</li><li>Onderhoud en verzekering vult u zelf in; de voorbeeldwaarden komen van de ANWB.</li></ol><p>We rekenen alleen de eerste drie jaar, omdat de ANWB voor latere jaren geen afschrijving geeft. Daarna dalen de kosten per jaar verder, zolang de accu het houdt.</p>
<p>De uitkomst is een schatting en geen offerte. Kortingen, inruil, een duurder slot en accessoires tellen niet mee. De werkwijze en alle bronnen staan op ${h.a('method', 'de methodepagina')}.</p>
<h2>Zo drukt u de kosten</h2>
<p>De grootste winst zit in het waardeverlies. Een fiets van een jaar oud heeft de duurste klap al gehad; met ${h.a('elektrische-fiets-tweedehands', 'de tweedehandscheck')} ziet u of de vraagprijs klopt. Via de werkgever schuift een groot deel van de kosten naar de zaak, zie ${h.a('fiets-van-de-zaak', 'de fiets van de zaak')}. En een verzekering is niet verplicht: bij een goedkopere of oudere fiets betaalt u soms in een paar jaar meer premie dan hij waard is, reken dat na op ${h.a('elektrische-fiets-verzekering', 'de verzekeringspagina')}.</p>`,
  },
  en: {
    slug: 'electric-bike-cost', nav: 'Yearly cost of an e-bike', menu: 'Cost a year', card: 'Loss of value, electricity, battery, maintenance and insurance together.',
    title: 'Electric bike cost Netherlands 2026: what one costs a year',
    description: 'Electric bike cost in the Netherlands 2026: enter price and kilometres to see loss of value, electricity, battery, upkeep and insurance a year, with ANWB data.',
    h1: 'What does an electric bike cost a year in the Netherlands?',
    intro: 'Enter the bike’s price and your kilometres. You see what an electric bike costs in the Netherlands a year and a month, and how much of that you actually spend.',
    resume: (h) => `An electric bike costs more than its purchase price, but much less than people often think. The largest item is loss of value: according to the ANWB, the Dutch motoring club, ${h.P.kosten.afschrijving_pct[0]}% in the first year and ${h.P.kosten.afschrijving_pct[1]}% in the second and third. Then come insurance and maintenance, and money set aside for a new battery, which the ANWB puts at ${h.eur(h.P.kosten.accu_vervangen_min)} to ${h.eur(h.P.kosten.accu_vervangen_max)} after ${h.P.kosten.accu_jaren_min} to ${h.P.kosten.accu_jaren_max} years. Electricity is almost negligible: at ${h.num(x(h).wk, 1)} Wh per kilometre and ${h.eur(h.M.PRIJZEN.stroom.per_kwh, 2)} per kWh from Statistics Netherlands, 100 km costs about ${h.eur(h.M.accu(1, x(h).wk).per100, 2)}. Keep two things apart. You only feel the loss of value when you sell the bike; the rest leaves your account every year. <!--ex-->A ${h.eur(x(h).v.prijs)} e-bike ridden ${h.num(x(h).v.km)} km a year costs about ${h.eur(x(h).k.totaal)} a year over the first three years, ${h.eur(x(h).k.perKm ?? 0, 2)} per kilometre.<!--/ex-->`,
    faqs: (h) => [
      { q: 'How much electricity does an electric bike use a year?', a: `Very little. At the median consumption in our overview and ${h.num(x(h).v.km)} km a year you pay about ${h.eur(x(h).k.stroom)} for electricity, at the average price from Statistics Netherlands. With a dynamic contract or your own solar panels it is even less.` },
      { q: 'Does an expensive bike cost much more a year?', a: 'In the first years it does, because loss of value is a percentage of the price. Keep the bike longer than three years and the yearly gap shrinks: electricity, maintenance and battery cost about the same on a dear bike as on a cheap one.' },
      { q: 'Should I put money aside for a new battery?', a: `That is sensible. The ANWB counts on ${h.P.kosten.accu_jaren_min} to ${h.P.kosten.accu_jaren_max} years. We set aside ${h.eur(h.M.accuReserveJaar())} a year for it. With a lesser-known brand, ask whether the battery will still be sold in six years; without one the bike is worth little.` },
    ],
    body: (h) => `
<h2>Electric bike: cost by price class</h2>
<p>The table keeps insurance, maintenance and kilometres the same, so only the price of the bike differs. It shows that a bike at twice the price does not cost twice as much a year.</p>
${tabel(h, false)}
<h2>How the calculator at the top works</h2>
<p>The yearly cost has five items.</p><ol><li>Loss of value: the gap between the price and the value after three years under the ANWB depreciation, divided by three.</li><li>Electricity: your kilometres times consumption times the average electricity price from Statistics Netherlands (CBS) for ${h.maand(h.M.PRIJZEN.maand)}.</li><li>Money set aside for a new battery: the middle of ${h.eur(h.P.kosten.accu_vervangen_min)} to ${h.eur(h.P.kosten.accu_vervangen_max)} divided by the middle of ${h.P.kosten.accu_jaren_min} to ${h.P.kosten.accu_jaren_max} years.</li><li>Maintenance and insurance you enter yourself; the example values come from the ANWB.</li></ol><p>We only cover the first three years, because the ANWB gives no depreciation after that. The yearly cost then keeps falling as long as the battery holds.</p>
<p>The result is an estimate, not a quote. Discounts, trade-ins, a better lock and accessories are not included. The method and every source are on ${h.a('method', 'the method page')}.</p>
<h2>How to bring the cost down</h2>
<p>The biggest gain is in the loss of value. A one-year-old bike has already taken the hardest hit; ${h.a('elektrische-fiets-tweedehands', 'the used-bike check')} shows whether the asking price is fair. Through an employer a large part of the cost moves to the company, see ${h.a('fiets-van-de-zaak', 'the company bike')}. And insurance is not compulsory: on a cheaper or older bike you can pay more premium in a few years than it is worth, so check that on ${h.a('elektrische-fiets-verzekering', 'the insurance page')}.</p>`,
  },
});
