/** Comparer deux modèles : prix, accu, poids, coût par an. */
import type { MiniSpec } from '../mini-types';
import { kostenJaar, modelNr, naam, whPerKm, mediaanWhKm } from '../engine/fiets';
import { T, X, eur, num, ecart, fModel, type L } from './_kit';
import { link } from './_lijst';
export default (l: L): MiniSpec => ({
  title: T(l, 'Twee elektrische fietsen naast elkaar', 'Two electric bikes side by side'),
  cta: '',
  exemple: T(l, 'Kies twee modellen om ze te vergelijken', 'Choose two models to compare them'),
  memeEnsuite: 'Comparaison : l’étape suivante est toujours la fiche du modèle retenu, quel qu’il soit.',
  ensuite: { texte: T(l, 'Open de fiche van het model dat u kiest voor de foto, de motor en de kosten per jaar.', 'Open the page of the model you pick for the photo, the motor and the yearly cost.') },
  lignesLibres: 'Comparaison de caractéristiques : chaque ligne met deux valeurs côte à côte, pas un montant payé.',
  inputs: [{ ...fModel(l), id: 'a', label: T(l, 'Eerste model', 'First model'), remember: 'efw-model' }, { ...fModel(l), id: 'b', label: T(l, 'Tweede model', 'Second model'), remember: undefined }],
  run: (v) => {
    if (!v.a || !v.b) return { head: ['', ''], rows: [], vide: true };
    const a = modelNr(v.a), b = modelNr(v.b);
    const k = (m: typeof a) => kostenJaar({ prijs: m.prijs, km: X.km, whkm: whPerKm(m) ?? mediaanWhKm(), onderhoud: X.onderhoud, verzekeringMaand: X.verzekering }).totaal;
    const d = k(b) - k(a);
    const wh = (m: typeof a) => (m.wh.length ? `${num(m.wh[m.wh.length - 1], l)} Wh` : '–');
    const g = (m: typeof a) => (m.gewicht ? `${num(m.gewicht, l, m.gewicht % 1 ? 1 : 0)} kg` : '–');
    return {
      head: [T(l, `Kosten per jaar: ${naam(b)} tegenover ${naam(a)}`, `Cost a year: ${naam(b)} against ${naam(a)}`), ecart(d, l)],
      rows: [
        [T(l, 'Adviesprijs vanaf', 'Price from'), `${eur(a.prijs, l)} / ${eur(b.prijs, l)}`],
        [T(l, 'Grootste accu', 'Largest battery'), `${wh(a)} / ${wh(b)}`],
        [T(l, 'Gewicht', 'Weight'), `${g(a)} / ${g(b)}`],
      ],
      details: [[T(l, 'Motor', 'Motor'), `${a.motor || '–'} / ${b.motor || '–'}`], [T(l, 'Ondersteuning tot', 'Assistance up to'), `${a.kmh} / ${b.kmh} km/h`], [T(l, 'Versnellingen', 'Gears'), `${a.versnelling} / ${b.versnelling}`]],
      go: link(b, l),
      note: T(l, `Kosten per jaar met ${num(X.km, l)} km, ${eur(X.verzekering, l)} verzekering per maand en ${eur(X.onderhoud, l)} onderhoud: waardeverlies, stroom en accu. Eerste getal: ${naam(a)}.`, `Yearly cost at ${num(X.km, l)} km, ${eur(X.verzekering, l)} insurance a month and ${eur(X.onderhoud, l)} maintenance: loss of value, electricity and battery. First figure: ${naam(a)}.`),
    };
  },
});
