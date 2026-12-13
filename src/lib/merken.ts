/** Reeksen van merken zoals op hun eigen site (data/merken.json, gelezen op 13-12-2026) : ook merken zonder vrije foto.
 *  De sleutel is het id van de pagina van het merk (src/content/paginas). */
import data from '../data/merken.json';
export interface Rij { merk: string; naam: string; prijs: number; /** Prijs op de leesdatum als er een actie liep. */ actie?: number; info: string; /** Productpagina van het merk. */ url?: string; /** Online uitverkocht. */ weg?: boolean }
interface Merk { merk: string; bron: string; gelezen: string; reeks: Omit<Rij, 'merk'>[] }
export const MERKEN = data as Record<string, Merk>;
export const REEKS: Rij[] = Object.values(MERKEN).flatMap((m) => m.reeks.map((r) => ({ ...r, merk: m.merk })));
export const reeks = (k: string): Rij[] => REEKS.filter((r) => r.merk === MERKEN[k].merk);
/** Wat u op de leesdatum betaalde. */
export const nu = (r: Rij) => r.actie ?? r.prijs;
