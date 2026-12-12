/** Accueil : ce que coûte une e-bike par an et par kilomètre (décote ANWB, courant CBS, accu de réserve). */
import type { MiniSpec } from '../mini-types';
import { P, PRIJZEN } from '../engine/params';
import { kostenJaar, mediaanWhKm, waardeNa } from '../engine/fiets';
import { T, eur, fPrijs, fKm, fVerzekering, fOnderhoud, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost een elektrische fiets u per jaar?', 'What does an electric bike cost you a year?'),
  cta: T(l, 'Vergelijk modellen', 'Compare models'),
  exemple: P.exemple.description[l],
  memeEnsuite: 'Quel que soit le coût trouvé, l’étape suivante est la même : choisir un modèle dans sa catégorie.',
  ensuite: { texte: T(l, 'Kies daarna een fiets die bij uw ritten past: stad, woon-werk, kinderen of trein.', 'Then pick a bike that suits your trips: town, commuting, children or train.'), lien: T(l, ['Welke e-bike past bij mij?', '/nl/beste-elektrische-fiets/'], ['Which e-bike suits me?', '/en/best-electric-bike/']) as [string, string] },
  inputs: [fPrijs(l), fKm(l), fVerzekering(l), fOnderhoud(l)],
  run: (v) => {
    const k = kostenJaar({ prijs: v.prijs, km: v.km, whkm: mediaanWhKm(), onderhoud: v.onderhoud, verzekeringMaand: v.verz });
    const zak = k.stroom + k.accu + k.verzekering + k.onderhoud;
    return {
      head: [T(l, 'Kosten per jaar, de eerste drie jaar', 'Cost a year, first three years'), eur(k.totaal, l)],
      // Testeurs du 2026-12-12 : le waardeverlies n'est pas une dépense de l'année ; on sépare ce qui sort de la poche.
      alert: T(l, `${eur(k.totaal, l)} = ${eur(zak, l)} uit eigen zak (stroom, accu, verzekering, onderhoud) + ${eur(k.afschrijving, l)} waardeverlies: wat de fiets elk jaar minder waard wordt. Na drie jaar is hij nog ± ${eur(waardeNa(v.prijs, 3), l)} waard.`, `${eur(k.totaal, l)} = ${eur(zak, l)} out of pocket (electricity, battery, insurance, maintenance) + ${eur(k.afschrijving, l)} loss of value: what the bike loses in value each year. After three years it is still worth about ${eur(waardeNa(v.prijs, 3), l)}.`),
      rows: [
        [T(l, 'Uit eigen zak per jaar: stroom, accu, verzekering, onderhoud', 'Out of pocket a year: electricity, battery, insurance, maintenance'), eur(zak, l)],
        [T(l, 'Waardeverlies per jaar (de aankoop, verdeeld)', 'Loss of value a year (the purchase, spread)'), eur(k.afschrijving, l)],
        [T(l, 'Per maand, alles samen', 'A month, everything together'), eur(k.perMaand, l)],
      ],
      details: [
        [T(l, 'Stroom per jaar', 'Electricity a year'), eur(k.stroom, l)],
        [T(l, 'Opzij voor een nieuwe accu, per jaar', 'Set aside for a new battery, a year'), eur(k.accu, l)],
        [T(l, 'Verzekering en onderhoud per jaar', 'Insurance and maintenance a year'), eur(k.verzekering + k.onderhoud, l)],
        [T(l, 'Per kilometer', 'Per kilometre'), k.perKm === null ? T(l, 'geen kilometers ingevuld', 'no kilometres entered') : eur(k.perKm, l, 2)],
      ],
      note: T(l, 'Schatting. Na drie jaar daalt het: dan betaalt u vooral verzekering, onderhoud en de accu.', 'An estimate. After three years it drops: you then mainly pay insurance, maintenance and the battery.'),
      sources: T(l, `Waardeverlies volgens de ANWB: ${P.kosten.afschrijving_pct.join(', ')}% in jaar 1, 2 en 3. Stroom kost ongeveer ${eur(mediaanWhKm() * 100 / 1000 * PRIJZEN.stroom.per_kwh, l, 2)} per 100 km (CBS-prijs). Nieuwe accu: ${eur(P.kosten.accu_vervangen_min, l)} tot ${eur(P.kosten.accu_vervangen_max, l)} na ${P.kosten.accu_jaren_min} tot ${P.kosten.accu_jaren_max} jaar (ANWB).`, `Loss of value as the ANWB gives it: ${P.kosten.afschrijving_pct.join(', ')}% in years 1, 2 and 3. Electricity costs about ${eur(mediaanWhKm() * 100 / 1000 * PRIJZEN.stroom.per_kwh, l, 2)} per 100 km (CBS price). New battery: ${eur(P.kosten.accu_vervangen_min, l)} to ${eur(P.kosten.accu_vervangen_max, l)} after ${P.kosten.accu_jaren_min} to ${P.kosten.accu_jaren_max} years (ANWB).`),
    };
  },
});
