/** Moteur : règles aux bornes (Rijksoverheid, règlement 168/2013), barème Belastingdienst, décote ANWB, casque 2027. */
import { describe, expect, it } from 'vitest';
import * as M from './fiets';
describe('catégorie', () => {
  it('25 km/h, 250 W, gashendel 6 km/h : e-bike ; juste au-dessus : speed ; au-delà de 45 : bromfiets', () => {
    expect(M.categorie({ ondersteuningKmh: 25, watt: 250, gashendelKmh: 6 })).toBe('ebike');
    expect(M.categorie({ ondersteuningKmh: 26, watt: 250, gashendelKmh: 0 })).toBe('speed');
    expect(M.categorie({ ondersteuningKmh: 25, watt: 251, gashendelKmh: 0 })).toBe('speed');
    expect(M.categorie({ ondersteuningKmh: 25, watt: 250, gashendelKmh: 7 })).toBe('bromfiets');
    expect(M.categorie({ ondersteuningKmh: 46, watt: 1000, gashendelKmh: 0 })).toBe('bromfiets');
    expect(M.categorie({ ondersteuningKmh: 45, watt: 4001, gashendelKmh: 0 })).toBe('bromfiets');
  });
});
describe('belasting box 1', () => {
  it('2026 : 35,75 % jusqu’à 38 883, puis 37,56 %, puis 49,50 %', () => {
    expect(M.belasting(38883, '2026')).toBeCloseTo(38883 * 0.3575, 2);
    expect(M.belasting(78426, '2026')).toBeCloseTo(38883 * 0.3575 + (78426 - 38883) * 0.3756, 2);
    expect(M.belasting(100000, '2026') - M.belasting(99000, '2026')).toBeCloseTo(495, 2);
    expect(M.marginaal(45000, '2027')).toBe(38.02);
  });
  it('bijtelling 7 %, eigen bijdrage jamais sous zéro', () => {
    const b = M.bijtelling({ prijs: 2000, loon: 30000, eigenBijdrageJaar: 0, jaar: '2026' });
    expect(b.bruto).toBe(140); expect(b.extraBelasting).toBeCloseTo(140 * 0.3575, 6);
    expect(M.bijtelling({ prijs: 2000, loon: 30000, eigenBijdrageJaar: 500, jaar: '2026' }).netto).toBe(0);
  });
});
describe('décote, coûts, casque', () => {
  it('ANWB : 30 %, 20 %, 20 % puis arrêt', () => {
    expect(M.waardeNa(1000, 1)).toBeCloseTo(700); expect(M.waardeNa(1000, 3)).toBeCloseTo(448); expect(M.waardeNa(1000, 9)).toBeCloseTo(448);
  });
  it('coût par an : 0 km donne un coût par km absent, jamais NaN', () => {
    expect(M.kostenJaar({ prijs: 3000, km: 0, whkm: 10, onderhoud: 0, verzekeringMaand: 0 }).perKm).toBeNull();
  });
  it('casque : né juin 2009 → 18 ans avant le 1-9-2027, pas concerné ; né octobre 2009 → jusqu’au 1-10-2027', () => {
    expect(M.helm(2009, 6).plichtig).toBe(false);
    const x = M.helm(2009, 10); expect(x.plichtig).toBe(true); expect(x.tot).toBe('2027-10-01');
    expect(M.helm(2012, 6).leeftijdBijStart).toBe(15);
  });
  it('vouwfiets NS : 45 × 86 × 80, dans n’importe quel ordre', () => {
    expect(M.vouwGratis([80, 45, 86])).toBe(true); expect(M.vouwGratis([46, 80, 80])).toBe(false);
  });
});
import { MODELLEN } from './params';
import { winnaar, winnaars, voorWie, rijen } from '../vergelijk';
import { DUELS } from '../duels';
import { existsSync } from 'node:fs';
describe('catalogus en duels', () => {
  it('elk model : prijs, foto (groot en klein), bron en geldige grenzen ; elke fiche heeft tekst', () => {
    for (const m of MODELLEN) {
      expect(m.prijs, m.id).toBeGreaterThan(500); expect(m.prijs_max, m.id).toBeGreaterThanOrEqual(m.prijs);
      for (const p of ['', 'klein/']) expect(existsSync(`public/fotos/${p}${m.foto.bestand}`), m.id).toBe(true);
      expect(m.bron).toMatch(/^https:/); expect([...m.wh].sort((a, b) => a - b), m.id).toEqual(m.wh);
      if (m.pagina) expect(m.intro && m.angle && m.meer && m.kenmerken, m.id).toBeTruthy();
      if (m.versies) expect(Math.min(...m.versies.map((v) => v.prijs)), m.id).toBe(m.prijs);
    }
    expect(new Set(MODELLEN.map((m) => m.id)).size).toBe(MODELLEN.length);
  });
  it('duels alleen binnen één soort ; geen oordeel bij ontbrekende waarde of ongelijke weging', () => {
    // Eén bewuste uitzondering : « bakfiets of longtail » is de vraag van de koper.
    expect(DUELS.filter((d) => M.model(d.a).categorie !== M.model(d.b).categorie).map((d) => d.slug)).toEqual(['urban-arrow-family-of-tern-gsd']);
    expect(new Set(DUELS.map((d) => [d.a, d.b].sort().join('|'))).size).toBe(DUELS.length);
    expect(winnaar([M.model('urban-arrow-family'), M.model('gazelle-makki-load')], 'accu')).toBeNull();
    expect(winnaar([M.model('brompton-electric-g-line'), M.model('heybike-helio-f')], 'gewicht')).toBeNull();
    expect(winnaar([M.model('tern-gsd'), M.model('tern-quick-haul-long')], 'prijs')!.m.id).toBe('tern-quick-haul-long');
    expect(rijen([M.model('ca-go-cs70')], 'nl').find((r) => r[0] === 'Gewicht')![1]).toBe('niet gepubliceerd');
  });
  it('op afbetaling : zoals Gazelle het toont (Paris C7, 11,99 %) op een halve euro na ; rente 0 en maximum', () => {
    const g = (maanden: number) => M.afbetaling({ prijs: 2399, aanbetaling: 0, rente: 11.99, maanden }).perMaand;
    expect(Math.abs(g(60) - 52.77)).toBeLessThan(0.5); expect(Math.abs(g(36) - 79.21)).toBeLessThan(0.5);
    expect(M.afbetaling({ prijs: 1200, aanbetaling: 200, rente: 0, maanden: 10 })).toMatchObject({ perMaand: 100, totaal: 1200, rentekosten: 0, teHoog: false });
    expect(M.afbetaling({ prijs: 1200, aanbetaling: 0, rente: 14, maanden: 10 }).teHoog).toBe(true);
  });
  it('steun : alleen met een gesloopte auto ; Eindhoven 50 % tot 500 euro', () => {
    expect(M.steun({ gemeente: 'eindhoven', sloop: true, prijs: 800 }).fiets).toBe(400); expect(M.steun({ gemeente: 'eindhoven', sloop: true, prijs: 3000 }).fiets).toBe(500);
    expect(M.steun({ gemeente: 'eindhoven', sloop: false, prijs: 3000 })).toEqual({ fiets: 0, sloopMin: 0, sloopMax: 0 });
    expect(M.steun({ gemeente: 'utrecht', sloop: true, prijs: 3000 })).toEqual({ fiets: 0, sloopMin: 500, sloopMax: 1000 }); expect(M.steun({ gemeente: 'anders', sloop: true, prijs: 3000 }).sloopMax).toBe(0);
  });
  it('« voor wie » van de uitgeschreven duels : overal een eigen zin, nergens de zin van de automatische regel', () => {
    const z = DUELS.flatMap((d) => d.wie);
    expect(z.length).toBe(DUELS.length * 2); expect(new Set(z.map((x) => x.toLowerCase())).size).toBe(z.length);
    for (const x of z) { expect(x).toMatch(/^[a-z].{60,}\.$/); expect(x).not.toMatch(/geen van deze cijfers|past beter als/); }
  });
  it('raad alleen bij een duidelijk verschil en een passend niveau ; aanbieding nooit tegen gewone prijs', () => {
    const r = (a: string, b: string) => voorWie([M.model(a), M.model(b)], 'nl').map((x) => x.tekst).join(' ');
    expect(r('tenways-ago-t', 'tenways-ago-air')).not.toMatch(/ver rijdt|beladen/);
    expect(r('tern-gsd', 'tern-quick-haul-long')).not.toMatch(/ver rijdt|minder vaak/);
    expect(r('urban-arrow-family', 'tenways-cargo-one')).not.toMatch(/ver rijdt|minder vaak/);
    expect(r('vanmoof-s6', 'cowboy-cross')).toMatch(/ver rijdt/);
    expect(winnaar([M.model('engwe-n1-pro'), M.model('tenways-cgo600-pro')], 'prijs')).toBeNull();
    expect(winnaars([M.model('tenways-cargo-one'), M.model('urban-arrow-family')], 'nl').some((x) => x.titel === 'Verder')).toBe(false);
  });
});
