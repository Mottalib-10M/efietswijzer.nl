/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://efietswijzer.nl";
export const SITE_NAMES: Record<string, string> = {"nl": "E-fiets Wijzer", "en": "E-fiets Wijzer"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Wijzer";
export const LANG_TAGS: Record<string, string> = {"nl": "nl-NL", "en": "en-NL"};
export const OG_LOCALES: Record<string, string> = {"nl": "nl_NL", "en": "en_GB"};
export const LOCALE_TAG = 'nl-NL';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-12-12';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (pied de page, place de la FAQ et des sources) : accueils ≤ 30 % de blocs communs (check-regles, 2026-12-03). */
export const TRAME_VARIANTE = 3;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"nl": "Onafhankelijke uitgever van een gids voor de elektrische fiets in Nederland: modellen met fabrieksgegevens, regels voor e-bike, fatbike en speed pedelec, kosten per jaar en fiets van de zaak", "en": "Independent publisher of a guide to electric bikes in the Netherlands: models with manufacturer data, rules for e-bikes, fat bikes and speed pedelecs, yearly cost and employer bike schemes"};
export const AUTHOR_DESC: Record<string, string> = {"nl": "Radif Partners maakt rekenhulpen op openbare gegevens. Hier: de elektrische fietsen waar Nederland het meest naar zoekt, met prijs, accu, motor en gewicht zoals de fabrikant ze publiceert; de regels voor e-bike, fatbike en speed pedelec zoals de Rijksoverheid en de RDW ze beschrijven; de bijtelling van de fiets van de zaak zoals de Belastingdienst die rekent. Elk gegeven met de datum waarop we het lazen. We verkopen geen fiets, geen lease en geen verzekering. Alles rekent in uw browser.", "en": "Radif Partners builds calculators on public data. Here: the electric bikes the Netherlands searches for most, with price, battery, motor and weight as the manufacturer publishes them; the rules for e-bikes, fat bikes and speed pedelecs as the Dutch government and the RDW describe them; the company-bike tax as the Dutch Tax Administration calculates it. Every figure carries the date we read it. We sell no bike, no lease and no insurance. Everything runs in your browser."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"nl": ["Regels voor de elektrische fiets, fatbike en speed pedelec in Nederland", "Helmplicht en minimumleeftijd fatbike 2027", "Bijtelling fiets van de zaak 2026 en 2027", "Accu, actieradius en kosten van een e-bike", "Elektrische bakfiets en vouwfiets"], "en": ["Dutch rules for electric bikes, fat bikes and speed pedelecs", "Dutch helmet rule and minimum age for fat bikes from 2027", "Dutch company-bike tax (bijtelling) 2026 and 2027", "E-bike battery, range and running costs", "Electric cargo bikes and folding bikes"]};
export const CONTACT_EMAIL = "contact@efietswijzer.nl";
export const THEME_COLOR = '#21468B';
export const LOGO_SYMBOL = 'e';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = '';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = '';
export const INDEXNOW_KEY = 'eda554f8a4d84959ce713a7a76196e45';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankrijk / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "Btw-nummer",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
