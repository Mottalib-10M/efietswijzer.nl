import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const alle = (h: Helpers) => [...h.M.MODELLEN].sort((a, b) => a.prijs - b.prijs);
const verbruik = (h: Helpers, nl: boolean) => { const l = h.M.MODELLEN.filter((m) => h.M.whPerKm(m) !== null).sort((a, b) => (h.M.whPerKm(a) ?? 0) - (h.M.whPerKm(b) ?? 0));
  return h.table(nl ? ['Model', 'Grootste accu', 'Bereik (fabrikant)', 'Afgeleid verbruik'] : ['Model', 'Largest battery', 'Range (manufacturer)', 'Derived consumption'],
    l.map((m) => [h.fiche(m), `${h.num(h.M.maxWh(m) ?? 0)} Wh`, `${h.num(m.bereik_min ?? 0)}–${h.num(m.bereik_max ?? 0)} km`, `${h.num(h.M.whPerKm(m) ?? 0, 1)} Wh/km`]),
    nl ? 'Verbruik afgeleid uit accu en opgegeven bereik, zuinigste eerst' : 'Consumption derived from battery and stated range, most economical first'); };
export default definePage({
  id: 'elektrische-fiets-vergelijken', group: 'kiezen', order: 2, duel: true, related: ['beste-elektrische-fiets', 'elektrische-fiets-accu', 'elektrische-bakfiets'], sources: ['cbsEnergie', 'anwbOnderhoud', 'rvoRegels'],
  nl: {
    slug: 'elektrische-fiets-vergelijken', nav: 'Elektrische fietsen vergelijken', menu: 'Modellen vergelijken', card: 'Twee modellen naast elkaar: prijs, accu, gewicht, kosten.',
    title: 'Elektrische fiets vergelijken 2026: alle modellen met foto',
    description: 'Elektrische fiets vergelijken in 2026: zet twee modellen naast elkaar op prijs, accu, gewicht en kosten per jaar, met gegevens van de fabrikant en een foto.',
    h1: 'Elektrische fietsen vergelijken: twee modellen naast elkaar',
    intro: 'Elektrische fietsen vergelijken doet u hier op fabrieksgegevens. Kies twee of drie modellen: u ziet prijs, accu, gewicht en kosten per jaar naast elkaar, en voor wie elke fiets past.',
    resume: (h) => { const l = alle(h); return `Vergelijken loont alleen als de getallen op dezelfde manier zijn gemeten. Daarom staan hier de gegevens van de fabrikanten, en waar die onleesbaar zijn die van een Nederlandse winkelketen, met naam: de prijs zonder actie, de accu’s die het merk aanbiedt, de motor, het gewicht en het bereik zoals het merk het opgeeft. Elke fiche noemt de datum waarop we de pagina lazen. Waar een fabrikant iets niet noemt, staat er ‘niet gepubliceerd’ in plaats van een gok. De ${l.length} modellen lopen van ${h.eur(l[0].prijs)} (${h.naam(l[0])}) tot ${h.eur(l[l.length - 1].prijs)} (${h.naam(l[l.length - 1])}). De kosten per jaar rekenen we voor elke fiets met hetzelfde voorbeeld van kilometers, verzekering en onderhoud, zodat alleen de fiets verschilt. Het verbruik leiden we af uit accu en bereik; het is een vergelijkingsmaat, geen meting op de weg.`; },
    faqs: (h) => [
      { q: 'Waarom verschilt het bereik zo sterk tussen merken?', a: 'Elke fabrikant meet op zijn eigen manier: in de zuinigste of de sterkste stand, met een lichte of zware rijder, met of zonder wind. Gazelle geeft een tabel per stand, andere merken alleen een maximum. Daarom rekenen wij ook het verbruik per kilometer uit; dat maakt de belofte van de fabrikant beter vergelijkbaar, al blijft het een belofte.' },
      { q: 'Hoe vaak worden de gegevens bijgewerkt?', a: `We lazen de productpagina’s op 12 en 13 december 2026 en noemen de datum bij elk model. Prijzen veranderen vooral bij een nieuw modeljaar, meestal in het najaar. We lezen de pagina’s dan opnieuw en passen de datum aan; een uitverkocht of vervangen model melden we op de fiche.` },
      { q: 'Kan ik ook modellen vergelijken die hier niet staan?', a: 'Niet in deze tabel. Wij nemen alleen fietsen op met een vrije foto en een betrouwbare Nederlandse prijs, en daardoor ontbreken grote merken als Batavus, Sparta, Cortina, Stella en QWIC. Wat zo’n fiets per jaar kost, rekent u wel uit op de kostenpagina: daar vult u zelf de prijs in.' },
    ],
    body: (h) => `
<h2>Elektrische fietsen vergelijken op prijs</h2>
<p>Het overzicht met foto’s en filters staat op ${h.a('beste-elektrische-fiets', 'de pagina met alle modellen')}. De goedkoopste tien:</p>
${h.modellen(alle(h).slice(0, 10), 'De tien goedkoopste fietsen in ons overzicht')}
<h2>Wie is het zuinigst op papier?</h2>
<p>Deel de grootste accu door het midden van het bereik dat de fabrikant noemt, en u krijgt een verbruik per kilometer. Een laag getal betekent dat de fabrikant veel kilometers belooft per wattuur. Dat zegt ook iets over hoe optimistisch de fabrikant meet: een lichte stadsfiets met een kleine accu en een groot bereik rekent zuinig, een zware bakfiets met een grote accu niet.</p>
${verbruik(h, true)}
<p>Wat een volle accu in geld kost, en hoe ver u met uw eigen verbruik komt, rekent u uit op ${h.a('elektrische-fiets-accu', 'de accupagina')}.</p>`,
  },
  en: {
    slug: 'compare-electric-bikes', nav: 'Compare electric bikes', menu: 'Compare models', card: 'Two models side by side: price, battery, weight, cost.',
    title: 'Compare electric bikes Netherlands 2026: models with photos',
    description: 'Compare electric bikes in the Netherlands 2026: two models side by side on price, battery, weight and yearly cost, from manufacturers’ figures, with photos.',
    h1: 'Compare electric bikes: two models side by side',
    intro: 'Compare electric bikes on manufacturer data. Choose two or three models: you see price, battery, weight and yearly cost side by side, and who each bike suits.',
    resume: (h) => { const l = alle(h); return `Comparing only pays off if the figures are measured the same way. That is why this page uses the manufacturers’ data and, where that cannot be read, that of a Dutch shop chain, named as such: the price without offers, the batteries the brand offers, the motor, the weight and the range as the brand states it. Each model page gives the date we read the page. Where a manufacturer does not state something, it says ‘not published’ instead of a guess. The ${l.length} models run from ${h.eur(l[0].prijs)} (${h.naam(l[0])}) to ${h.eur(l[l.length - 1].prijs)} (${h.naam(l[l.length - 1])}). We work out the yearly cost of every bike with the same example kilometres, insurance and maintenance, so only the bike differs. We derive consumption from battery and range; it is a yardstick for comparison, not a road measurement.`; },
    faqs: (h) => [
      { q: 'Why does range differ so much between brands?', a: 'Each manufacturer measures its own way: in the most economical or the strongest mode, with a light or heavy rider, with or without wind. Gazelle gives a table per mode, other brands only a maximum. That is why we also work out consumption per kilometre; it makes the manufacturer’s promise easier to compare, though it remains a promise.' },
      { q: 'How often is the data updated?', a: `We read the product pages on 12 and 13 December 2026 and show the date with every model. Prices change mainly with a new model year, usually in autumn. We then read the pages again and update the date; a sold-out or replaced model is flagged on its page.` },
      { q: 'Can I compare models that are not listed here?', a: 'Not in this table. We only include bikes with a free photo and a reliable Dutch price, so major brands such as Batavus, Sparta, Cortina, Stella and QWIC are missing. You can work out what such a bike costs a year on the cost page: enter the price yourself there.' },
    ],
    body: (h) => `
<h2>Compare electric bikes by price</h2>
<p>The overview with photos and filters is on ${h.a('beste-elektrische-fiets', 'the page with all models')}. The ten cheapest:</p>
${h.modellen(alle(h).slice(0, 10), 'The ten cheapest bikes in our overview')}
<h2>Which is most economical on paper?</h2>
<p>Divide the largest battery by the middle of the range the manufacturer gives, and you get consumption per kilometre. A low figure means the maker promises many kilometres per watt-hour. It also says something about how optimistically the maker measures: a light city bike with a small battery and a long range works out economical, a heavy cargo bike with a big battery does not.</p>
${verbruik(h, false)}
<p>What a full battery costs in money, and how far your own consumption takes you, is on ${h.a('elektrische-fiets-accu', 'the battery page')}.</p>`,
  },
});
