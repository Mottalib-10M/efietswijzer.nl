/** Fiets van de zaak : 7 % du prix conseillé ajouté au salaire, impôt marginal 2026 ou 2027 (Belastingdienst). */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { bijtelling, type Jaar } from '../engine/fiets';
import { T, X, eur, num, fPrijs, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Fiets van de zaak: wat kost de bijtelling u netto?', 'Company bike: what does the tax addition cost you net?'),
  cta: '',
  exemple: P.exemple.description[l],
  memeEnsuite: 'Le coût net appelle toujours la même étape : demander le prix conseillé exact à l’employeur.',
  ensuite: { texte: T(l, 'Vraag uw werkgever naar de adviesprijs van de fiets en of accessoires en verzekering in het plan zitten.', 'Ask your employer for the bike’s recommended price and whether accessories and insurance are in the scheme.') },
  inputs: [fPrijs(l, 'Adviesprijs van de fiets', 'Recommended price of the bike', T(l, 'De consumentenadviesprijs van de fabrikant, niet de leaseprijs per maand.', 'The manufacturer’s recommended retail price, not the monthly lease.')),
    { id: 'loon', label: T(l, 'Uw bruto jaarloon', 'Your gross yearly salary'), def: X.loon, unit: '€', max: 1000000, remember: 'efw-loon' },
    { id: 'belastingjaar', label: T(l, 'Belastingjaar', 'Tax year'), def: X.belastingjaar, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
    { id: 'eigen', label: T(l, 'Eigen bijdrage per maand', 'Own contribution a month'), help: T(l, 'Betaalt u zelf iets uit uw nettoloon? Dat gaat van de bijtelling af.', 'Do you pay something from your net pay? It is deducted from the addition.'), def: 0, unit: '€', max: 1000, avance: true }],
  run: (v) => {
    const j = (v.belastingjaar === 2027 ? '2027' : '2026') as Jaar;
    const b = bijtelling({ prijs: v.prijs, loon: v.loon, eigenBijdrageJaar: v.eigen * 12, jaar: j });
    return {
      head: [T(l, `Netto kosten per maand (${j})`, `Net cost a month (${j})`), eur(b.perMaand + v.eigen, l, 2)],
      rows: [[T(l, 'Bijtelling per jaar (telt bij uw loon)', 'Addition a year (added to your salary)'), eur(b.netto, l)], [T(l, 'Extra belasting per jaar', 'Extra tax a year'), eur(b.extraBelasting, l)], ...(v.eigen > 0 ? [[T(l, 'Eigen bijdrage per maand', 'Own contribution a month'), eur(v.eigen, l)] as [string, string]] : [])],
      details: [[T(l, 'Percentage', 'Rate'), `${P.fiscaal.bijtelling_pct}%`], [T(l, `Uw tarief ${j}`, `Your ${j} rate`), `${num(b.tarief, l, 2)}%`]],
      note: T(l, `Belastingdienst, gelezen op ${P.retrieved_at}: ${P.fiscaal.bijtelling_pct}% van de adviesprijs telt bij uw loon als u de fiets ook privé mag gebruiken. Tarieven box 1 ${j}; ${j === '2027' ? 'die van de voorlopige aanslag 2027.' : ''} Heffingskortingen niet meegerekend. Schatting: uw loonstrook is leidend.`, `Dutch Tax Administration, read on ${P.retrieved_at}: ${P.fiscaal.bijtelling_pct}% of the recommended price is added to your salary if you may use the bike privately. Box 1 rates ${j}${j === '2027' ? ', as used for the 2027 provisional assessment' : ''}. Tax credits not included. An estimate: your payslip prevails.`),
    };
  },
});
