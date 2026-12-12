/** Beste e-bike : catégorie selon l'usage, modèles sous le budget. */
import type { MiniSpec } from '../mini-types';
import { MODELLEN } from '../engine/fiets';
import type { Categorie } from '../engine/params';
import { T, X, eur, type L } from './_kit';
import { regel, aantal, NOTE, link } from './_lijst';
const ALLE: Array<[Categorie, string, string]> = [['stad', 'Stad en woon-werk', 'Town and commuting'], ['bakfiets', 'Kinderen of boodschappen', 'Children or shopping'], ['vouwfiets', 'Met de trein', 'With the train'], ['speed', 'Ver en snel (45 km/h)', 'Far and fast (45 km/h)'], ['fatbike', 'Fatbike', 'Fat bike'], ['mtb', 'Bos en heide', 'Woods and trails']];
// Seulement les usages pour lesquels le site a des fiches (photo libre obligatoire) : jamais une liste vide.
const GEBRUIK = ALLE.filter(([c]) => MODELLEN.some((m) => m.categorie === c));
export default (l: L): MiniSpec => ({
  title: T(l, 'Welke elektrische fiets past bij uw ritten?', 'Which electric bike suits your trips?'),
  cta: '',
  exemple: T(l, 'Kies waarvoor u de fiets gebruikt', 'Choose what you will use the bike for'),
  memeEnsuite: 'La réponse est une liste de modèles ; l’étape suivante est la fiche du premier, quel qu’il soit.',
  ensuite: { texte: T(l, 'Open een fiche: foto, motor, accu en kosten per jaar van dat model.', 'Open a model page: photo, motor, battery and yearly cost.') },
  lignesLibres: 'Liste de modèles : chaque ligne donne prix, accu et poids.',
  inputs: [{ id: 'gebruik', label: T(l, 'Waarvoor gebruikt u de fiets vooral?', 'What will you mostly use the bike for?'), def: 0, choisir: T(l, 'Kies uw gebruik', 'Choose your use'), options: GEBRUIK.map(([, nl, en], i) => ({ value: String(i + 1), label: T(l, nl, en) })) },
    { id: 'budget', label: T(l, 'Uw budget', 'Your budget'), def: X.prijs, unit: '€', max: 30000, remember: 'efw-prijs' }],
  run: (v) => {
    if (!v.gebruik) return { head: ['', ''], rows: [], vide: true };
    const cat = GEBRUIK[Math.round(v.gebruik) - 1]?.[0] ?? 'stad';
    const alle = MODELLEN.filter((m) => m.categorie === cat).sort((a, b) => a.prijs - b.prijs);
    const pas = alle.filter((m) => m.prijs <= v.budget);
    return {
      head: [T(l, 'Binnen uw budget', 'Within your budget'), aantal(pas.length, l, alle.length)],
      rows: (pas.length ? pas : alle).slice(0, 3).map((m) => regel(m, l)),
      alert: pas.length ? undefined : alle.length ? T(l, `Geen model onder ${eur(v.budget, l)}; de goedkoopste in deze groep staan hierboven.`, `No model under ${eur(v.budget, l)}; the cheapest in this group are shown above.`) : undefined,
      go: (pas[0] ?? alle[0]) ? link(pas[0] ?? alle[0], l) : undefined,
      note: NOTE(l),
    };
  },
});
