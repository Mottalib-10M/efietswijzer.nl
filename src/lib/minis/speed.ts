/** Speed pedelec : temps gagné sur le trajet domicile-travail, aux vitesses maximales autorisées. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { reistijd } from '../engine/fiets';
import { T, X, num, min, type L } from './_kit';
const R = P.regels;
export default (l: L): MiniSpec => ({
  title: T(l, 'Hoeveel tijd wint u met een speed pedelec?', 'How much time does a speed pedelec save you?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: ${num(v.afstand, l)} km enkele reis, ${num(v.binnen, l)}% binnen de bebouwde kom`, `Example: ${num(v.afstand, l)} km one way, ${num(v.binnen, l)}% in built-up areas`),
  memeEnsuite: 'Le temps gagné appelle la même étape : vérifier les obligations (plaque, permis, assurance).',
  ensuite: { texte: T(l, 'Een speed pedelec vraagt kenteken, AM-rijbewijs, helm en WA-verzekering.', 'A speed pedelec needs a plate, an AM licence, a helmet and insurance.'), lien: T(l, ['Is mijn fiets een speed pedelec?', '/nl/elektrische-fiets-regels/'], ['Is my bike a speed pedelec?', '/en/e-bike-rules/']) as [string, string] },
  lignesLibres: 'Durées de trajet en minutes : pas de montant.',
  inputs: [{ id: 'afstand', label: T(l, 'Afstand woon-werk, enkele reis', 'Commute distance, one way'), def: X.afstand, unit: 'km', max: 200, decimals: 1, remember: 'efw-afstand' },
    { id: 'binnen', label: T(l, 'Deel binnen de bebouwde kom', 'Share in built-up areas'), def: X.binnen, unit: '%', max: 100 }],
  run: (v) => {
    const r = reistijd(v.afstand, v.binnen);
    return {
      head: [T(l, 'Tijdwinst per dag, heen en terug', 'Time saved a day, there and back'), min(r.winstMin * 2, l)],
      rows: [[T(l, `Speed pedelec op het fietspad (${R.speed_kmh_fietspad_binnen}/${R.speed_kmh_fietspad_buiten} km/h)`, `Speed pedelec on the path (${R.speed_kmh_fietspad_binnen}/${R.speed_kmh_fietspad_buiten} km/h)`), min(r.speedMin, l)], [T(l, `E-bike (${R.ebike_max_kmh} km/h)`, `E-bike (${R.ebike_max_kmh} km/h)`), min(r.ebikeMin, l)]],
      alert: T(l, 'Theoretisch minimum: steeds de hoogste toegestane snelheid, zonder stoplichten, wind of kruisingen.', 'Theoretical minimum: always at the top legal speed, no lights, wind or junctions.'),
      note: T(l, `Maximumsnelheden speed pedelec op het fiets/bromfietspad: ${R.speed_kmh_fietspad_binnen} km/h binnen en ${R.speed_kmh_fietspad_buiten} km/h buiten de bebouwde kom (Rijksoverheid). E-bike: ondersteuning tot ${R.ebike_max_kmh} km/h.`, `Speed pedelec limits on cycle/moped paths: ${R.speed_kmh_fietspad_binnen} km/h in and ${R.speed_kmh_fietspad_buiten} km/h outside built-up areas (Dutch government). E-bike: assistance up to ${R.ebike_max_kmh} km/h.`),
    };
  },
});
