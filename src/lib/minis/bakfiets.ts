/** Bakfiets : modèles selon le nombre d'enfants, et le casque des enfants à partir du 1er septembre 2027. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { MODELLEN } from '../engine/fiets';
import { T, X, eur, num, datum, type L } from './_kit';
import { regel, aantal, NOTE, link } from './_lijst';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welke elektrische bakfiets voor uw kinderen?', 'Which electric cargo bike for your children?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: ${num(v.kinderen, l)} kinderen, budget ${eur(v.budget, l)}`, `Example: ${num(v.kinderen, l)} children, budget ${eur(v.budget, l)}`),
  memeEnsuite: 'Liste de modèles : l’étape suivante est la fiche du premier modèle, quel qu’il soit.',
  ensuite: { texte: T(l, `Reken op een helm per kind: vanaf ${datum(P.regels.helm_start, 'nl')} is die volgens het voorstel verplicht in een elektrische bakfiets.`, `Budget for a helmet per child: from ${datum(P.regels.helm_start, 'en')} the proposal makes it compulsory in an electric cargo bike.`), lien: T(l, ['Helmplicht 2027: wie en tot wanneer', '/nl/helmplicht-e-bike-2027/'], ['2027 helmet rule: who and until when', '/en/e-bike-helmet-law-2027/']) as [string, string] },
  lignesLibres: 'Liste de modèles : chaque ligne donne prix, accu et poids.',
  inputs: [{ id: 'kinderen', label: T(l, 'Aantal kinderen in de bak', 'Number of children in the box'), def: X.kinderen, max: 6, liste: true, options: [1, 2, 3, 4].map((n) => ({ value: String(n), label: String(n) })) },
    { id: 'budget', label: T(l, 'Uw budget', 'Your budget'), def: X.budget_bak, unit: '€', max: 30000 }],
  run: (v) => {
    const alle = MODELLEN.filter((m) => m.categorie === 'bakfiets');
    const plek = alle.filter((m) => (m.kinderen ?? 0) >= v.kinderen);
    const pas = plek.filter((m) => m.prijs <= v.budget).sort((a, b) => a.prijs - b.prijs);
    const onbekend = alle.filter((m) => !m.kinderen && m.prijs <= v.budget);
    return {
      head: [T(l, `Plaats voor ${num(v.kinderen, l)} ${v.kinderen === 1 ? 'kind' : 'kinderen'}, binnen budget`, `Room for ${num(v.kinderen, l)} ${v.kinderen === 1 ? 'child' : 'children'}, within budget`), aantal(pas.length, l, alle.length)],
      rows: (pas.length ? pas : plek.length ? plek : alle).slice(0, 3).map((m) => regel(m, l)),
      details: onbekend.length ? [[T(l, 'Binnen budget, aantal kinderen niet opgegeven door de fabrikant', 'Within budget, number of children not stated by the maker'), onbekend.map((m) => `${m.merk} ${m.model}`).join(', ')]] : undefined,
      alert: T(l, `Vanaf ${datum(P.regels.helm_start, 'nl')} (voorstel): ${v.kinderen === 1 ? 'het kind draagt' : v.kinderen === 2 ? 'beide kinderen dragen' : `alle ${num(v.kinderen, l)} kinderen dragen`} een helm in een elektrische bakfiets.`, `From ${datum(P.regels.helm_start, 'en')} (proposal): ${v.kinderen === 1 ? 'the child wears' : v.kinderen === 2 ? 'both children wear' : `all ${num(v.kinderen, l)} children wear`} a helmet in an electric cargo bike.`),
      go: pas[0] ? link(pas[0], l) : undefined,
      note: `${NOTE(l)} ${T(l, 'Aantal kinderen: zoals de fabrikant het opgeeft voor de standaard bak.', 'Number of children: as the manufacturer states for the standard box.')}`,
    };
  },
});
