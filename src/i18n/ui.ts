import type { Locale } from './routes';
const nl = {
  updatedOn: 'Bijgewerkt op', editorialPolicy: 'Redactiebeleid', contactLabel: 'Contact', reviewedBy: 'Nagekeken door',
  skipToContent: 'Naar de inhoud', mainNav: 'Hoofdmenu', breadcrumbLabel: 'Kruimelpad', breadcrumbHome: 'Start', menuOpen: 'Menu openen',
  faqTitle: 'Veelgestelde vragen', relatedCalculators: 'Verwante pagina’s en rekenhulpen', sourcesTitle: 'Bronnen', writtenBy: 'Geschreven door',
  asOf: 'Regels en prijzen', lastUpdated: 'gelezen en nagekeken op', footerValidated: 'Bronnen: Rijksoverheid, Belastingdienst, CBS, NS, de Europese verordening 168/2013 en de sites van de fabrikanten, op elke pagina genoemd met de leesdatum', footerBrowser: 'Zonder account · geen e-mail, geen telefoonnummer · uitkomst meteen · gratis',
  footerDisclaimer: 'Onafhankelijke site van Radif Partners. Geen overheid, geen fietsenwinkel, geen leasemaatschappij en geen verzekeraar: we verkopen niets, geven geen gegevens door en krijgen geen provisie. Elke uitkomst is een schatting op basis van gepubliceerde regels en fabrieksgegevens en vervangt geen offerte, aanslag of persoonlijk advies. Foto’s: zie de vermelding onder elke foto.', footerPopular: '', notFound: 'Deze pagina bestaat niet.',
  readMore: 'Verder lezen',
};
const en: typeof nl = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Rules and prices', lastUpdated: 'read and checked on', footerValidated: 'Sources: Dutch government, Tax Administration, Statistics Netherlands, NS, EU Regulation 168/2013 and manufacturers’ sites, cited on every page with the date read', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a government body, not a bike shop, not a lease company and not an insurer: we sell nothing, pass on no data and take no commission. Each result is an indicative figure built on published rules and manufacturer data; it does not replace a quote, a tax assessment or personal advice. Photos: see the credit under each photo.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : nl; }
