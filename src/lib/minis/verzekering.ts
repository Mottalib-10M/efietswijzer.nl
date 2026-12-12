/** Assurance : la prime comparée à la valeur du vélo, année par année (décote ANWB). */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { verzekering } from '../engine/fiets';
import { T, X, eur, num, fPrijs, fVerzekering, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Is een e-bikeverzekering het waard?', 'Is e-bike insurance worth it?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: fiets van ${eur(v.prijs, l)}, premie ${eur(v.verz, l)} per maand, ${num(v.polisjaar, l)}e jaar`, `Example: ${eur(v.prijs, l)} bike, premium ${eur(v.verz, l)} a month, year ${num(v.polisjaar, l)}`),
  memeEnsuite: 'Le rapport prime/valeur mène à la même étape : lire la clause valeur à neuf ou valeur actuelle.',
  ensuite: { texte: T(l, 'Kijk in de polis of u bij diefstal de nieuwwaarde of de dagwaarde krijgt, en hoe lang.', 'Check whether the policy pays the new value or the current value after theft, and for how long.') },
  inputs: [fPrijs(l), { ...fVerzekering(l, false) }, { id: 'polisjaar', label: T(l, 'Welk jaar na aankoop?', 'Which year after purchase?'), def: X.polisjaar, unit: T(l, 'jaar', 'year'), max: 4, help: T(l, '1 tot 4: na het derde jaar geeft de ANWB geen afschrijving meer.', '1 to 4: the ANWB gives no depreciation after year three.') }],
  run: (v) => {
    const r = verzekering({ prijs: v.prijs, premieMaand: v.verz, jaar: v.polisjaar });
    return {
      head: [T(l, 'Premie per jaar, als deel van de waarde', 'Premium a year, as a share of the value'), `${num(r.aandeel * 100, l, 1)}%`],
      rows: [[T(l, 'Premie per jaar', 'Premium a year'), eur(r.premie, l)], [T(l, 'Waarde van de fiets aan het begin van dat jaar', 'Value of the bike at the start of that year'), eur(r.waarde, l)]],
      note: T(l, `Waarde volgens de ANWB-afschrijving (${P.kosten.afschrijving_pct.join(', ')}% in jaar 1 tot 3). Ter vergelijking noemt de ANWB ongeveer ${eur(P.kosten.verzekering_jaar, l)} per jaar aan verzekering.`, `Value from the ANWB depreciation (${P.kosten.afschrijving_pct.join(', ')}% in years 1 to 3). For comparison, the ANWB mentions about ${eur(P.kosten.verzekering_jaar, l)} a year for insurance.`),
    };
  },
});
