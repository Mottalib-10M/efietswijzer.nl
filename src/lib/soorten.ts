/** Namen van de soorten fietsen, één plek voor kaarten, filters, tabellen en tekst. Volgorde = volgorde op de site. */
import type { Categorie } from './engine/params';
type Paar = { nl: string; en: string };
export const SOORTEN: Record<Categorie, { kort: Paar; een: Paar; meer: Paar; gebruik: Paar }> = {
  stad: { kort: { nl: 'Stadsfiets', en: 'City bike' }, een: { nl: 'elektrische stadsfiets', en: 'electric city bike' }, meer: { nl: 'stadsfietsen', en: 'city bikes' }, gebruik: { nl: 'Stad en woon-werk', en: 'Town and commuting' } },
  toer: { kort: { nl: 'Toerfiets', en: 'Touring bike' }, een: { nl: 'elektrische toerfiets', en: 'electric touring bike' }, meer: { nl: 'toerfietsen', en: 'touring bikes' }, gebruik: { nl: 'Lange ritten en slechte wegen', en: 'Long rides and rough roads' } },
  bakfiets: { kort: { nl: 'Bakfiets', en: 'Front-box cargo bike' }, een: { nl: 'elektrische bakfiets', en: 'electric cargo bike with a front box' }, meer: { nl: 'bakfietsen', en: 'front-box cargo bikes' }, gebruik: { nl: 'Kinderen voorop', en: 'Children up front' } },
  longtail: { kort: { nl: 'Transportfiets', en: 'Longtail and utility' }, een: { nl: 'elektrische transportfiets', en: 'electric utility bike' }, meer: { nl: 'transportfietsen', en: 'longtail and utility bikes' }, gebruik: { nl: 'Kinderen of vracht achterop', en: 'Children or loads on the back' } },
  vouwfiets: { kort: { nl: 'Vouwfiets', en: 'Folding bike' }, een: { nl: 'elektrische vouwfiets', en: 'electric folding bike' }, meer: { nl: 'vouwfietsen', en: 'folding bikes' }, gebruik: { nl: 'Fiets en trein', en: 'Bike and train' } },
  speed: { kort: { nl: 'Speed pedelec', en: 'Speed pedelec' }, een: { nl: 'speed pedelec', en: 'speed pedelec' }, meer: { nl: 'speed pedelecs', en: 'speed pedelecs' }, gebruik: { nl: 'Lange woon-werkritten', en: 'Long commutes' } },
  fatbike: { kort: { nl: 'Fatbike', en: 'Fat bike' }, een: { nl: 'fatbike', en: 'fat bike' }, meer: { nl: 'fatbikes', en: 'fat bikes' }, gebruik: { nl: 'Fatbike', en: 'Fat bike' } },
  mtb: { kort: { nl: 'Mountainbike', en: 'Mountain bike' }, een: { nl: 'elektrische mountainbike', en: 'electric mountain bike' }, meer: { nl: 'elektrische mountainbikes', en: 'electric mountain bikes' }, gebruik: { nl: 'Bos en heide', en: 'Woods and trails' } },
};
export const CATEGORIEEN = Object.keys(SOORTEN) as Categorie[];
/** Grote merken op de Nederlandse markt zonder vrije foto van een huidig model : niet in het overzicht, en dat zeggen we. */
export const ONTBREEKT = ['Batavus', 'Sparta', 'Cortina', 'Stella', 'QWIC', 'Koga', 'Giant', 'Trek'];
