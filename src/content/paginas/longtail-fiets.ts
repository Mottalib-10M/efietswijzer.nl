import { definePage } from '../../lib/guide-types';
const ids = (h: { M: typeof import('../../lib/engine/index') }) => h.M.vanCategorie('longtail');
export default definePage({
  id: 'longtail-fiets', group: 'soorten', order: 2, galerie: 'longtail', reeks: (r) => /^(Longtail|Breeze|E-U4 Transport Family|E-Common Family|Makki (Urban|Travel))$/.test(r.naam), related: ['elektrische-bakfiets', 'duel-urban-arrow-family-tern-gsd', 'duel-tern-quick-haul-tern-quick-haul-long'], sources: ['rvoHelm', 'mUrban', 'mTenways', 'bdFietsplan'],
  nl: {
    slug: 'longtail-fiets', nav: 'Longtail fiets', menu: 'Longtail', card: 'Kinderen achterop op een lange drager: prijs en gewicht.',
    title: 'Longtail fiets 2026: elektrische modellen voor 2 kinderen',
    description: 'Longtail fiets in 2026: elektrische modellen met lange drager voor één of twee kinderen, met foto, prijs, accu en gewicht, en het verschil met een bakfiets.',
    h1: 'Longtail fiets: kinderen achterop zonder bakfiets',
    intro: 'Een longtail fiets heeft een verlengde drager waarop kinderen of tassen passen. Vergelijk de elektrische modellen op prijs, gewicht en aantal kinderen.',
    resume: (h) => { const l = ids(h), g = h.M.goedkoopste(l), twee = l.filter((m) => (m.kinderen ?? 0) >= 2); return `Een longtail fiets rijdt als een gewone fiets, maar heeft achter het zadel een drager die lang en sterk genoeg is voor één of twee kinderen. Hij is korter en lichter dan een bakfiets en past vaak nog in een gewone stalling. In ons overzicht staan ${l.length} elektrische transportfietsen van dit type, en de goedkoopste met een gewone prijs is de ${g.wie.map(h.naam).join(' en de ')} (${h.eur(g.prijs)}). Voor ${twee.length} daarvan noemt het merk plaats voor twee kinderen: ${twee.map(h.naam).join(', ')}. Bij de rest is het er één of staat het niet op de pagina. Dat verschil is het eerste waar u op kiest. Daarna telt het gewicht dat op de drager mag, want daar horen ook het zitje en de tassen bij. Kinderen achterop zitten hoger dan in een bak, dus stilstaan vraagt in het begin aandacht. Een brede dubbele standaard, waarop de fiets recht blijft staan bij het instappen, is daarom belangrijker dan een sterkere motor.`; },
    faqs: (h) => [
      { q: 'Kunnen er drie kinderen op een longtail?', a: 'Niet achterop bij de modellen die wij volgen: de merken noemen er één of twee. Met een derde kind komt u uit bij een zitje voorop, als het frame daarvoor geschikt is, of bij een bakfiets. Vraag het de fabrikant en reken het gewicht na. Drie kinderen met hun tassen wegen samen al snel zestig kilo, en dan zit u bij veel fietsen aan de grens.' },
      { q: 'Vanaf welke leeftijd mag een kind op een longtail?', a: 'Dat hangt af van het zitje. Een baby die nog niet los zit, kan er niet op; die hoort in een bak met een speciale schaal. Een kind dat goed zelf zit, gaat in een zitje met gordel. Grotere kinderen kunnen op een kussen met voetsteunen en een beugel om zich vast te houden. Kijk op het zitje welk gewicht is toegestaan.' },
      { q: 'Moet een kind achterop een helm dragen?', a: `Nu niet. Volgens het voorstel van 13 november 2026 geldt vanaf ${h.date(h.P.regels.helm_start)} een helmplicht voor iedereen onder de ${h.P.regels.helm_plicht_tot} op een elektrische fiets, en dan ook voor wie achterop zit. Het moet nog door de Tweede en de Eerste Kamer. Koop de helm toch alvast: aan te raden is hij nu ook.` },
    ],
    body: (h) => `
<h2>Longtail fiets of bakfiets: waar ligt de grens?</h2>
<p>Hebt u een baby, veel spullen of een hond, dan wint de bak. Zijn de kinderen drie jaar of ouder en moet de fiets door een smalle poort, dan wint de longtail. Hij stuurt ook sneller: wie van een gewone fiets komt, is er in een middag aan gewend. Het nadeel is regen, want een huif achterop is minder goed dan een tent over een bak. De cijfers van de twee bekendste staan naast elkaar in ${h.a('duel-urban-arrow-family-tern-gsd', 'Urban Arrow Family of Tern GSD')}.</p>
<h2>Kort of lang: let op de maten</h2>
<p>Merken gebruiken het woord longtail ook voor fietsen met een drager die maar iets langer is. Tern noemt de Quick Haul zelf compact: daar past één kind op. De Quick Haul Long en de GSD zijn de echte lange. Meet de plek waar de fiets komt te staan en tel er een halve meter bij, want u moet er ook nog naast kunnen staan om de kinderen vast te maken. Een paar modellen kunnen rechtop op hun achterkant staan, en dat scheelt in een gang.</p>
<h2>Het zware deel zit niet in de prijs</h2>
<p>Zitjes, voetplanken, een rand om de drager en een regenhoes koopt u meestal los. Reken op een paar honderd euro en vraag een prijs voor de complete fiets. Sommige merken gebruiken een eigen maat voor de rails op de drager. Het zitje van uw oude fiets past dan niet, dus neem het mee naar de winkel.</p>
<h2>Via uw werkgever</h2>
<p>Een longtail is voor de belasting een gewone fiets. Brengt u er de kinderen mee weg en rijdt u daarna door naar kantoor, dan kan hij als ${h.a('fiets-van-de-zaak', 'fiets van de zaak')} en betaalt u alleen belasting over ${h.P.fiscaal.bijtelling_pct}% van de adviesprijs. Voor een fiets van ${h.eur(5399)} is dat ongeveer ${h.eur(h.M.bijtelling({ prijs: 5399, loon: h.P.exemple.valeurs.loon, eigenBijdrageJaar: 0, jaar: '2026' }).perMaand, 2)} per maand.</p>`,
  },
});
