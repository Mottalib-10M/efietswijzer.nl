/** Fatbike : légal comme e-bike ? casque à partir du 1-9-2027, âge minimum annoncé. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { categorie, helm } from '../engine/fiets';
import { T, X, num, datum, fGeboorte, type L } from './_kit';
const R = P.regels;
export default (l: L): MiniSpec => ({
  title: T(l, 'Mag deze fatbike de weg op, en met of zonder helm?', 'Is this fat bike road-legal, and is a helmet needed?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: berijder geboren in ${v.jaar}, ondersteuning tot ${num(v.kmh, l)} km/h, geen gashendel`, `Example: rider born in ${v.jaar}, assistance up to ${num(v.kmh, l)} km/h, no throttle`),
  memeEnsuite: 'Légal ou non, la même vérification suit : lire la plaque et le manuel.',
  ensuite: { texte: T(l, 'Twijfelt u over de snelheid? Kijk op het typeplaatje en in de handleiding, niet in de advertentie.', 'Unsure about the speed? Check the type plate and the manual, not the advert.'), lien: T(l, ['Welke regels gelden voor mijn e-bike?', '/nl/elektrische-fiets-regels/'], ['Which rules apply to my e-bike?', '/en/e-bike-rules/']) as [string, string] },
  lignesLibres: 'Verdict juridique et dates : pas de montant.',
  inputs: [...fGeboorte(l), { id: 'kmh', label: T(l, 'Trapondersteuning tot', 'Pedal assistance up to'), help: T(l, 'Opgevoerd of ‘offroad-stand’ aan? Vul de echte snelheid in.', 'Tuned or ‘off-road mode’ on? Enter the real speed.'), def: X.kmh, unit: 'km/h', max: 80, decisif: true },
    { id: 'gas', label: T(l, 'Gashendel die zonder trappen rijdt', 'Throttle that rides without pedalling'), def: 1, decisif: true, options: [{ value: '1', label: T(l, 'Nee, of alleen tot 6 km/h', 'No, or only up to 6 km/h') }, { value: '2', label: T(l, 'Ja, sneller dan 6 km/h', 'Yes, faster than 6 km/h') }] }],
  run: (v) => {
    const soort = categorie({ ondersteuningKmh: v.kmh, watt: R.ebike_max_w, gashendelKmh: v.gas === 2 ? 25 : 0 });
    const h = helm(v.jaar, v.maand);
    const ok = soort === 'ebike';
    return {
      verdict: true,
      reponse: ok ? T(l, 'Ja, als gewone e-bike', 'Yes, as an ordinary e-bike') : T(l, 'Nee, zo mag hij niet de weg op', 'No, not road-legal like this'),
      ton: ok ? 'favorable' : 'defavorable',
      head: [T(l, 'Helmplicht (voorstel)', 'Helmet rule (proposal)'), h.plichtig ? T(l, `vanaf ${datum(h.vanaf, l)} tot ${datum(h.tot, l)}`, `from ${datum(h.vanaf, l)} to ${datum(h.tot, l)}`) : T(l, 'niet voor deze berijder', 'not for this rider')],
      rows: [
        [T(l, 'Leeftijd op 1 september 2027', 'Age on 1 September 2027'), T(l, `${num(h.leeftijdBijStart, l)} jaar`, `${num(h.leeftijdBijStart, l)} years`)],
        [T(l, `Aangekondigde minimumleeftijd fatbike`, 'Announced minimum age for fat bikes'), T(l, `${R.fatbike_min_leeftijd} jaar, nog geen datum`, `${R.fatbike_min_leeftijd}, no date yet`)],
      ],
      alert: ok ? undefined : T(l, `Opgevoerd of met gashendel boven ${R.gashendel_max_kmh} km/h is het een bromfiets of speed pedelec zonder kenteken: boete € ${R.boete_opgevoerd}, en u bent niet verzekerd.`, `Tuned or with a throttle above ${R.gashendel_max_kmh} km/h it counts as an unregistered moped or speed pedelec: €${R.boete_opgevoerd} fine, and you are uninsured.`),
      details: [[T(l, 'Grens e-bike', 'E-bike limit'), T(l, `ondersteuning tot ${R.ebike_max_kmh} km/h, motor tot ${R.ebike_max_w} W`, `assistance up to ${R.ebike_max_kmh} km/h, motor up to ${R.ebike_max_w} W`)]],
      note: T(l, `Rijksoverheid, gelezen op ${P.retrieved_at}. Helm tot ${R.helm_plicht_tot} jaar: voorstel, beoogde ingang ${datum(R.helm_start, l)}. Minimumleeftijd ${R.fatbike_min_leeftijd}: aangekondigd op 4 december 2026, nog niet vastgesteld.`, `Dutch government, read on ${P.retrieved_at}. Helmet under ${R.helm_plicht_tot}: proposal, intended start ${datum(R.helm_start, l)}. Minimum age ${R.fatbike_min_leeftijd}: announced on 4 December 2026, not yet adopted.`),
    };
  },
});
