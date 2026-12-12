import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Categorie } from '../../lib/engine/params';
const CATS: Array<[Categorie, string, string]> = [['stad', 'Stad en woon-werk', 'Town and commuting'], ['bakfiets', 'Kinderen en boodschappen', 'Children and shopping'], ['vouwfiets', 'Fiets en trein', 'Bike and train'], ['speed', 'Lange woon-werkritten', 'Long commutes'], ['fatbike', 'Fatbike', 'Fat bike'], ['mtb', 'Bos en heide', 'Woods and trails']];
const tabel = (h: Helpers, nl: boolean) => h.table(nl ? ['Gebruik', 'Modellen', 'Goedkoopste', 'Grootste accu'] : ['Use', 'Models', 'Cheapest', 'Largest battery'],
  CATS.map(([c, a, b]) => { const l = h.M.vanCategorie(c); if (!l.length) return null; const g = [...l].sort((x, y) => x.prijs - y.prijs)[0]; const w = [...l].sort((x, y) => (h.M.maxWh(y) ?? 0) - (h.M.maxWh(x) ?? 0))[0]; return [nl ? a : b, String(l.length), `${h.fiche(g)} (${h.eur(g.prijs)})`, h.M.maxWh(w) ? `${h.fiche(w)} (${h.num(h.M.maxWh(w) ?? 0)} Wh)` : '–']; }).filter((r): r is string[] => r !== null),
  nl ? 'Per gebruik: de goedkoopste en de grootste accu volgens de fabrikanten' : 'By use: the cheapest and the largest battery according to the manufacturers');
export default definePage({
  id: 'beste-elektrische-fiets', group: 'kiezen', order: 1, mini: 'keuze', related: ['elektrische-fiets-vergelijken', 'elektrische-bakfiets', 'speed-pedelec'], sources: ['rvoRegels', 'rvoSpeed', 'nsFiets'],
  nl: {
    slug: 'beste-elektrische-fiets', nav: 'Welke e-bike past bij mij?', menu: 'Keuzehulp', card: 'Van uw ritten naar de soort fiets en de modellen.',
    title: 'Beste elektrische fiets 2026: kies op uw ritten en budget',
    description: 'Beste elektrische fiets 2026: geen testwinnaar, maar de soort die past bij uw ritten, met de modellen binnen uw budget volgens de gegevens van de fabrikant.',
    h1: 'De beste elektrische fiets: welke past bij uw ritten en uw budget?',
    intro: 'De beste elektrische fiets is de fiets die bij uw ritten past. Kies waarvoor u hem vooral gebruikt en vul uw budget in. U ziet de modellen die passen, goedkoopste eerst, met een link naar elke fiche.',
    resume: (h) => `De beste elektrische fiets bestaat niet: wat voor een forens met twintig kilometer naar zijn werk het beste is, is voor een ouder met twee kleuters onbruikbaar. Testbladen kiezen een winnaar op punten; wij beginnen bij de vraag waarvoor u de fiets gebruikt. Daaruit volgt de soort: een stads- of toerfiets voor de meeste ritten tot een kilometer of vijftien, een bakfiets voor kinderen en boodschappen, een vouwfiets als u de trein neemt, een speed pedelec voor lange ritten als u kenteken en helm accepteert, een fatbike of een mountainbike voor wie dat zoekt. Binnen de soort beslist het budget, en daarna de details: lage instap, het gewicht als u de fiets moet tillen, de grootte van de accu als u ver rijdt. Op deze site staan ${h.M.MODELLEN.length} modellen met hun gegevens zoals de fabrikant ze publiceert; de keuzehulp toont welke binnen uw budget vallen. We krijgen van geen enkel merk geld en zetten geen model hoger om een andere reden dan prijs. <!--ex-->Kies een gebruik om de modellen te zien.<!--/ex-->`,
    faqs: (h) => [
      { q: 'Hoeveel moet ik uitgeven voor een goede e-bike?', a: `Bij de stadsfietsen op deze site ligt de goedkoopste adviesprijs op ${h.eur(Math.min(...h.M.vanCategorie('stad').map((m) => m.prijs)))}. Boven ongeveer drieduizend euro betaalt u vooral voor een grotere accu, een riem in plaats van een ketting of een traploze naaf. Die maken de fiets comfortabeler en zuiniger in onderhoud, niet per se beter voor korte ritten.` },
      { q: 'Wat zeggen de tests van de Consumentenbond en de ANWB?', a: 'Die tests rijden met de fietsen en geven punten voor bijvoorbeeld rijgedrag, remmen en bereik. Dat zijn nuttige metingen die wij niet doen. Wij tonen wat de fabrikant zelf publiceert en rekenen uit wat een fiets kost; leg die twee naast elkaar voordat u kiest.' },
      { q: 'Moet ik voor een e-bike naar de winkel of kan het online?', a: 'Online kopen kan, en bij directe verkopers soms goedkoper. Een winkel biedt een proefrit, afstelling en onderhoud dichtbij. Bij een fiets die u elke dag gebruikt, telt vooral dat laatste: zoek uit waar u met de fiets terechtkunt als er iets stuk gaat.' },
    ],
    body: (h) => `
<h2>Beste elektrische fiets per gebruik: waar u begint</h2>
${tabel(h, true)}
<h2>Drie vragen die de keuze maken</h2>
<p>Hoe ver fietst u op een gewone dag? Tot een kilometer of vijftien voldoet bijna elke accu; daarboven wordt een accu van 600 Wh of meer prettig, en boven de twintig kilometer kan een speed pedelec tijd schelen. Moet u de fiets tillen, een trap op of in een rek? Dan weegt het gewicht zwaarder dan de accu. En wat neemt u mee: kinderen, boodschappen, een laptoptas? Een stevige bagagedrager of een voordrager is dan belangrijker dan een sportieve houding.</p>
<p>Na die drie vragen blijven er meestal een paar modellen over. Zet ze naast elkaar op ${h.a('elektrische-fiets-vergelijken', 'de vergelijkingspagina')}, en kijk naar de kosten per jaar: een duurdere fiets met een grotere accu hoeft per jaar niet veel meer te kosten als u hem langer houdt.</p>
<h2>Waarom wij geen winnaar aanwijzen</h2>
<p>Een rangschikking zonder eigen testrit zou gissen zijn. Wij lezen wat fabrikanten publiceren, rekenen het om naar kosten en verbruik en laten zien waar de gegevens ontbreken. Zo kunt u een testuitslag van een consumentenorganisatie aanvullen met cijfers die u zelf kunt controleren.</p>`,
  },
  en: {
    slug: 'best-electric-bike', nav: 'Which e-bike suits me?', menu: 'Bike finder', card: 'From your trips to the type of bike and the models.',
    title: 'Best electric bike Netherlands 2026: choose by trips, budget',
    description: 'Best electric bike in the Netherlands 2026: not a test winner but the type that suits your trips, with the models within your budget from manufacturers’ data.',
    h1: 'The best electric bike: which one suits your trips and your budget?',
    intro: 'The best electric bike in the Netherlands is the one that fits your trips. Choose what you will mostly use the bike for and enter your budget. You see the models that fit, cheapest first, with a link to each model page.',
    resume: (h) => `There is no single best electric bike: what is best for a commuter riding twenty kilometres to work is useless for a parent with two toddlers. Test magazines pick a winner on points; we start from what you will use the bike for. That decides the type: a city or touring bike for most trips up to about fifteen kilometres, a cargo bike for children and shopping, a folding bike if you take the train, a speed pedelec for long rides if you accept a plate and a helmet, a fat bike or a mountain bike for those who want one. Within the type, budget decides, then the details: a low step-through, weight if you have to lift the bike, battery size if you ride far. This site lists ${h.M.MODELLEN.length} models with their figures as the manufacturer publishes them; the finder shows which fall within your budget. We take no money from any brand and rank no model higher for any reason other than price. <!--ex-->Choose a use to see the models.<!--/ex-->`,
    faqs: (h) => [
      { q: 'How much should I spend on a good e-bike in the Netherlands?', a: `Among the city bikes on this site, the lowest recommended price is ${h.eur(Math.min(...h.M.vanCategorie('stad').map((m) => m.prijs)))}. Above roughly three thousand euros you mainly pay for a larger battery, a belt instead of a chain or a stepless hub. They make the bike more comfortable and lower-maintenance, not necessarily better for short trips.` },
      { q: 'What do the Consumentenbond and ANWB tests say?', a: 'Those tests ride the bikes and score things such as handling, braking and range. They are useful measurements we do not make. We show what the manufacturer itself publishes and work out what a bike costs; put the two side by side before you choose.' },
      { q: 'Should I buy an e-bike in a shop or online?', a: 'Buying online is possible, and sometimes cheaper from direct sellers. A shop offers a test ride, fitting and maintenance close by. For a bike you use every day, the last point counts most: find out where you can take it when something breaks.' },
    ],
    body: (h) => `
<h2>Best electric bike by use: where to start</h2>
${tabel(h, false)}
<h2>Three questions that make the choice</h2>
<p>How far do you ride on an ordinary day? Up to about fifteen kilometres almost any battery will do; beyond that a battery of 600 Wh or more is pleasant, and above twenty kilometres a speed pedelec can save time. Do you have to lift the bike, up stairs or into a rack? Then weight matters more than the battery. And what do you carry: children, shopping, a laptop bag? A sturdy rear rack or front carrier then matters more than a sporty position.</p>
<p>After those three questions a few models usually remain. Set them side by side on ${h.a('elektrische-fiets-vergelijken', 'the comparison page')}, and look at the yearly cost: a dearer bike with a bigger battery need not cost much more a year if you keep it longer.</p>
<h2>Why we name no winner</h2>
<p>A ranking without our own test ride would be guesswork. We read what manufacturers publish, convert it into cost and consumption and show where data is missing. That lets you add figures you can check yourself to a consumer organisation’s test result.</p>`,
  },
});
