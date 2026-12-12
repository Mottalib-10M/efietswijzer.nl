/** Lignes communes des outils de choix : un modèle par ligne, « prix vanaf · accu ». */
import type { Model } from '../engine/params';
import { naam, MODELLEN } from '../engine/fiets';
import { T, eur, num, type L } from './_kit';
export const regel = (m: Model, l: L): [string, string] => [naam(m), `${T(l, 'vanaf', 'from')} ${eur(m.prijs, l)} ${m.wh.length ? ` · ${num(m.wh[m.wh.length - 1], l)} Wh` : ''}${m.gewicht ? ` · ${num(m.gewicht, l, m.gewicht % 1 ? 1 : 0)} kg` : ''}`];
export const aantal = (n: number, l: L) => (n === 0 ? T(l, 'geen model', 'no model') : n === 1 ? T(l, `1 model van de ${MODELLEN.length}`, `1 model out of ${MODELLEN.length}`) : T(l, `${num(n, l)} modellen van de ${MODELLEN.length}`, `${num(n, l)} models out of ${MODELLEN.length}`));
export const NOTE = (l: L) => T(l, 'Prijs: laagste adviesprijs op de site van de fabrikant; accu: grootste capaciteit die de fabrikant aanbiedt. Gelezen op de datum op de modelpagina.', 'Price: lowest recommended price on the manufacturer’s site; battery: largest capacity the manufacturer offers. Read on the date shown on the model page.');
export const link = (m: Model, l: L): [string, string] => [T(l, `Bekijk de ${naam(m)} →`, `See the ${naam(m)} →`), T(l, `/nl/modellen/${m.id}/`, `/en/models/${m.id}/`)];
