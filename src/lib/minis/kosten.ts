/** Accueil : ce que coûte une e-bike par an et par kilomètre (décote ANWB, courant CBS, accu de réserve). */
import type { MiniSpec } from '../mini-types';
import { P, PRIJZEN } from '../engine/params';
import { kostenJaar, mediaanWhKm, accuReserveJaar } from '../engine/fiets';
import { T, eur, num, fPrijs, fKm, fVerzekering, fOnderhoud, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost een elektrische fiets u per jaar?', 'What does an electric bike cost you a year?'),
  cta: T(l, 'Vergelijk modellen', 'Compare models'),
  exemple: P.exemple.description[l],
  memeEnsuite: 'Quel que soit le coût trouvé, l’étape suivante est la même : choisir un modèle dans sa catégorie.',
  ensuite: { texte: T(l, 'Kies daarna een fiets die bij uw ritten past: stad, woon-werk, kinderen of trein.', 'Then pick a bike that suits your trips: town, commuting, children or train.'), lien: T(l, ['Welke e-bike past bij mij?', '/nl/beste-elektrische-fiets/'], ['Which e-bike suits me?', '/en/best-electric-bike/']) as [string, string] },
  inputs: [fPrijs(l), fKm(l), fVerzekering(l), fOnderhoud(l)],
  run: (v) => {
    const k = kostenJaar({ prijs: v.prijs, km: v.km, whkm: mediaanWhKm(), onderhoud: v.onderhoud, verzekeringMaand: v.verz });
    return {
      head: [T(l, 'Kosten per jaar, de eerste drie jaar', 'Cost a year, first three years'), eur(k.totaal, l)],
      rows: [
        [T(l, 'Waardeverlies per jaar', 'Loss of value a year'), eur(k.afschrijving, l)],
        [T(l, 'Verzekering en onderhoud per jaar', 'Insurance and maintenance a year'), eur(k.verzekering + k.onderhoud, l)],
        [T(l, 'Per kilometer', 'Per kilometre'), k.perKm === null ? T(l, 'geen kilometers ingevuld', 'no kilometres entered') : eur(k.perKm, l, 2)],
      ],
      details: [
        [T(l, 'Stroom per jaar', 'Electricity a year'), eur(k.stroom, l)],
        [T(l, 'Opzij voor een nieuwe accu, per jaar', 'Set aside for a new battery, a year'), eur(k.accu, l)],
        [T(l, 'Per maand', 'A month'), eur(k.perMaand, l)],
      ],
      alert: T(l, 'Stroom is de kleinste post: het waardeverlies weegt het zwaarst.', 'Electricity is the smallest item: loss of value weighs most.'),
      note: T(l, `Waardeverlies volgens de ANWB: ${P.kosten.afschrijving_pct.join(', ')}% in jaar 1, 2 en 3. Stroom: ${num(mediaanWhKm(), l, 1)} Wh per km (middelste verbruik van de modellen op deze site) tegen ${eur(PRIJZEN.stroom.per_kwh, l, 2)} per kWh (CBS). Nieuwe accu: ${eur(P.kosten.accu_vervangen_min, l)} tot ${eur(P.kosten.accu_vervangen_max, l)} na ${P.kosten.accu_jaren_min} tot ${P.kosten.accu_jaren_max} jaar (ANWB), dus ${eur(accuReserveJaar(), l)} per jaar. Schatting.`, `Loss of value as the ANWB gives it: ${P.kosten.afschrijving_pct.join(', ')}% in years 1, 2 and 3. Electricity: ${num(mediaanWhKm(), l, 1)} Wh per km (median consumption of the models on this site) at ${eur(PRIJZEN.stroom.per_kwh, l, 2)} per kWh (CBS). New battery: ${eur(P.kosten.accu_vervangen_min, l)} to ${eur(P.kosten.accu_vervangen_max, l)} after ${P.kosten.accu_jaren_min} to ${P.kosten.accu_jaren_max} years (ANWB), so ${eur(accuReserveJaar(), l)} a year. An estimate.`),
    };
  },
});
