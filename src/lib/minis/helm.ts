/** Casque obligatoire à partir du 1er septembre 2027 (projet) : pour qui, jusqu'à quand. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { helm } from '../engine/fiets';
import { T, num, datum, verjaardag, fGeboorte, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Moet uw kind vanaf 2027 een helm op de e-bike?', 'Will your child need a helmet on an e-bike from 2027?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: kind geboren in ${v.jaar}`, `Example: child born in ${v.jaar}`),
  memeEnsuite: 'Que la réponse soit oui ou non, l’étape suivante est la même : suivre le vote du projet.',
  ensuite: { texte: T(l, 'Het is een voorstel: de datum kan nog schuiven. We passen deze pagina aan zodra de regel is vastgesteld.', 'It is a proposal: the date may still move. We update this page as soon as the rule is adopted.') },
  lignesLibres: 'Dates de début et de fin d’une obligation : pas de montant.',
  inputs: fGeboorte(l, ['Geboortejaar van uw kind', 'Year of birth of your child']),
  run: (v) => {
    const h = helm(v.jaar, v.maand);
    return {
      verdict: true,
      reponse: h.plichtig ? T(l, 'Ja, als het voorstel doorgaat', 'Yes, if the proposal goes through') : T(l, 'Nee, niet verplicht', 'No, not required'),
      ...(h.plichtig ? { alert: T(l, 'Nu nog niet verplicht, wel aangeraden: het is een voorstel, nog geen wet.', 'Not compulsory yet, but advised: it is a proposal, not yet law.') } : { ton: 'favorable' as const }),
      head: h.plichtig ? [T(l, 'Verplicht vanaf', 'Required from'), T(l, `${datum(h.vanaf, l)} tot ${verjaardag(h.tot, l)}`, `${datum(h.vanaf, l)} until ${verjaardag(h.tot, l)}`)] : [T(l, 'Leeftijd op 1 september 2027', 'Age on 1 September 2027'), T(l, `${num(h.leeftijdBijStart, l)} jaar`, `${num(h.leeftijdBijStart, l)} years`)],
      rows: [[T(l, 'Geldt voor', 'Applies to'), T(l, 'e-bike, fatbike, elektrische bakfiets (ook achterop of in de bak), e-step', 'e-bike, fat bike, electric cargo bike (also as passenger), e-scooter')]],
      note: T(l, `Voorstel van 13 november 2026: helm voor iedereen onder de ${P.regels.helm_plicht_tot} op een elektrisch voertuig, beoogde ingang ${datum(P.regels.helm_start, l)}. Boetebedrag nog niet bekend.`, `Proposal of 13 November 2026: helmet for everyone under ${P.regels.helm_plicht_tot} on an electric vehicle, intended start ${datum(P.regels.helm_start, l)}. Fine not yet set.`),
    };
  },
});
