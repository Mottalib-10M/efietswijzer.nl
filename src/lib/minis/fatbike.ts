/** Fatbike : légal comme e-bike ? casque à partir du 1-9-2027, âge minimum annoncé. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { categorie, helm } from '../engine/fiets';
import { T, X, num, datum, verjaardag, fGeboorte, type L } from './_kit';
const R = P.regels;
export default (l: L): MiniSpec => ({
  title: T(l, 'Mag deze fatbike de weg op, en met of zonder helm?', 'Is this fat bike road-legal, and is a helmet needed?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: berijder geboren in ${v.jaar}, ondersteuning tot ${num(v.kmh, l)} km/h, geen gashendel`, `Example: rider born in ${v.jaar}, assistance up to ${num(v.kmh, l)} km/h, no throttle`),
  memeEnsuite: 'Légal : lire la plaque et le manuel ; illégal : `out.ensuite` propose la version 25 km/h ou la speed pedelec.',
  ensuite: { texte: T(l, 'Twijfelt u over de snelheid? Kijk op het typeplaatje en in de handleiding, niet in de advertentie.', 'Unsure about the speed? Check the type plate and the manual, not the advert.'), lien: T(l, ['Welke regels gelden voor mijn e-bike?', '/nl/elektrische-fiets-regels/'], ['Which rules apply to my e-bike?', '/en/e-bike-rules/']) as [string, string] },
  lignesLibres: 'Verdict juridique et dates : pas de montant.',
  inputs: [...fGeboorte(l), { id: 'kmh', label: T(l, 'Trapondersteuning tot', 'Pedal assistance up to'), help: T(l, 'Opgevoerd of ‘offroad-stand’ aan? Vul de echte snelheid in.', 'Tuned or ‘off-road mode’ on? Enter the real speed.'), def: X.kmh, unit: 'km/h', max: 80, decisif: true },
    { id: 'gas', label: T(l, 'Gashendel die zonder trappen rijdt', 'Throttle that rides without pedalling'), def: 1, decisif: true, options: [{ value: '1', label: T(l, 'Nee, of alleen tot 6 km/h', 'No, or only up to 6 km/h') }, { value: '2', label: T(l, 'Ja, sneller dan 6 km/h', 'Yes, faster than 6 km/h') }] }],
  run: (v) => {
    const gas = v.gas === 2;
    const soort = categorie({ ondersteuningKmh: v.kmh, watt: R.ebike_max_w, gashendelKmh: gas ? 25 : 0 });
    const h = helm(v.jaar, v.maand);
    const ok = soort === 'ebike';
    const helmRegel = h.plichtig ? T(l, `verplicht van ${datum(h.vanaf, l)} tot ${verjaardag(h.tot, l)}, als het voorstel doorgaat; nu aangeraden`, `required from ${datum(h.vanaf, l)} until ${verjaardag(h.tot, l)} if the proposal goes through; advised now`)
      : T(l, `de helm onder ${R.helm_plicht_tot} (voorstel, ${datum(R.helm_start, l)}) geldt niet voor u: u bent dan ${num(h.leeftijdBijStart, l)}`, `the under-${R.helm_plicht_tot} helmet rule (proposal, ${datum(R.helm_start, l)}) does not apply to you: you will be ${num(h.leeftijdBijStart, l)}`);
    // La raison affichée suit la saisie (testeurs du 2026-12-12) : vitesse trop haute, ou poignée.
    const reden = v.kmh > R.ebike_max_kmh
      ? T(l, `U vulde ${num(v.kmh, l)} km/h in. Boven ${R.ebike_max_kmh} km/h is dit voor de wet geen e-bike maar een speed pedelec of bromfiets: zonder kenteken € ${R.boete_opgevoerd} boete en u bent niet verzekerd.`, `You entered ${num(v.kmh, l)} km/h. Above ${R.ebike_max_kmh} km/h this is not an e-bike in law but a speed pedelec or moped: without a plate, a €${R.boete_opgevoerd} fine and no insurance.`)
      : T(l, `Een gashendel die zonder trappen boven ${R.gashendel_max_kmh} km/h rijdt, maakt er een bromfiets van: zonder kenteken € ${R.boete_opgevoerd} boete en u bent niet verzekerd.`, `A throttle that rides above ${R.gashendel_max_kmh} km/h without pedalling makes it a moped: without a plate, a €${R.boete_opgevoerd} fine and no insurance.`);
    return {
      verdict: true,
      reponse: ok ? T(l, 'Ja, als gewone e-bike', 'Yes, as an ordinary e-bike') : T(l, 'Nee, zo mag hij niet de weg op', 'No, not road-legal like this'),
      ton: ok ? 'favorable' : 'defavorable',
      head: [T(l, 'Grens van een gewone e-bike', 'Limit of an ordinary e-bike'), T(l, `ondersteuning tot ${R.ebike_max_kmh} km/h, motor tot ${R.ebike_max_w} W`, `assistance up to ${R.ebike_max_kmh} km/h, motor up to ${R.ebike_max_w} W`)],
      alert: ok ? undefined : reden,
      rows: [
        [T(l, 'Helm', 'Helmet'), ok ? helmRegel : T(l, 'als speed pedelec altijd verplicht, op elke leeftijd', 'always required as a speed pedelec, at any age')],
        [T(l, 'Aangekondigde minimumleeftijd fatbike', 'Announced minimum age for fat bikes'), T(l, `${R.fatbike_min_leeftijd} jaar, nog geen datum`, `${R.fatbike_min_leeftijd}, no date yet`)],
      ],
      ensuite: ok ? undefined : { texte: T(l, `Zonder kenteken rijden? Kies een uitvoering die bij ${R.ebike_max_kmh} km/h stopt. Wilt u sneller? Dan zijn kenteken, verzekering, AM-rijbewijs en helm nodig.`, `Want to ride without a plate? Choose a version that stops at ${R.ebike_max_kmh} km/h. Want more speed? Then you need a plate, insurance, an AM licence and a helmet.`), lien: T(l, ['Speed pedelec: regels en tijdwinst', '/nl/speed-pedelec/'], ['Speed pedelec: rules and time saved', '/en/speed-pedelec/']) as [string, string] },
      note: T(l, `Rijksoverheid, gelezen op ${datum(P.retrieved_at, l)}. Helm tot ${R.helm_plicht_tot} jaar: voorstel, beoogde ingang ${datum(R.helm_start, l)}. Minimumleeftijd ${R.fatbike_min_leeftijd}: aangekondigd op 4 december 2026, nog niet vastgesteld.`, `Dutch government, read on ${datum(P.retrieved_at, l)}. Helmet under ${R.helm_plicht_tot}: proposal, intended start ${datum(R.helm_start, l)}. Minimum age ${R.fatbike_min_leeftijd}: announced on 4 December 2026, not yet adopted.`),
    };
  },
});
