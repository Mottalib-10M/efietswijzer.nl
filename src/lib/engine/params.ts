/** Paramètres du site, typés (MASTERFACTORY §4) : params-2026.json (règles), prijzen.json (CBS), modellen.json (fabricants). */
import raw from '../../data/params-2026.json';
import prijzen from '../../data/prijzen.json';
import modellen from '../../data/modellen.json';
export type SourceKey = keyof typeof raw.sources;
export type Params = typeof raw;
export const P = raw;
export const PRIJZEN = prijzen;
/** `bakfiets` : caisse devant ; `longtail` : porte-bagages long ou cadre à charges, enfants derrière. */
export type Categorie = 'stad' | 'toer' | 'bakfiets' | 'longtail' | 'vouwfiets' | 'speed' | 'fatbike' | 'mtb';
export interface Versie { naam: string; prijs: number }
type Paar = { nl: string; en: string };
export interface Foto { bestand: string; auteur: string; licentie: string; licentie_url: string; pagina: string; toont: { nl: string; en: string } }
export interface Model {
  id: string; merk: string; model: string; categorie: Categorie;
  /** Vrai si le modèle a sa fiche ; sinon carte complète (données dépliables) dans le catalogue. */
  pagina: boolean;
  /** Versions vendues aux Pays-Bas, prix conseillé de chacune. */
  versies?: Versie[];
  /** Prix conseillé « vanaf » et le plus haut affiché par le fabricant (€). */
  prijs: number; prijs_max: number;
  /** Capacités d'accu proposées (Wh), la plus petite d'abord. */
  wh: number[];
  motor: string; positie: 'voor' | 'midden' | 'achter' | null; nm: number | null;
  gewicht: number | null; gewicht_toelichting: { nl: string; en: string };
  /** Actieradius annoncée par le fabricant (km), null si non publiée. */
  bereik_min: number | null; bereik_max: number | null;
  /** `bereik_max` est une moyenne pratique et non un maximum : pas de comparaison avec les autres marques. */
  bereik_gemiddeld?: boolean;
  /** `prijs` est une offre (aucun tarif normal crédible) : dit à côté du prix, jamais d'écart de prix annoncé. */
  aanbieding?: boolean;
  kmh: 25 | 45; versnelling: Paar; lage_instap: boolean; kinderen?: number;
  /** Page lue, et son nom quand ce n'est pas la marque (magasin reconnu) ; `bron2` : deuxième page pour les valeurs que la marque ne montre pas. */
  bron: string; bronnaam?: string; bron2?: { naam: string; url: string }; gelezen: string; foto: Foto;
  /** Réserve affichée avec les données : promotion du jour, version des chiffres, stock restant. */
  noot?: Paar;
  /** Textes propres, seulement pour un modèle qui a sa fiche. */
  intro?: Paar;
  kenmerken?: { nl: string[]; en: string[] };
  /** Texte propre à la fiche (MASTERFACTORY §6.2) : l'angle de ce modèle, une langue chacun. */
  angle?: Paar;
  /** Deux paragraphes propres au modèle : pour qui, à quoi faire attention. */
  meer?: { nl: string[]; en: string[] };
}
export const MODELLEN = (modellen as { modellen: Model[] }).modellen;
