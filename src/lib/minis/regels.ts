/** Quelle catégorie pour mon vélo électrique ? e-bike, speed pedelec ou cyclomoteur. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { categorie } from '../engine/fiets';
import { T, datum, X, num, type L } from './_kit';
const R = P.regels;
export default (l: L): MiniSpec => ({
  title: T(l, 'Is uw fiets een e-bike, een speed pedelec of een bromfiets?', 'Is your bike an e-bike, a speed pedelec or a moped?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: ondersteuning tot ${num(v.kmh, l)} km/h, motor van ${num(v.watt, l)} W`, `Example: assistance up to ${num(v.kmh, l)} km/h, ${num(v.watt, l)} W motor`),
  memeEnsuite: 'Quelle que soit la catégorie, l’étape suivante est la même : vérifier la plaque du fabricant.',
  ensuite: { texte: T(l, 'Vermogen en snelheid staan op het typeplaatje (meestal bij de trapas) en in de handleiding.', 'Power and speed are on the type plate (usually near the bottom bracket) and in the manual.') },
  lignesLibres: 'Catégorie juridique et obligations : pas de montant.',
  inputs: [{ id: 'kmh', label: T(l, 'Trapondersteuning tot', 'Pedal assistance up to'), def: X.kmh, unit: 'km/h', max: 100, decisif: true },
    { id: 'watt', label: T(l, 'Nominaal vermogen van de motor', 'Rated motor power'), help: T(l, 'Het continue vermogen op het typeplaatje, niet het piekvermogen uit de reclame.', 'The continuous rating on the type plate, not the peak power in adverts.'), def: X.watt, unit: 'W', max: 10000, decisif: true },
    { id: 'gas', label: T(l, 'Gashendel die zonder trappen rijdt', 'Throttle that rides without pedalling'), def: 1, decisif: true, options: [{ value: '1', label: T(l, 'Nee, of alleen tot 6 km/h', 'No, or only up to 6 km/h') }, { value: '2', label: T(l, 'Ja, sneller dan 6 km/h', 'Yes, faster than 6 km/h') }] }],
  run: (v) => {
    const s = categorie({ ondersteuningKmh: v.kmh, watt: v.watt, gashendelKmh: v.gas === 2 ? 25 : 0 });
    if (s === 'ebike') return { verdict: true, reponse: T(l, 'Gewone elektrische fiets', 'Ordinary electric bike'), ton: 'favorable',
      head: [T(l, 'Wat u nodig hebt', 'What you need'), T(l, 'geen rijbewijs, kenteken of verzekering', 'no licence, plate or insurance')],
      rows: [[T(l, 'Waar', 'Where'), T(l, 'fietspad en fiets/bromfietspad', 'cycle path and cycle/moped path')], [T(l, 'Helm', 'Helmet'), T(l, `aangeraden; onder ${R.helm_plicht_tot} jaar verplicht vanaf 1 september 2027 (voorstel)`, `advised; compulsory under ${R.helm_plicht_tot} from 1 September 2027 (proposal)`)]],
      note: T(l, `Rijksoverheid, gelezen op ${datum(P.retrieved_at, l)}.`, `Dutch government, read on ${datum(P.retrieved_at, l)}.`) };
    if (s === 'speed') return { verdict: true, reponse: T(l, 'Speed pedelec: geldt als bromfiets', 'Speed pedelec: counts as a moped'), ton: 'attention',
      head: [T(l, 'Wat u nodig hebt', 'What you need'), T(l, `gele kentekenplaat, AM-rijbewijs, ${R.speed_min_leeftijd} jaar`, `yellow plate, AM licence, age ${R.speed_min_leeftijd}`)],
      rows: [[T(l, 'Verzekering', 'Insurance'), T(l, 'WA-verzekering verplicht', 'third-party insurance compulsory')], [T(l, 'Helm', 'Helmet'), T(l, 'bromfietshelm of speed-pedelec-helm (NTA 8776)', 'moped helmet or speed pedelec helmet (NTA 8776)')], [T(l, 'Maximumsnelheid', 'Speed limits'), T(l, `rijbaan ${R.speed_kmh_rijbaan}, fietspad buiten de kom ${R.speed_kmh_fietspad_buiten}, binnen ${R.speed_kmh_fietspad_binnen} km/h`, `road ${R.speed_kmh_rijbaan}, path outside town ${R.speed_kmh_fietspad_buiten}, in town ${R.speed_kmh_fietspad_binnen} km/h`)]],
      note: T(l, `Rijksoverheid, gelezen op ${datum(P.retrieved_at, l)}. Alleen als de fiets een Europese typegoedkeuring en een kenteken heeft.`, `Dutch government, read on ${datum(P.retrieved_at, l)}. Only if the bike has EU type approval and a number plate.`) };
    return { verdict: true, reponse: T(l, 'Bromfiets of motor: zonder goedkeuring niet de weg op', 'Moped or motorcycle: not road-legal without approval'), ton: 'defavorable',
      head: [T(l, 'Boete zonder kenteken', 'Fine without a plate'), `€ ${R.boete_opgevoerd}`],
      rows: [[T(l, 'Verzekering', 'Insurance'), T(l, 'u bent niet verzekerd: schade aan anderen betaalt u zelf', 'you are uninsured: you pay for damage to others')], [T(l, 'Bij herhaling', 'Repeat offence'), T(l, 'inbeslagname en vernietiging mogelijk', 'seizure and destruction possible')]],
      note: T(l, `Boven ${R.speed_max_kmh} km/h, boven ${num(R.speed_max_w, l)} W of met een gashendel boven ${R.gashendel_max_kmh} km/h. Rijksoverheid, gelezen op ${datum(P.retrieved_at, l)}.`, `Above ${R.speed_max_kmh} km/h, above ${num(R.speed_max_w, l)} W or with a throttle above ${R.gashendel_max_kmh} km/h. Dutch government, read on ${datum(P.retrieved_at, l)}.`) };
  },
});
