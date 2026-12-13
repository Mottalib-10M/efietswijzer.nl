/** Fiets van de zaak : 7 % du prix conseillé ajouté au salaire, impôt marginal 2026 ou 2027 (Belastingdienst). */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { bijtelling, type Jaar } from '../engine/fiets';
import { T, datum, X, eur, num, fPrijs, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Fiets van de zaak: wat kost de bijtelling u netto?', 'Company bike: what does the tax addition cost you net?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: fiets van ${eur(v.prijs, l)}, bruto jaarloon ${eur(v.loon, l)}`, `Example: ${eur(v.prijs, l)} bike, gross salary ${eur(v.loon, l)}`),
  memeEnsuite: 'Le coût net appelle toujours la même étape : demander le prix conseillé exact à l’employeur.',
  ensuite: { texte: T(l, 'Vraag uw werkgever of u een eigen bijdrage betaalt, of verzekering en onderhoud in het plan zitten, en wat er gebeurt als u de fiets na de lease wilt overnemen.', 'Ask your employer whether you pay a contribution, whether insurance and servicing are included, and what happens if you want to take the bike over after the lease.') },
  inputs: [fPrijs(l, 'Adviesprijs van de fiets', 'Recommended price of the bike', T(l, 'De consumentenadviesprijs van de fabrikant, niet de leaseprijs per maand.', 'The manufacturer’s recommended retail price, not the monthly lease.')),
    { id: 'loon', label: T(l, 'Uw bruto jaarloon', 'Your gross yearly salary'), help: T(l, 'Uw loon blijft op dit apparaat; we vragen geen naam of e-mail.', 'Your salary stays on this device; we ask for no name or email.'), def: X.loon, unit: '€', max: 1000000, remember: 'efw-loon' },
    { id: 'belastingjaar', label: T(l, 'Belastingjaar', 'Tax year'), def: X.belastingjaar, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
    { id: 'eigen', label: T(l, 'Eigen bijdrage per maand', 'Own contribution a month'), help: T(l, 'Wat u zelf elke maand aan uw werkgever betaalt. Dat komt bij uw kosten; de belasting wordt er wel lager door. Weet u het niet? Laat 0 staan.', 'What you pay your employer each month. It is added to your cost, though it lowers the tax. Not sure? Leave it at 0.'), def: 0, unit: '€', max: 1000 }],
  run: (v) => {
    const j = (v.belastingjaar === 2027 ? '2027' : '2026') as Jaar;
    const b = bijtelling({ prijs: v.prijs, loon: v.loon, eigenBijdrageJaar: v.eigen * 12, jaar: j });
    const ander = (j === '2026' ? '2027' : '2026') as Jaar, b2 = bijtelling({ prijs: v.prijs, loon: v.loon, eigenBijdrageJaar: v.eigen * 12, jaar: ander });
    return {
      head: [T(l, `Netto kosten per maand (${j})`, `Net cost a month (${j})`), eur(b.perMaand + v.eigen, l, 2)],
      alert: T(l, `Geldt als u de fiets privé of voor woon-werk mag gebruiken. Mag hij alleen voor zakelijke ritten, of staat hij bijna nooit bij u thuis, dan betaalt u € 0. ${v.eigen > 0 ? 'Uw eigen bijdrage zit in dit bedrag' : 'Betaalt u geen eigen bijdrage, dan is dit alles'}: de lease zelf betaalt uw werkgever.`, `Applies if you may use the bike privately or to commute. If it is for business trips only, or is almost never kept at your home, you pay € 0. ${v.eigen > 0 ? 'Your own contribution is included in this amount' : 'If you pay no contribution of your own, this is all'}: your employer pays the lease itself.`),
      rows: [[T(l, 'Wat u extra aan belasting betaalt, per jaar', 'What you pay in extra tax, a year'), eur(b.extraBelasting, l)], [T(l, `Netto per maand in ${ander}`, `Net a month in ${ander}`), eur(b2.perMaand + v.eigen, l, 2)], ...(v.eigen > 0 ? [[T(l, 'Eigen bijdrage per maand', 'Own contribution a month'), eur(v.eigen, l)] as [string, string]] : [])],
      details: [[T(l, 'Bijtelling: het bedrag waarover u belasting betaalt, per jaar', 'Addition: the amount you are taxed on, a year'), eur(b.netto, l)], [T(l, 'Percentage', 'Rate'), `${P.fiscaal.bijtelling_pct}%`], [T(l, `Uw tarief ${j}`, `Your ${j} rate`), `${num(b.tarief, l, 2)}%`]],
      note: T(l, `Schatting: 2026 met de tarieven van 2026, 2027 met die van de voorlopige aanslag. Binnen één belastingschijf verandert het bedrag niet met uw loon. Op uw loonstrook kan het een paar euro anders zijn. Regel van de Belastingdienst, gelezen op ${datum(P.retrieved_at, l)}.`, `Estimate: 2026 with the 2026 rates, 2027 with those of the provisional assessment. Within one tax bracket the amount does not change with your salary. Your payslip may differ by a few euros. Tax Administration rule, read on ${datum(P.retrieved_at, l)}.`),
    };
  },
});
