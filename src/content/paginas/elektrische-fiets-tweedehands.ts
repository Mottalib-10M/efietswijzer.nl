import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const K = (h: Helpers) => h.P.kosten;
const X = (h: Helpers) => h.P.exemple.valeurs;
const ex = (h: Helpers) => h.M.tweedehands({ nieuwprijs: X(h).prijs, leeftijd: X(h).leeftijd_occasion, vraagprijs: X(h).vraag });
export default definePage({
  id: 'elektrische-fiets-tweedehands', group: 'kiezen', order: 6, mini: 'tweedehands', related: ['elektrische-fiets-accu', 'elektrische-fiets-regels', 'elektrische-fiets-verzekering'], sources: ['anwbOnderhoud', 'bosch', 'rvoRegels'],
  nl: {
    slug: 'elektrische-fiets-tweedehands', nav: 'Tweedehands e-bike: prijs en accu', menu: 'Tweedehands kopen', card: 'Is de vraagprijs redelijk, en hoe oud is de accu?',
    title: 'Elektrische fiets tweedehands 2026: vraagprijs en accu',
    description: 'Elektrische fiets tweedehands kopen in 2026: zet de vraagprijs tegenover de waarde na afschrijving, schat hoe lang de accu nog meegaat en zie waarop u let.',
    h1: 'Tweedehands elektrische fiets: is de vraagprijs redelijk?',
    intro: 'Een elektrische fiets tweedehands kopen bespaart geld, als de accu meezit. Vul de nieuwprijs, de leeftijd en de vraagprijs in. U ziet hoe de vraagprijs zich verhoudt tot de waarde en of er binnenkort een nieuwe accu nodig is.',
    resume: (h) => `Een tweedehands e-bike is goedkoper, maar de accu bepaalt of hij dat blijft. Volgens de ANWB verliest een elektrische fiets ${K(h).afschrijving_pct[0]}% van zijn waarde in het eerste jaar en ${K(h).afschrijving_pct[1]}% in het tweede en derde jaar. Een fiets van drie jaar is dan nog ongeveer ${h.pct(h.M.waardeNa(100, 3), 0)} van de nieuwprijs waard. Daarna geeft de ANWB geen cijfer meer. Een accu gaat bij goed gebruik ${K(h).accu_jaren_min} tot ${K(h).accu_jaren_max} jaar mee en kost ${h.eur(K(h).accu_vervangen_min)} tot ${h.eur(K(h).accu_vervangen_max)} om te vervangen. Bij een fiets van vijf jaar of ouder hoort die vervanging dus in uw rekensom: trek hem van de vraagprijs af. Vraag naar de aankoopbon, laat bij een dealer de capaciteit van de accu meten en controleer dat de fiets niet is opgevoerd: een opgevoerde fiets mag niet de weg op. <!--ex-->Een fiets van ${h.eur(X(h).prijs)} die ${X(h).leeftijd_occasion} jaar oud is, is volgens de afschrijving ${h.eur(ex(h).waarde)} waard; een vraagprijs van ${h.eur(X(h).vraag)} ligt daar ${h.eur(Math.abs(ex(h).verschil))} ${ex(h).verschil >= 0 ? 'boven' : 'onder'}.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Hoe zie ik of een tweedehands e-bike is opgevoerd?', a: `Zet het display in de hoogste stand en kijk of het een snelheidsgrens van ${h.P.regels.ebike_max_kmh} km/h toont, zoals de handleiding zegt. Vraag naar losse kastjes bij de motor of de snelheidssensor. Een proefrit met een snelheidsmeter op uw telefoon helpt ook: blijft de motor boven ${h.P.regels.ebike_max_kmh} km/h duwen, koop dan niet. Een opgevoerde fiets kost € ${h.P.regels.boete_opgevoerd} boete.` },
      { q: 'Wat vraag ik de verkoper over de accu?', a: 'Het bouwjaar of de aankoopdatum, het aantal laadcycli als het display dat toont, en of de accu origineel is. Een dealer kan de resterende capaciteit meten met een tester, schrijft Bosch. Een accu met minder dan ongeveer driekwart van zijn oorspronkelijke capaciteit merkt u duidelijk aan het bereik.' },
      { q: 'Is een tweedehands e-bike met fietsenmakergarantie het meerprijs waard?', a: 'Bij een dealer betaalt u meestal meer dan bij een particulier, maar u krijgt vaak een controlebeurt en enkele maanden garantie. Omdat de accu het duurste onderdeel is, loont dat vooral bij fietsen van drie jaar en ouder. Vraag wat de garantie op de accu precies dekt.' },
    ],
    body: (h) => `
<h2>Elektrische fiets tweedehands: waarde per leeftijd</h2>
<p>De tabel past de ANWB-afschrijving toe. Voor een fiets ouder dan drie jaar staat de waarde na drie jaar: een bovengrens, geen schatting van de echte prijs.</p>
${h.table(['Nieuwprijs', 'Na 1 jaar', 'Na 2 jaar', 'Na 3 jaar'], [2000, 3000, 4500].map((p) => [h.eur(p), h.eur(h.M.waardeNa(p, 1)), h.eur(h.M.waardeNa(p, 2)), h.eur(h.M.waardeNa(p, 3))]), 'Waarde na afschrijving volgens de ANWB')}
<h2>Vijf dingen om te controleren</h2>
<ol><li>De aankoopbon of een factuur: daarop staan bouwjaar, accu en de nieuwprijs.</li><li>Het framenummer: vergelijk het met de bon en controleer het bij de politie op gestolen fietsen.</li><li>De accu: laat de capaciteit meten of vraag een recente meting.</li><li>Slijtage: ketting, tandwielen, remmen en banden kosten samen al snel meer dan honderd euro.</li><li>De snelheid: de motor moet stoppen bij ${h.P.regels.ebike_max_kmh} km/h.</li></ol>
<p>Twijfelt u over de categorie van de fiets, bijvoorbeeld bij een fatbike of een fiets met gashendel, gebruik dan ${h.a('elektrische-fiets-regels', 'de categoriecheck')}. Hoe lang een accu meegaat en wat laden kost, staat op ${h.a('elektrische-fiets-accu', 'de accupagina')}.</p>`,
  },
  en: {
    slug: 'used-e-bike', nav: 'Used e-bike: price and battery', menu: 'Buying used', card: 'Is the asking price fair, and how old is the battery?',
    title: 'Used e-bike Netherlands 2026: asking price and battery',
    description: 'Buying a used e-bike in the Netherlands in 2026: compare the asking price with the depreciated value, estimate the battery’s remaining life and what to check.',
    h1: 'Used e-bike in the Netherlands: is the asking price fair?',
    intro: 'A used e-bike saves money if the battery holds up. Enter the new price, the age and the asking price. You see how the asking price compares with the value and whether a new battery is due soon.',
    resume: (h) => `A second-hand e-bike is cheaper, but the battery decides whether it stays that way. According to the ANWB, an electric bike loses ${K(h).afschrijving_pct[0]}% of its value in the first year and ${K(h).afschrijving_pct[1]}% in the second and third. A three-year-old bike is then worth about ${h.pct(h.M.waardeNa(100, 3), 0)} of its new price. After that the ANWB gives no figure. A battery lasts ${K(h).accu_jaren_min} to ${K(h).accu_jaren_max} years with good care and costs ${h.eur(K(h).accu_vervangen_min)} to ${h.eur(K(h).accu_vervangen_max)} to replace. On a bike of five years or older, that replacement belongs in your sum: take it off the asking price. Ask for the receipt, have a dealer measure the battery’s capacity and check that the bike has not been tuned: a tuned bike may not use Dutch roads. <!--ex-->A ${h.eur(X(h).prijs)} bike that is ${X(h).leeftijd_occasion} years old is worth ${h.eur(ex(h).waarde)} by the depreciation; an asking price of ${h.eur(X(h).vraag)} is ${h.eur(Math.abs(ex(h).verschil))} ${ex(h).verschil >= 0 ? 'above' : 'below'} that.<!--/ex-->`,
    faqs: (h) => [
      { q: 'How can I tell whether a used e-bike has been tuned?', a: `Set the display to the highest mode and check that it shows a ${h.P.regels.ebike_max_kmh} km/h limit, as the manual says. Ask about extra boxes near the motor or speed sensor. A test ride with a speed app on your phone also helps: if the motor keeps pushing above ${h.P.regels.ebike_max_kmh} km/h, do not buy. A tuned bike carries a €${h.P.regels.boete_opgevoerd} fine.` },
      { q: 'What should I ask the seller about the battery?', a: 'The production year or purchase date, the number of charge cycles if the display shows it, and whether the battery is original. A dealer can measure the remaining capacity with a tester, Bosch writes. A battery below roughly three quarters of its original capacity is clearly noticeable in the range.' },
      { q: 'Is a used e-bike with a shop warranty worth the extra?', a: 'A dealer usually charges more than a private seller, but often includes a service and a few months of warranty. Because the battery is the most expensive part, that pays off mainly on bikes of three years and older. Ask exactly what the battery warranty covers.' },
    ],
    body: (h) => `
<h2>Used e-bike: value by age, for three new prices</h2>
<p>The table applies the ANWB depreciation. For a bike older than three years, the value after three years is shown: an upper limit, not an estimate of the real price.</p>
${h.table(['New price', 'After 1 year', 'After 2 years', 'After 3 years'], [2000, 3000, 4500].map((p) => [h.eur(p), h.eur(h.M.waardeNa(p, 1)), h.eur(h.M.waardeNa(p, 2)), h.eur(h.M.waardeNa(p, 3))]), 'Value after ANWB depreciation')}
<h2>Five things to check</h2>
<ol><li>The receipt or an invoice: it shows the year, the battery and the new price.</li><li>The frame number: compare it with the receipt and check it against the Dutch police register of stolen bikes.</li><li>The battery: have its capacity measured or ask for a recent reading.</li><li>Wear: chain, sprockets, brakes and tyres easily add up to more than a hundred euros.</li><li>The speed: the motor must cut out at ${h.P.regels.ebike_max_kmh} km/h.</li></ol>
<p>Unsure about the bike’s category, for instance a fat bike or one with a throttle? Use ${h.a('elektrische-fiets-regels', 'the category check')}. How long a battery lasts and what charging costs is on ${h.a('elektrische-fiets-accu', 'the battery page')}.</p>`,
  },
});
