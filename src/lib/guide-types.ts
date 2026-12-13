/** Eén pagina = één bestand in src/content/paginas : Nederlands en meestal Engels, tekst, FAQ, bronnen, rekenhulp, links. */
import type { SourceKey, Params, Model } from './engine/params';
export type Lang = 'nl' | 'en';
export type Group = 'kiezen' | 'soorten' | 'merken' | 'regels' | 'kosten';
export interface FAQ { q: string; a: string }
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  /** « oktober 2026 » à partir de « 2026-10 ». */
  maand: (ym: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string) => string;
  /** Tableau des modèles (nom avec lien, prix, accu, poids, autonomie annoncée). */
  modellen: (lijst: Model[], caption: string) => string;
  /** Lien vers la fiche d'un modèle. */
  fiche: (m: Model, text?: string) => string;
  src: (key: SourceKey, text?: string) => string;
  naam: (m: Model) => string;
  P: Params;
  M: typeof import('./engine/index');
}
export interface PageText {
  slug: string; nav: string; menu: string; card: string;
  /** 50 à 60 caractères, terme-clé en tête, année (MASTERFACTORY §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string;
  /** Bloc citable : UN paragraphe d'au moins 120 mots (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}
export interface PageDef { id: string; group: Group; order: number; /** Outil de la page ; absent : la grille ou le duel tient ce rôle. */ mini?: string; /** Duel libre (EigenDuel) et liste des duels écrits. */ duel?: boolean; /** Grille de cartes photo filtrable : toutes, une catégorie, ou un choix. */ galerie?: import('./engine/params').Categorie | 'alle' | ((m: Model) => boolean); /** Tableau filtrable des gammes lues chez les marques (data/merken.json) : sur la page d'une marque c'est l'outil. */ reeks?: (r: import('./merken').Rij) => boolean; related: string[]; sources: SourceKey[]; nl: PageText; /** Absent : page en néerlandais seulement (marques, catégories). */ en?: PageText }
export const definePage = (g: PageDef): PageDef => g;
