/** Accu : autonomie par charge, coût d'une charge et par 100 km (courant CBS). */
import type { MiniSpec } from '../mini-types';
import { P, PRIJZEN } from '../engine/params';
import { accu, mediaanWhKm } from '../engine/fiets';
import { T, eur, num, km, fWh, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Hoe ver komt u op een volle accu, en wat kost laden?', 'How far does a full battery take you, and what does charging cost?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: accu van ${num(v.wh, l)} Wh, ${num(v.verbruik, l, 1)} Wh per km`, `Example: ${num(v.wh, l)} Wh battery, ${num(v.verbruik, l, 1)} Wh per km`),
  memeEnsuite: 'Quelle que soit l’autonomie, l’étape suivante est la même : bien stocker l’accu.',
  ensuite: { texte: T(l, `Bewaar de accu in de winter binnen, tussen ${P.kosten.opslag_min_c} en ${P.kosten.opslag_max_c} °C en ${P.kosten.opslag_lading_min} tot ${P.kosten.opslag_lading_max}% geladen (Bosch).`, `Store the battery indoors in winter, between ${P.kosten.opslag_min_c} and ${P.kosten.opslag_max_c} °C and ${P.kosten.opslag_lading_min} to ${P.kosten.opslag_lading_max}% charged (Bosch).`) },
  inputs: [fWh(l), { id: 'verbruik', label: T(l, 'Verbruik per km', 'Consumption per km'), help: T(l, 'Laag in de stad zonder wind, hoger met tegenwind, in de hoogste stand of met kinderen achterop.', 'Low in town without wind, higher into the wind, in the top mode or with children on board.'), def: Math.round(mediaanWhKm() * 10) / 10, unit: 'Wh/km', max: 100, decimals: 1 }],
  run: (v) => {
    const a = accu(v.wh, v.verbruik);
    return {
      head: [T(l, 'Bereik per volle accu', 'Range per full battery'), km(a.bereik, l)],
      rows: [[T(l, 'Eén volle lading', 'One full charge'), eur(a.laadKosten, l, 2)], [T(l, 'Per 100 km', 'Per 100 km'), eur(a.per100, l, 2)]],
      note: T(l, `Stroom ${eur(PRIJZEN.stroom.per_kwh, l, 2)} per kWh, CBS (${PRIJZEN.maand}). Voorbeeldverbruik: het midden van de modellen op deze site (accu gedeeld door het bereik dat de fabrikant noemt). Laadverlies niet meegerekend.`, `Electricity ${eur(PRIJZEN.stroom.per_kwh, l, 2)} per kWh, CBS (${PRIJZEN.maand}). Example consumption: the median of the models on this site (battery divided by the manufacturer’s range). Charging losses not included.`),
    };
  },
});
