/** Chaque mini-rekenhulp du site, dans les deux langues : pas de NaN ni d'undefined affiché, bornes, cohérence avec le moteur. */
import { itDist, pagesDist } from './_dist';
import { describe, expect, it } from 'vitest';
import { getSpec, KINDS } from '../src/lib/mini-specs';
import * as M from '../src/lib/engine/fiets';
import { P } from '../src/lib/engine/params';
import { PAGES } from '../src/lib/guides';

const texte = (o: ReturnType<ReturnType<typeof getSpec>['run']>) => JSON.stringify([o.head, o.rows, o.details, o.alert, o.note, o.reponse]);
const cas = (k: string, l: string, sur: Record<string, number> = {}) => { const s = getSpec(k, l); return s.run({ ...Object.fromEntries(s.inputs.map((i) => [i.id, i.choisir ? 1 : i.def])), ...sur }); };

describe('mini-rekenhulpen', () => {
  it('chaque outil sert une page ; une page sans outil a la grille, le duel ou la gamme d’une marque', () => {
    expect(PAGES.map((p) => p.mini).filter(Boolean).sort()).toEqual(KINDS().sort());
    expect(PAGES.filter((p) => !p.mini && !p.duel && !p.galerie && !p.reeks).map((p) => p.id)).toEqual([]);
  });
  it('exemple et valeurs extrêmes : jamais NaN, undefined ni Infinity à l’écran', () => {
    for (const k of KINDS()) for (const l of ['nl', 'en']) {
      const s = getSpec(k, l);
      for (const sur of [{}, ...s.inputs.filter((i) => !i.options).flatMap((i) => [{ [i.id]: 0 }, { [i.id]: i.max ?? 1e6 }])]) {
        const o = cas(k, l, sur);
        if (!o.vide) expect(texte(o), `${k} ${l} ${JSON.stringify(sur)}`).not.toMatch(/NaN|undefined|Infinity/);
      }
    }
  });
  it('le résultat de l’outil est celui du moteur', () => {
    const v = P.exemple.valeurs;
    const b = M.bijtelling({ prijs: v.prijs, loon: v.loon, eigenBijdrageJaar: 0, jaar: '2026' });
    expect(cas('bijtelling', 'en').head[1]).toBe(`€${(b.perMaand).toFixed(2)}`);
    expect(cas('fatbike', 'nl', { kmh: 32 }).ton).toBe('defavorable');
    expect(cas('regels', 'nl', { kmh: 45, watt: 500 }).reponse).toMatch(/Speed pedelec/);
  });
  it('page anglaise : formats anglais', () => {
    expect(cas('kosten', 'en').head[1]).toMatch(/^€\d/); expect(cas('kosten', 'nl').head[1]).toMatch(/^€\s\d/);
  });
});
describe('adresses publiées', () => {
  itDist('tout dossier parent d’une page publiée a lui-même une page', () => {
    const pages = new Set(pagesDist().filter((p) => p.endsWith('/index.html')).map((p) => p.slice('dist'.length, -'index.html'.length)));
    expect(pages.size).toBeGreaterThan(50);
    // /embed/ : cadres à insérer ailleurs (noindex), jamais une rubrique.
    const manque = [...pages].filter((p) => !p.startsWith('/embed/')).flatMap((p) => p.split('/').slice(1, -2).map((_, i, a) => `/${a.slice(0, i + 1).join('/')}/`)).filter((d) => !pages.has(d));
    expect([...new Set(manque)]).toEqual([]);
  });
});
