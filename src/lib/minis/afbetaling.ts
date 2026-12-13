/** Elektrische fiets op afbetaling : maandbedrag en rentekosten (annuïté, taux effectif). */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { afbetaling } from '../engine/fiets';
import { T, X, eur, num, datum, fPrijs, type L } from './_kit';
const MAX = P.krediet.max_rente_pct;
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw fiets op afbetaling?', 'What does your bike cost in instalments?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: fiets van ${eur(v.prijs, l)}, ${num(v.maanden, l)} maanden, ${num(v.rente, l)}% rente per jaar`, `Example: ${eur(v.prijs, l)} bike, ${num(v.maanden, l)} months, ${num(v.rente, l)}% interest a year`),
  ensuite: { texte: T(l, 'Vergelijk het totaal met een fiets via uw werkgever of een goedkoper model, en niet alleen het maandbedrag.', 'Compare the total with a bike through your employer or a cheaper model, not just the monthly amount.') },
  memeEnsuite: 'Comparer le total avec les autres manières de payer vaut quel que soit le montant.',
  inputs: [fPrijs(l), { id: 'aanbetaling', label: T(l, 'Wat u zelf meteen betaalt', 'What you pay upfront'), def: 0, unit: '€', max: 30000 }, { id: 'maanden', label: T(l, 'Looptijd', 'Term'), def: X.maanden, unit: T(l, 'maanden', 'months'), max: 120 },
    { id: 'rente', label: T(l, 'Rente per jaar (JKP)', 'Interest a year (APR)'), def: X.rente, unit: '%', max: 30, decimals: 2, help: T(l, `Het jaarlijks kostenpercentage uit de offerte. Meer dan ${MAX}% mag in 2026 niet.`, `The annual percentage rate in the offer. More than ${MAX}% is not allowed in 2026.`) }],
  run: (v) => {
    const r = afbetaling({ prijs: v.prijs, aanbetaling: v.aanbetaling, rente: v.rente, maanden: v.maanden });
    return {
      head: [T(l, 'U betaalt per maand', 'You pay a month'), eur(r.perMaand, l, 2)],
      alert: r.teHoog ? T(l, `Dit is meer rente dan toegestaan: het maximum is ${MAX}% per jaar sinds 1 januari 2026.`, `This is more interest than allowed: the maximum is ${MAX}% a year since 1 January 2026.`) : undefined,
      rows: [[T(l, 'Rente bovenop de prijs', 'Interest on top of the price'), eur(r.rentekosten, l)], [T(l, 'In totaal betaalt u', 'In total you pay'), eur(r.totaal, l)]],
      note: T(l, `Schatting met gelijke maandbedragen. Het bedrag van een aanbieder kan een paar cent anders zijn. Maximale rente: Rijksoverheid, gelezen op ${datum('2026-12-13', l)}.`, `Estimate with equal monthly amounts. A lender’s figure may differ by a few cents. Maximum interest: Dutch government, read on ${datum('2026-12-13', l)}.`),
    };
  },
});
