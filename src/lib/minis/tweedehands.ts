/** Occasion : prix demandé face à la valeur selon la décote ANWB, et l'âge de l'accu. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { tweedehands } from '../engine/fiets';
import { T, X, eur, num, ecart, fPrijs, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Is de vraagprijs van deze tweedehands e-bike redelijk?', 'Is the asking price of this used e-bike fair?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: nieuwprijs ${eur(v.prijs, l)}, ${num(v.leeftijd, l)} jaar oud, vraagprijs ${eur(v.vraag, l)}`, `Example: new price ${eur(v.prijs, l)}, ${num(v.leeftijd, l)} years old, asking ${eur(v.vraag, l)}`),
  memeEnsuite: 'Que le prix soit haut ou bas, l’étape suivante est la même : faire tester l’accu.',
  ensuite: { texte: T(l, 'Laat de accu testen bij een dealer (capaciteitstest) en vraag de aankoopbon: daarop staan bouwjaar en accu.', 'Have the battery tested at a dealer (capacity test) and ask for the receipt: it shows the year and the battery.') },
  inputs: [fPrijs(l, 'Nieuwprijs van dit model', 'New price of this model'), { id: 'leeftijd', label: T(l, 'Leeftijd van de fiets', 'Age of the bike'), def: X.leeftijd_occasion, unit: T(l, 'jaar', 'years'), max: 30 }, { id: 'vraag', label: T(l, 'Vraagprijs', 'Asking price'), def: X.vraag, unit: '€', max: 30000 }],
  run: (v) => {
    const r = tweedehands({ nieuwprijs: v.prijs, leeftijd: v.leeftijd, vraagprijs: v.vraag });
    return {
      head: [T(l, 'Vraagprijs tegenover de waarde', 'Asking price against the value'), ecart(r.verschil, l)],
      rows: [[T(l, 'Waarde volgens de afschrijving', 'Value from depreciation'), eur(r.waarde, l)], [T(l, 'Accu: jaren tot de ondergrens van de levensduur', 'Battery: years to the low end of its life'), r.accuJarenOver ? T(l, `${num(r.accuJarenOver, l)} jaar`, `${num(r.accuJarenOver, l)} years`) : T(l, 'nu al: reken op een nieuwe accu', 'already: plan for a new battery')]],
      alert: r.buitenBron ? T(l, 'Ouder dan 3 jaar: de ANWB geeft geen afschrijving meer; de echte waarde ligt waarschijnlijk lager.', 'Older than 3 years: the ANWB gives no further depreciation; the real value is probably lower.') : r.accuJarenOver ? undefined : T(l, `Nieuwe accu: ${eur(P.kosten.accu_vervangen_min, l)} tot ${eur(P.kosten.accu_vervangen_max, l)} (ANWB). Trek dat van de vraagprijs af.`, `New battery: ${eur(P.kosten.accu_vervangen_min, l)} to ${eur(P.kosten.accu_vervangen_max, l)} (ANWB). Take it off the asking price.`),
      note: T(l, `ANWB: ${P.kosten.afschrijving_pct.join(', ')}% waardeverlies in jaar 1 tot 3; accu ${P.kosten.accu_jaren_min} tot ${P.kosten.accu_jaren_max} jaar. Plus = vraagprijs boven de waarde.`, `ANWB: ${P.kosten.afschrijving_pct.join(', ')}% loss of value in years 1 to 3; battery ${P.kosten.accu_jaren_min} to ${P.kosten.accu_jaren_max} years. Plus = asking price above the value.`),
    };
  },
});
