/** Petits outils partagés des mini-rekenhulpen : langue, formats, champs communs (un seul personnage d'exemple). */
import { formatMoney, formatNumber, formatEcart } from '../format';
import { P } from '../engine/params';
import { MODELLEN, naam } from '../engine/fiets';
import type { MiniInput } from '../mini-types';
export type L = 'nl' | 'en';
export const T = <A,>(l: L, nl: A, en: A) => (l === 'en' ? en : nl);
export const X = P.exemple.valeurs;
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const ecart = (x: number, l: L) => formatEcart(x, 0, true, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const km = (x: number, l: L) => `${formatNumber(x, 0, l)} km`;
export const min = (x: number, l: L) => `${formatNumber(x, 0, l)} min`;
/** Date ISO en toutes lettres dans la langue de la page (« 1 september 2027 »). */
export const datum = (iso: string, l: L) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(T(l, 'nl-NL', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** Fin de la plicht casque : le jour exact est l'anniversaire des 18 ans ; on n'a que le mois, on n'invente pas le jour. */
export const verjaardag = (iso: string, l: L) => {
  const mj = new Date(`${iso}T12:00:00Z`).toLocaleDateString(T(l, 'nl-NL', 'en-GB'), { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return T(l, `de ${P.regels.helm_plicht_tot}e verjaardag, in ${mj}`, `the ${P.regels.helm_plicht_tot}th birthday, in ${mj}`);
};
export const MAANDEN = (l: L) => Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: new Date(Date.UTC(2026, i, 15)).toLocaleDateString(T(l, 'nl-NL', 'en-GB'), { month: 'long', timeZone: 'UTC' }) }));
// Champs communs : même identifiant, même unité, même clé de mémoire sur tout le site.
export const fPrijs = (l: L, nl = 'Prijs van de fiets', en = 'Price of the bike', help?: string): MiniInput => ({ id: 'prijs', label: T(l, nl, en), help, def: X.prijs, unit: '€', max: 30000, remember: 'efw-prijs' });
export const fKm = (l: L): MiniInput => ({ id: 'km', label: T(l, 'Kilometers per jaar', 'Kilometres a year'), def: X.km, unit: 'km', max: 50000, remember: 'efw-km' });
export const fWh = (l: L): MiniInput => ({ id: 'wh', label: T(l, 'Capaciteit van de accu', 'Battery capacity'), help: T(l, 'Staat op de accu of in de brochure, in wattuur (Wh).', 'Printed on the battery or in the brochure, in watt-hours (Wh).'), def: X.wh, unit: 'Wh', max: 3000, remember: 'efw-wh' });
export const fVerzekering = (l: L, avance = true): MiniInput => ({ id: 'verz', label: T(l, 'Premie fietsverzekering per maand', 'Bike insurance premium a month'), help: T(l, 'Geen verzekering? Vul 0 in.', 'No insurance? Enter 0.'), def: X.verzekering, unit: '€', max: 200, remember: 'efw-verz', avance });
export const fOnderhoud = (l: L, avance = true): MiniInput => ({ id: 'onderhoud', label: T(l, 'Onderhoud per jaar', 'Maintenance a year'), def: X.onderhoud, unit: '€', max: 2000, remember: 'efw-onderhoud', avance });
export const fModel = (l: L): MiniInput => ({ id: 'm', label: T(l, 'Model', 'Model'), def: 0, choisir: T(l, 'Kies een model', 'Choose a model'),
  options: MODELLEN.map((m, i) => ({ value: String(i + 1), label: naam(m) })).sort((a, b) => a.label.localeCompare(b.label, 'nl')), remember: 'efw-model' });
export const fGeboorte = (l: L, label?: [string, string]): MiniInput[] => [
  { id: 'jaar', label: label ? T(l, ...label) : T(l, 'Geboortejaar van de berijder', 'Year of birth of the rider'), def: X.jaar, max: 2030, groupe: false },
  { id: 'maand', label: T(l, 'Geboortemaand', 'Month of birth'), def: X.maand, options: MAANDEN(l), liste: true },
];
