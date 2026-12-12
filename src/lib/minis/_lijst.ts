/** Lignes communes des outils de choix : un modèle par ligne, « prix vanaf · accu ». */
import type { Model } from '../engine/params';
import { naam, MODELLEN } from '../engine/fiets';
import { T, eur, num, type L } from './_kit';
export const regel = (m: Model, l: L): [string, string] => [naam(m), `${T(l, 'vanaf', 'from')} ${eur(m.prijs, l)} ${m.wh.length ? ` · ${num(m.wh[m.wh.length - 1], l)} Wh` : ''}${m.gewicht ? ` · ${num(m.gewicht, l, m.gewicht % 1 ? 1 : 0)} kg` : ''}`];
/** « 1 van de 5 » : le total est celui du groupe comparé (testeurs du 2026-12-12 : « 1 van de 9 » pour 5 bakfietsen). */
export const aantal = (n: number, l: L, van: number = MODELLEN.length) => (n === 0 ? T(l, `geen van de ${num(van, l)}`, `none of the ${num(van, l)}`) : T(l, `${num(n, l)} van de ${num(van, l)}`, `${num(n, l)} of the ${num(van, l)}`));
export const NOTE = (l: L) => T(l, 'Prijs: laagste adviesprijs op de site van de fabrikant; accu: grootste capaciteit die de fabrikant aanbiedt. Gelezen op de datum op de modelpagina.', 'Price: lowest recommended price on the manufacturer’s site; battery: largest capacity the manufacturer offers. Read on the date shown on the model page.');
export const link = (m: Model, l: L): [string, string] => [T(l, `Bekijk de ${naam(m)} →`, `See the ${naam(m)} →`), T(l, `/nl/modellen/${m.id}/`, `/en/models/${m.id}/`)];
