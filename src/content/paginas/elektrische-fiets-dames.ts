import { definePage } from '../../lib/guide-types';
import type { Model } from '../../lib/engine/params';
const kies = (m: Model) => m.lage_instap && ['stad', 'toer'].includes(m.categorie);
export default definePage({
  id: 'elektrische-fiets-dames', group: 'kiezen', order: 4, galerie: kies, reeks: (r) => /lage instap/.test(r.info) && r.prijs <= 3500 && r.merk === 'Gazelle', related: ['gazelle-elektrische-fiets', 'lichte-elektrische-fiets', 'goedkope-elektrische-fiets'], sources: ['mGazelle', 'mCortina', 'bdFietsplan'],
  nl: {
    slug: 'elektrische-fiets-dames', nav: 'Elektrische fiets dames, lage instap', menu: 'Dames, lage instap', card: 'Fietsen met een laag frame, met foto, prijs en gewicht.',
    title: 'Elektrische fiets dames 2026: lage instap en middenmotor',
    description: 'Elektrische fiets dames 2026: modellen met lage instap en middenmotor naast elkaar, met foto, prijs en gewicht, plus waar u op let bij maat en zithouding.',
    h1: 'Elektrische fiets dames: modellen met een lage instap',
    intro: 'Een elektrische fiets voor dames is in de praktijk een fiets met een laag frame. Hier staan ze bij elkaar, te filteren op prijs, bereik en merk.',
    resume: (h) => { const l = h.M.MODELLEN.filter(kies), g = h.M.goedkoopste(l); return `Wie op een elektrische fiets voor dames zoekt, bedoelt meestal drie dingen: makkelijk opstappen, rechtop zitten en een fiets die niet te zwaar is. Het eerste regelt het frame. Een lage instap betekent dat u uw been niet over een stang hoeft te tillen, wat prettig is met een rok, met een kind achterop of met een stramme heup. Motor en accu zijn bij dames- en herenmodellen hetzelfde. In ons overzicht staan ${l.length} stads- en toerfietsen met een laag frame, en de goedkoopste met een gewone prijs is de ${g.wie.map(h.naam).join(' en de ')} (${h.eur(g.prijs)}). Het zijn bijna allemaal fietsen met een middenmotor, want die houdt het gewicht laag en in het midden. Dat stuurt rustiger bij langzaam rijden. Let dus minder op het woord dames en meer op de hoogte van de instap, op uw maat en op het gewicht, want een laag frame is vaak iets zwaarder dan een frame met een stang.`; },
    faqs: () => [
      { q: 'Hoe laag is een lage instap?', a: 'Daar bestaat geen norm voor. Merken noemen een fiets al zo als de bovenbuis schuin naar beneden loopt. Wilt u echt zonder optillen instappen, meet dan in de winkel van de grond tot het laagste punt van het frame. Onder de 45 centimeter stapt u er met een gewone pas doorheen. Let ook op de accu: zit die in de buis, dan is de instap soms hoger.' },
      { q: 'Welke maat damesfiets heb ik nodig?', a: 'Dat hangt af van uw beenlengte, niet van uw lengte. Meet op blote voeten van uw kruis tot de vloer en geef dat getal door. Op een e-bike wilt u bij stilstand met beide voeten de grond kunnen raken, omdat de fiets zwaarder is dan u gewend bent. Neem bij twijfel tussen twee maten de kleinste en zet het zadel hoger.' },
      { q: 'Is een middenmotor beter voor een damesfiets?', a: 'Voor de meeste ritten wel, omdat het gewicht laag zit en de hulp gelijkmatig komt. Een motor in het voorwiel is goedkoper maar trekt aan het stuur, wat u vooral op natte stenen merkt. Voor korte stukken door het dorp is dat geen bezwaar. Rijd beide een keer; het verschil voelt u in de eerste bocht.' },
    ],
    body: (h) => `
<h2>Elektrische fiets voor dames of heren: wat verschilt er echt?</h2>
<p>Alleen het frame, en soms het zadel en het stuur. Een herenframe met een stang is stijver en iets lichter, een laag frame stapt makkelijker in. Steeds meer merken laten de woorden dames en heren weg en schrijven ‘hoog’ en ‘laag’. Cortina merkt op dat veel vrouwen een hoog en veel mannen een laag frame kiezen. Zoek dus op lage instap, dan vindt u alles.</p>
<h2>Rechtop zitten of licht voorover</h2>
<p>Een hoog stuur dat naar u toe buigt geeft een rechte rug en veel overzicht. Dat is fijn in de stad en vermoeiend tegen de wind in, want u vangt meer lucht. Voor ritten van meer dan een half uur zit u beter met een lichte hoek. Een verstelbare stuurpen lost dat op zonder dat u een andere fiets hoeft te kopen.</p>
<h2>Gewicht: de vergeten vraag</h2>
<p>Een stadsfiets met lage instap en een accu van vijfhonderd wattuur weegt al snel 25 tot 30 kilo. Bij het fietsen merkt u dat niet. Wel als hij omvalt, als u hem uit een rek trekt of een drempel op moet. Probeer in de winkel of u hem op de standaard krijgt zonder hulp. Lukt dat niet, kijk dan bij ${h.a('lichte-elektrische-fiets', 'lichte elektrische fietsen')}; ook daar zijn er met een laag frame.</p>
<h2>Merken die u hier niet met foto ziet</h2>
<p>Gazelle verkoopt bijna alles ook met lage instap; de modellen tot ${h.eur(3500)} staan in de tabel op deze pagina en de rest op ${h.a('gazelle-elektrische-fiets', 'de Gazelle-pagina')}. Cortina heeft van de meeste modellen een laag frame, zie ${h.a('cortina-elektrische-fiets', 'de prijzen van Cortina')}. Batavus en Sparta maken veel damesfietsen, maar hun sites gaven ons geen prijzen. Die twee vergelijkt u dus beter in de winkel.</p>`,
  },
});
