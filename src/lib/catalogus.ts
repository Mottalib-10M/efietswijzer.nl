/** Links en gegevens van een model in het overzicht : fiche als die bestaat, anders zijn kaart in de lijst. */
import { route, type Locale } from '../i18n/routes';
import type { Model } from './engine/params';
import { rijen, NP } from './vergelijk';
export const bronNaam = (m: Model) => m.bronnaam ?? m.merk;
/** Fiches bestaan alleen in het Nederlands. */
export const heeftFiche = (m: Model, lang: Locale) => !!m.pagina && lang === 'nl';
export const modelHref = (m: Model, lang: Locale) => (heeftFiche(m, lang) ? route(`model-${m.id}`, lang) : `${route('beste-elektrische-fiets', lang)}#${m.id}`);
/** Alle gegevens van één model, voor de uitklapbare kaart en de fiche. */
export const gegevens = (m: Model, lang: Locale) => rijen([m], lang).map(([k, v]) => [k, v] as [string, string]);
export const ontbreekt = (v: string, lang: Locale) => v === NP[lang];
