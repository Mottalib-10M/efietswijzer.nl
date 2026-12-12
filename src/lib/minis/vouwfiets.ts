/** Vouwfiets : gratis dans le train NS si plié sous 45 × 86 × 80 cm ; sinon le coût par an d'une Fietskaart Dal. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { vouwGratis } from '../engine/fiets';
import { T, datum, X, eur, num, type L } from './_kit';
const G = P.trein.vouw_max_cm;
export default (l: L): MiniSpec => ({
  title: T(l, 'Mag uw vouwfiets gratis mee in de trein?', 'Can your folding bike ride the train for free?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: gevouwen ${num(v.l1, l)} × ${num(v.l2, l)} × ${num(v.l3, l)} cm, ${num(v.ritten, l)} treinritten per week`, `Example: folded ${num(v.l1, l)} × ${num(v.l2, l)} × ${num(v.l3, l)} cm, ${num(v.ritten, l)} train trips a week`),
  ensuite: { texte: T(l, 'Meet de fiets gevouwen, met pedalen en stuur zoals u hem de trein in neemt.', 'Measure the bike folded, pedals and handlebar as you take it on board.') },
  memeEnsuite: 'Gratuit ou non, l’étape suivante est la même : mesurer le vélo plié tel qu’on le monte dans le train.',
  inputs: [{ id: 'l1', label: T(l, 'Gevouwen: lengte', 'Folded: length'), def: X.vouw[0], unit: 'cm', max: 300 }, { id: 'l2', label: T(l, 'Gevouwen: hoogte', 'Folded: height'), def: X.vouw[1], unit: 'cm', max: 300 }, { id: 'l3', label: T(l, 'Gevouwen: breedte', 'Folded: width'), def: X.vouw[2], unit: 'cm', max: 300 },
    { id: 'ritten', label: T(l, 'Treinritten met de fiets per week', 'Train trips with the bike a week'), def: X.ritten, max: 50, avance: true }],
  run: (v) => {
    const gratis = vouwGratis([v.l1, v.l2, v.l3]);
    const jaar = v.ritten * 46 * P.trein.fietskaart_dal;
    return {
      reponse: gratis ? T(l, 'Ja, gratis mee, de hele dag', 'Yes, free, all day') : T(l, 'Nee, te groot: Fietskaart Dal nodig', 'No, too large: off-peak bike ticket needed'),
      ton: gratis ? 'favorable' : 'defavorable', verdict: true,
      head: [T(l, 'Grens van NS, gevouwen (volgorde maakt niet uit)', 'NS limit, folded (order does not matter)'), `${G.map((x) => num(x, l)).join(' × ')} cm`],
      rows: gratis ? [[T(l, 'Fietskaart per jaar', 'Bike tickets a year'), eur(0, l)]] : [[T(l, `Fietskaarten per jaar bij ${num(v.ritten, l)} ritten per week`, `Bike tickets a year at ${num(v.ritten, l)} trips a week`), eur(jaar, l)], [T(l, 'Eén Fietskaart Dal', 'One off-peak bike ticket'), eur(P.trein.fietskaart_dal, l, 2)]],
      details: gratis ? undefined : [[T(l, 'Fiets mee op werkdagen', 'Bike allowed on weekdays'), T(l, `voor 6:30, van ${P.trein.dal_ochtend} tot ${P.trein.dal_middag} en na ${P.trein.dal_avond}`, `before 6:30, ${P.trein.dal_ochtend} to ${P.trein.dal_middag} and after ${P.trein.dal_avond}`)]],
      note: T(l, `NS-regel gelezen op ${datum(P.retrieved_at, l)}: een volledig ingeklapte vouwfiets kleiner dan ${G.join(' × ')} cm mag gratis mee. Fietskaarten per jaar: gerekend met ${num(46, l)} werkweken.`, `NS rule read on ${datum(P.retrieved_at, l)}: a fully folded bike smaller than ${G.join(' × ')} cm travels free. Bike tickets a year: based on ${num(46, l)} working weeks.`),
    };
  },
});
