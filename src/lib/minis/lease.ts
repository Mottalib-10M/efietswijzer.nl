/** Private lease ou achat : total sur la durée du contrat (décote ANWB). */
import type { MiniSpec } from '../mini-types';
import { lease } from '../engine/fiets';
import { T, X, eur, num, ecart, fPrijs, fVerzekering, fOnderhoud, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'E-bike leasen of kopen: wat is goedkoper?', 'Lease or buy an e-bike: which is cheaper?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: fiets van ${eur(v.prijs, l)}, lease ${eur(v.lease, l)} per maand, ${num(v.maanden, l)} maanden`, `Example: ${eur(v.prijs, l)} bike, lease ${eur(v.lease, l)} a month, ${num(v.maanden, l)} months`),
  memeEnsuite: 'Que le leasing gagne ou perde, l’étape suivante est la même : lire ce que le contrat couvre.',
  ensuite: { texte: T(l, 'Lees wat het leasecontract dekt: onderhoud, diefstal, pechhulp, eigen risico en wat er bij opzeggen gebeurt.', 'Read what the lease covers: maintenance, theft, roadside help, excess and early termination.') },
  inputs: [fPrijs(l), { id: 'lease', label: T(l, 'Leaseprijs per maand', 'Lease price a month'), def: X.lease, unit: '€', max: 2000 }, { id: 'maanden', label: T(l, 'Looptijd', 'Term'), def: X.maanden, unit: T(l, 'maanden', 'months'), max: 36, help: T(l, 'Tot 36 maanden: voor latere jaren heeft de ANWB geen afschrijving.', 'Up to 36 months: the ANWB gives no depreciation beyond that.') }, fVerzekering(l), fOnderhoud(l)],
  run: (v) => {
    const r = lease({ prijs: v.prijs, leaseMaand: v.lease, maanden: Math.min(v.maanden, 36), onderhoud: v.onderhoud, verzekeringMaand: v.verz });
    return {
      reponse: Math.abs(r.verschil) < 1 ? T(l, 'Even duur', 'Same cost') : r.verschil > 0 ? T(l, `Kopen is ${eur(r.verschil, l)} goedkoper`, `Buying is ${eur(r.verschil, l)} cheaper`) : T(l, `Leasen is ${eur(-r.verschil, l)} goedkoper`, `Leasing is ${eur(-r.verschil, l)} cheaper`),
      head: [T(l, 'Lease, totaal', 'Lease, total'), eur(r.lease, l)],
      rows: [[T(l, 'Kopen: waardeverlies, onderhoud en verzekering', 'Buying: loss of value, maintenance and insurance'), eur(r.koop, l)], [T(l, 'U houdt een fiets over ter waarde van', 'You keep a bike worth'), eur(r.restwaarde, l)], [T(l, 'Lease min kopen', 'Lease minus buying'), ecart(r.verschil, l)]],
      note: T(l, 'Restwaarde volgens de afschrijving van de ANWB. We nemen aan dat de lease onderhoud en verzekering dekt; anders telt u die er zelf bij. Schatting.', 'Residual value from the ANWB depreciation. We assume the lease covers maintenance and insurance; if not, add them yourself. An estimate.'),
    };
  },
});
