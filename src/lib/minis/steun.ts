/** Subsidie op een e-bike : wat bestaat er voor uw gemeente, en wat scheelt de werkgever ? */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { steun, bijtelling, type Gemeente } from '../engine/fiets';
import { T, X, eur, datum, fPrijs, type L } from './_kit';
const G: Gemeente[] = ['eindhoven', 'utrecht', 'anders'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Op welke steun kunt u rekenen?', 'What support can you count on?'),
  cta: '',
  exemple: (v) => T(l, `Voorbeeld: fiets van ${eur(v.prijs, l)}, een gemeente zonder regeling, in loondienst`, `Example: ${eur(v.prijs, l)} bike, a city without a scheme, employed`),
  inputs: [
    { id: 'gemeente', label: T(l, 'Waar woont u?', 'Where do you live?'), def: X.gemeente, decisif: true, help: T(l, 'Buiten regelingen voor scholieren en bezorgers (zie de tabel) vonden wij alleen in deze twee steden geld dat naar een fiets kan, en alleen als u een oude auto laat slopen.', 'Apart from schemes for pupils and couriers (see the table), only in these two cities did we find money that can go to a bike, and only if you scrap an old car.'), options: [{ value: '1', label: T(l, 'Eindhoven, binnen de Ring', 'Eindhoven, inside the Ring') }, { value: '2', label: 'Utrecht' }, { value: '3', label: T(l, 'Andere gemeente', 'Another city') }] },
    { id: 'sloop', label: T(l, 'Laat u een oude diesel- of benzineauto slopen?', 'Are you scrapping an old diesel or petrol car?'), help: T(l, 'Utrecht: alleen een diesel van emissieklasse 4 of lager. Eindhoven: ook benzine of gas, klasse 3 of lager.', 'Utrecht: only a diesel of emission class 4 or lower. Eindhoven: petrol or gas too, class 3 or lower.'), def: X.sloop, decisif: true, options: [{ value: '1', label: T(l, 'Nee', 'No') }, { value: '2', label: T(l, 'Ja', 'Yes') }], showIf: (v) => v.gemeente !== 3 },
    { id: 'werkgever', label: T(l, 'Bent u in loondienst?', 'Are you employed?'), def: X.werkgever, decisif: true, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nee', 'No') }] },
    fPrijs(l),
  ],
  run: (v) => {
    const g = G[v.gemeente - 1] ?? 'anders', s = steun({ gemeente: g, sloop: v.sloop === 2, prijs: v.prijs }), S = P.steun;
    const b = bijtelling({ prijs: v.prijs, loon: X.loon, eigenBijdrageJaar: 0, jaar: '2026' }), baan = v.werkgever === 1, krijgt = s.fiets > 0 || s.sloopMin > 0;
    const werk: [string, string] = [T(l, 'Fiets via uw werkgever: u betaalt per maand', 'Bike through your employer: you pay a month'), baan ? T(l, `ongeveer ${eur(b.perMaand, l, 2)} belasting, als uw werkgever meedoet en de fiets betaalt`, `about ${eur(b.perMaand, l, 2)} in tax, if your employer takes part and pays for the bike`) : T(l, 'alleen in loondienst', 'employees only')];
    return {
      reponse: s.fiets > 0 ? T(l, `Tot ${eur(s.fiets, l)} voor de fiets`, `Up to ${eur(s.fiets, l)} for the bike`) : s.sloopMin > 0 ? T(l, `${eur(s.sloopMin, l)} tot ${eur(s.sloopMax, l)} voor de auto`, `${eur(s.sloopMin, l)} to ${eur(s.sloopMax, l)} for the car`) : T(l, 'Geen subsidie op de fiets gevonden', 'No subsidy on the bike found'),
      ton: krijgt ? 'attention' : undefined,
      head: [T(l, 'Landelijke subsidie voor particulieren', 'National subsidy for private buyers'), eur(0, l)],
      alert: s.fiets > 0 ? T(l, `Onder voorwaarden, te bevestigen bij de gemeente: u laat een vervuilende auto slopen en krijgt daarnaast ${eur(s.sloopMin, l)} sloopsubsidie, met een laag inkomen tot ${eur(s.sloopMax, l)}.`, `Conditions apply, confirm with the city: you scrap a polluting car and also get ${eur(s.sloopMin, l)} for scrapping it, up to ${eur(s.sloopMax, l)} on a low income.`)
        : s.sloopMin > 0 ? T(l, `Voor een diesel met emissieklasse 4 of lager, te bevestigen bij de gemeente. Vraag eerst aan en laat de auto pas slopen na het besluit. De regeling stelt geen voorwaarde over wat u daarna koopt; met een U-pas komt er ${eur(S.utrecht_upas, l)} bij.`, `For a diesel of emission class 4 or lower, confirm with the city. Apply first and scrap the car only after the decision. The rules set no condition on what you buy next; with a U-pas you get ${eur(S.utrecht_upas, l)} more.`)
        : g === 'anders' ? T(l, 'Wij hebben uw gemeente niet apart gecontroleerd. Zoek op de site van uw gemeente naar ‘subsidie fiets’ of bel de gemeente.', 'We did not check every city. Search your own city’s site for ‘subsidie fiets’ or call its desk.') : T(l, 'Beide steden geven alleen geld als u een oude auto laat slopen.', 'Both cities only pay if you scrap an old car.'),
      rows: [werk],
      ensuite: baan ? { texte: T(l, 'Vraag uw werkgever naar een fietsplan of een renteloze lening; dat scheelt meestal meer dan een subsidie.', 'Ask your employer about a bike scheme or an interest-free loan; it usually saves more than a subsidy.'), lien: T(l, ['Reken de fiets van de zaak uit', '/nl/fiets-van-de-zaak/'], ['Work out the company bike', '/en/company-bike-scheme/']) as [string, string] }
        : { texte: T(l, 'Fietst u moeilijk door een beperking? Vraag bij uw gemeente een gesprek over de Wmo aan.', 'Is cycling hard because of a disability? Ask your city for a talk about the Wmo.') },
      note: T(l, `Gelezen op ${datum('2026-12-13', l)} bij RVO, Eindhoven en Utrecht. De belasting is een voorbeeld bij ${eur(X.loon, l)} bruto per jaar, als u de fiets ook privé gebruikt.`, `Read on ${datum('2026-12-13', l)} at RVO, Eindhoven and Utrecht. The tax is an example at ${eur(X.loon, l)} gross a year, if you also use the bike privately.`),
    };
  },
});
