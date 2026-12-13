import { definePage } from '../../lib/guide-types';
import { reeks } from '../../lib/merken';
const C = reeks('cortina-elektrische-fiets'), p = (n: string) => C.find((r) => r.naam === n)!.prijs;
export default definePage({
  id: 'cortina-elektrische-fiets', group: 'merken', order: 3, reeks: (r) => r.merk === 'Cortina', related: ['elektrische-fiets-dames', 'goedkope-elektrische-fiets', 'longtail-fiets'], sources: ['mCortina', 'bdFietsplan', 'anwbOnderhoud'],
  nl: {
    slug: 'cortina-elektrische-fiets', nav: 'Cortina elektrische fiets', menu: 'Cortina', card: 'E-U4, E-Common, E-Blau: prijs en motor per model.',
    title: 'Cortina elektrische fiets 2026: prijs per model vergeleken',
    description: 'Cortina elektrische fiets 2026: de negen modellen met vanafprijs, van E-Tide en E-U4 tot E-Common, met de plaats van de motor en de kosten via uw werkgever.',
    h1: 'Cortina elektrische fiets: van E-U4 tot E-Common, wat kost elk model?',
    intro: 'Een Cortina elektrische fiets is er in negen modellen. Kies wat u wilt uitgeven en zie welke overblijven, met motor, bereik en vanafprijs.',
    resume: (h) => `Cortina is bekend van de transportfiets die half studerend Nederland rijdt, en dat idee zit ook in de elektrische modellen: een stevig frame, een rek voor een krat en een lage instap. De reeks telt negen modellen tussen ${h.eur(p('E-Tide'))} en ${h.eur(p('E-Common'))}, en dat is smal. U kiest dus minder op prijs dan op gebruik. De E-U4 Transport is de klassieker met rek voorop; de E-U4 Next is dezelfde gedachte met de accu weggewerkt in het frame. De E-Blau, de E-Lett en de E-Nite zijn strakker, met een bereik dat volgens Cortina rond de negentig tot honderd kilometer stopt. De E-Common is de allrounder voor langere ritten, met een Bosch-motor bij de trapas. Van twee modellen bestaat een Family-uitvoering met een verlengde achterkant voor kinderen. Wie twijfelt, begint bij de vraag of er iets mee moet: een krat, een kind of alleen uzelf.`,
    faqs: (h) => [
      { q: 'Wat is het verschil tussen de Cortina E-U4 Transport en de E-U4 Next?', a: `Vooral waar de accu zit. Bij de Next (vanaf ${h.eur(p('E-U4 Next'))}) is hij in het frame weggewerkt, samen met de verlichting; bij de klassieke Transport (vanaf ${h.eur(p('E-U4 Transport'))}) niet. De gewone Transport is er bovendien met een motor in het voorwiel of in het midden. Vraag bij een lage prijs dus welke van de twee u krijgt.` },
      { q: 'Welke Cortina is geschikt om kinderen mee te nemen?', a: `De E-U4 Transport Family (vanaf ${h.eur(p('E-U4 Transport Family'))}) en de E-Common Family (vanaf ${h.eur(p('E-Common Family'))}) hebben een verlengd frame, zodat er achterop meer plaats is. Het merk noemt op de overzichtspagina geen aantal kinderen. Vraag de winkel hoeveel kilo de drager mag hebben en welk zitje erop klikt; veel Cortina’s gebruiken een drager met MIK-HD.` },
      { q: 'Verkoopt Cortina ook aan heren?', a: 'Ja. De meeste modellen zijn er met een hoog en een laag frame, en de E-Nite is door het merk bedoeld als fiets om te delen. Cortina schrijft zelf dat u veel vrouwen op een hoog en veel mannen op een laag frame ziet. Let op uw lengte en op hoe makkelijk u opstapt, niet op de naam van het frame.' },
    ],
    body: (h) => `
<h2>Cortina elektrische fiets met voorwielmotor of middenmotor</h2>
<p>De goedkoopste modellen van Cortina hebben soms de motor in het voorwiel. Dat rijdt prima op droge, vlakke wegen, maar op natte bladeren of in een bocht met een zware krat voorop voelt u het wiel trekken. Een motor bij de trapas merkt u minder en hij werkt beter samen met uw versnellingen. Cortina noemt een voorwiel-, een midden- en een achterwielmotor in zijn reeks; de E-Lett heeft als enige een motor achter en geen versnellingen. Maak dus niet alleen een rondje om de winkel, maar rijd ook een brug op.</p>
<h2>Riem of ketting</h2>
<p>De E-Blau en de E-Lett hebben een riem in plaats van een ketting. Een riem roest niet, hoeft geen olie en maakt geen broekspijpen vuil. Staat de fiets het hele jaar buiten, dan scheelt dat werkplaatsbezoek. De ANWB rekent voor een gewone beurt aan een e-bike op ${h.eur(h.P.kosten.onderhoud_min)} tot ${h.eur(h.P.kosten.onderhoud_max)}. Een riem is duurder als hij kapotgaat, maar dat gebeurt zelden.</p>
<h2>Wat wij niet weten</h2>
<p>Cortina toont op de overzichtspagina vanafprijzen, dus met de kleinste accu. Hoe groot die is en wat de fiets weegt, staat per uitvoering en hebben wij niet overgenomen. Vraag die twee getallen in de winkel: het merk schrijft zelf dat een elektrische fiets gemiddeld tussen de 20 en 28 kilo weegt. Er is ook geen vrije foto van de huidige modellen, en daarom ziet u hier een tabel en geen fotokaarten. Een fiets met lage instap van een ander merk, mét foto, vindt u bij ${h.a('elektrische-fiets-dames', 'de elektrische fietsen met lage instap')}.</p>
<h2>Nieuw of tweedehands</h2>
<p>Van de oudere E-U4’s worden er veel doorverkocht. Let dan vooral op de accu, want een fiets van vijf jaar oud kan een nieuwe nodig hebben. Wat een redelijke prijs is, rekent u uit op ${h.a('elektrische-fiets-tweedehands', 'de pagina over tweedehands')}.</p>`,
  },
});
