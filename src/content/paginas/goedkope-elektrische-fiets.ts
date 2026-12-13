import { definePage } from '../../lib/guide-types';
import { REEKS, nu } from '../../lib/merken';
const L = REEKS.filter((r) => !r.weg && nu(r) <= 2500).sort((a, b) => nu(a) - nu(b));
const gewoon = [...L].filter((r) => !r.actie).sort((a, b) => a.prijs - b.prijs)[0];
export default definePage({
  id: 'goedkope-elektrische-fiets', group: 'kiezen', order: 3, galerie: (m) => m.prijs <= 2500, reeks: (r) => !r.weg && nu(r) <= 2500 && (r.merk !== 'Tenways' || ['CGO600', 'CGO800S', 'CGO Compact', 'AGO X'].includes(r.naam)), related: ['elektrische-fiets-tweedehands', 'fiets-van-de-zaak', 'duel-tenways-cgo600-pro-engwe-n1-pro'], sources: ['mStella', 'mCortina', 'mGazelle', 'mTenways', 'anwbKopen', 'rvoRegels'],
  nl: {
    slug: 'goedkope-elektrische-fiets', nav: 'Goedkope elektrische fiets', menu: 'Goedkoop, tot € 2.500', card: 'Onder € 1.500, € 2.000 en € 2.500: wat u wel en niet krijgt.',
    title: 'Goedkope elektrische fiets 2026: wat krijgt u tot € 2.500?',
    description: 'Goedkope elektrische fiets in 2026: modellen onder € 1.500, € 2.000 en € 2.500 met foto en prijs, waar op bespaard is en wanneer goedkoop toch duur uitpakt.',
    h1: 'Goedkope elektrische fiets: de beste keuzes tot € 2.500',
    intro: 'Een goedkope elektrische fiets hoeft geen miskoop te zijn, als u weet waarop bespaard is. Hieronder staat alles wat wij tot dit bedrag vonden.',
    resume: (h) => `Een goedkope elektrische fiets van een bekend merk begint op de leesdatum rond ${h.eur(nu(L[0]))}, en dan nog alleen in de actie. Zonder actie is de ${gewoon.merk} ${gewoon.naam} met ${h.eur(gewoon.prijs)} de laagste gewone prijs van de merken die wij lazen. Onder de vijftienhonderd euro koopt u vooral via internet, van merken zonder veel werkplaatsen in Nederland. Tussen de vijftienhonderd en tweeduizend zitten lichte stadsfietsen met een kleine accu, en afgeprijsde modellen van Stella. Rond de tweeduizend euro krijgt u bij Cortina een gewone Nederlandse stadsfiets met dealer, en vanaf ${h.eur(2399)} ook bij Gazelle. Waar wordt op bespaard? Meestal op de accu, het aantal versnellingen en de motor in het wiel in plaats van bij de trapas. Voor ritten tot een kilometer of acht over vlakke wegen mist u daar weinig van. Rijdt u verder of in de heuvels, dan is een goede tweedehands of een fiets via uw werkgever vaak verstandiger dan een nieuwe van hetzelfde bedrag.`,
    faqs: (h) => [
      { q: 'Wat is een goede goedkope elektrische fiets?', a: 'Een die bij 25 km/h stopt, een uitneembare accu heeft en in uw buurt gerepareerd kan worden. Dat laatste wordt het vaakst vergeten. Een fiets van duizend euro waar niemand aan wil werken, is na één storing afgeschreven. Vraag daarom uw eigen fietsenmaker welke merken hij aanneemt, voordat u op de knop drukt.' },
      { q: 'Bestaat er een elektrische fiets onder de 1.000 euro?', a: `Nieuw wel, maar niet bij de merken die wij volgen: daar was ${h.eur(nu(L[0]))} de laagste prijs. Onder de duizend euro gaat het meestal om fietsen zonder Nederlandse dealer en met een kleine accu, of om fatbikes die harder gaan dan mag. Kijk voor dat bedrag liever naar een tweedehands merkfiets met een accu die nog getest kan worden.` },
      { q: 'Hoeveel kost een nieuwe accu als de oude op is?', a: `De ANWB noemt ${h.eur(h.P.kosten.accu_vervangen_min)} tot ${h.eur(h.P.kosten.accu_vervangen_max)} en rekent op ${h.P.kosten.accu_jaren_min} tot ${h.P.kosten.accu_jaren_max} jaar. Bij een goedkope fiets is dat al snel een derde van de aankoopprijs. Vraag dus bij de koop of de accu los verkrijgbaar is en tot wanneer. Is het antwoord vaag, reken dan op een fiets voor zes jaar en niet langer.` },
    ],
    body: (h) => `
<h2>Goedkope elektrische fiets: wat u per prijsklasse krijgt</h2>
${h.table(['Budget', 'Wat u krijgt', 'Waar u op inlevert'], [['Tot € 1.500', 'Vouw- of stadsfiets via internet, of een oud model in de uitverkoop', 'Werkplaats in de buurt, garantie afhandelen'], ['€ 1.500 tot € 2.000', 'Lichte stadsfiets met riem, of een afgeprijsde Stella', 'Versnellingen, drager, bereik'], ['€ 2.000 tot € 2.500', 'Stadsfiets van Cortina of Gazelle met dealer', 'Grote accu, sterke motor']], 'Indeling door ons, op basis van de prijzen die wij op 13 december 2026 lazen')}
<h2>Een actie beoordelen</h2>
<p>Kijk nooit naar het percentage korting. Kijk naar de motor, de grootte van de accu en de garantie, en zoek een andere fiets met dezelfde drie. Is die zonder actie even duur, dan is de korting decoratie. Eind december en januari zijn goede maanden: winkels ruimen dan het oude modeljaar op. Vraag bij een model van vorig jaar sinds wanneer de accu in de winkel staat, want een accu veroudert ook op de plank.</p>
<h2>Goedkoper uit zonder een goedkope fiets</h2>
<p>Via ${h.a('fiets-van-de-zaak', 'een fiets van de zaak')} betaalt u voor een fiets van ${h.eur(2500)} ongeveer ${h.eur(h.M.bijtelling({ prijs: 2500, loon: h.P.exemple.valeurs.loon, eigenBijdrageJaar: 0, jaar: '2026' }).perMaand, 2)} belasting per maand, als uw werkgever de rest betaalt. Een andere weg is ${h.a('elektrische-fiets-tweedehands', 'tweedehands')}: na twee jaar is er volgens de ANWB ongeveer ${h.num(100 - h.M.waardeNa(100, 2), 0)}% van de nieuwprijs af. Let daarbij op de accu en op een aankoopbewijs. Betalen in termijnen maakt een fiets nooit goedkoper, zie ${h.a('elektrische-fiets-op-afbetaling', 'wat afbetaling kost')}.</p>
<h2>Wat u altijd nog bijkoopt</h2>
<p>Een goed slot, soms een drager, soms verlichting. Tel daar honderd tot tweehonderd euro voor. Bij lichte stadsfietsen zit vaak geen drager; bij de foto’s hierboven ziet u dat meteen.</p>`,
  },
});
