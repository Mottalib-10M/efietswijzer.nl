import { definePage } from '../../lib/guide-types';
import type { Model } from '../../lib/engine/params';
const LICHT = 20, kies = (m: Model) => !!m.gewicht && m.gewicht <= LICHT;
export default definePage({
  id: 'lichte-elektrische-fiets', group: 'kiezen', order: 5, galerie: kies, related: ['elektrische-vouwfiets', 'tenways', 'elektrische-fiets-dames'], sources: ['rvoRegels', 'mTenways'],
  nl: {
    slug: 'lichte-elektrische-fiets', nav: 'Lichte elektrische fiets', menu: 'Licht, tot 20 kilo', card: 'E-bikes tot 20 kilo, met en zonder lage instap.',
    title: 'Lichte elektrische fiets 2026: modellen onder de 20 kilo',
    description: 'Lichte elektrische fiets in 2026: alle modellen tot 20 kilo in ons overzicht, met foto, prijs en accu, wat u ervoor inlevert en hoe merken het gewicht meten.',
    h1: 'Lichte elektrische fiets: welke wegen minder dan 20 kilo?',
    intro: 'Een lichte elektrische fiets tilt u zelf een trap op of op een drager. Deze modellen wegen volgens het merk hoogstens twintig kilo.',
    resume: (h) => { const l = h.M.MODELLEN.filter(kies).sort((a, b) => a.gewicht! - b.gewicht!), v = l[0], g = h.M.goedkoopste(l); return `De meeste elektrische fietsen wegen tussen de 23 en 30 kilo. Er zijn er een paar die er ver onder blijven: in ons overzicht ${l.length} van de ${h.M.MODELLEN.length}. De lichtste is de ${h.naam(v)} met ${h.num(v.gewicht!, 1)} kilo, al meet het merk die zonder accu. De goedkoopste met een gewone prijs is de ${g.wie.map(h.naam).join(' en de ')} voor ${h.eur(g.prijs)}. Licht zijn heeft een prijs, en die betaalt u op twee manieren. Of u levert in op accu en versnellingen, zoals bij de stadsfietsen met riem, of u betaalt voor een duur frame van carbon of dun aluminium. Een lichte elektrische fiets is daarom niet voor iedereen de beste. U hebt er iets aan als u hem geregeld tilt: naar een bovenwoning, in de trein, op een fietsendrager achter de auto of camper. Staat hij altijd in een schuur op de begane grond, dan koopt u voor hetzelfde geld meer bereik en meer gemak bij een zwaardere fiets.`; },
    faqs: () => [
      { q: 'Telt het gewicht met of zonder accu?', a: 'Dat verschilt per merk, en veel merken zeggen het niet. Een accu weegt ongeveer twee tot drieënhalve kilo, dus dat maakt uit. Wij schrijven bij elk model over wat het merk erover zegt en geven geen oordeel als de ene fiets met en de andere zonder accu is gewogen. Moet u precies weten wat u tilt, neem dan een weegschaal mee.' },
      { q: 'Wat is een geschikte lichte e-bike voor ouderen?', a: 'Kijk eerst naar de instap en dan naar het gewicht. Een fiets van negentien kilo met een stang is lastiger dan een van drieëntwintig kilo met een laag frame. Fijn zijn ook een stuur dat dichtbij staat en remmen die licht knijpen. Laat iemand de accu eruit halen voordat u de fiets tilt; dat scheelt meteen een paar kilo.' },
      { q: 'Mag een lichte elektrische fiets op een fietsendrager achter de auto?', a: 'Ja, als u onder het maximum van de drager en van de trekhaak blijft. Beide staan op een plaatje of in de handleiding. Twee gewone e-bikes van 27 kilo zijn voor veel dragers al te zwaar, twee lichte niet. Haal de accu’s eraf en leg ze in de auto: dat is lichter en beter voor de contacten.' },
    ],
    body: (h) => `
<h2>Lichte elektrische fiets kiezen: drie soorten</h2>
<p>De eerste soort is de stadsfiets met riem en zonder versnellingen, zoals de Tenways CGO600 Pro. Eenvoudig, betaalbaar en gemaakt voor vlakke wegen. De tweede is de sportieve stadsfiets met een dun frame en een derailleur, zoals de Ampler Nova Pro en de Hercules Futura SL. Die rijdt ook boven de 25 kilometer per uur nog licht, en dat is precies waar een zware e-bike tegenvalt. De derde is de lichte mountainbike, met een kleinere motor dan de zware modellen. Wie met ${h.a('elektrische-vouwfiets', 'een vouwfiets')} reist, vindt er daarvan ook twee in de lijst.</p>
<h2>Wat u inlevert voor minder kilo’s</h2>
<p>De accu is meestal tussen de 336 en 400 Wh, tegen 500 tot 800 bij een gewone toerfiets. Voor een rit van tien kilometer heen en terug maakt dat niets uit. Een drager, spatborden en vaste verlichting ontbreken soms, en met die onderdelen erbij komt er gauw een kilo of twee bij. Vergelijk dus een fiets met drager niet met een kale. Er is één uitzondering in ons overzicht: de i:SY SkyFly E5 heeft een laag frame, een grote accu en een sterke motor, en blijft toch onder de twintig kilo. Daar betaalt u dan ook bijna zesduizend euro voor.</p>
<h2>Wat de merken over het gewicht zeggen</h2>
<p>Het getal op de kaart is niet altijd op dezelfde manier gemeten. Daarom staat hier per fiets wat het merk erbij schrijft. Bij de vouwfiets van Brompton moet u de accu er nog bij optellen; bij i:SY zit hij er al in, met een marge van tien procent naar boven of beneden.</p>
${h.table(['Fiets', 'Gewicht', 'Volgens het merk', 'Accu'], h.M.MODELLEN.filter(kies).sort((a, b) => a.gewicht! - b.gewicht!).map((m) => [h.fiche(m), `${h.num(m.gewicht!, 1)} kg`, m.gewicht_toelichting!.nl, `${h.num(m.wh[0])} Wh`]), 'Fietsen tot 20 kilo, lichtste eerst')}
<p>Scheelt het maar een halve kilo, laat het dan niet beslissen. Framemaat, banden en een drager verschuiven het gewicht meer dan het verschil tussen twee namen in deze tabel. Wie echt op het gewicht koopt, vraagt de winkel om precies de fiets die meegaat even aan de weegschaal te hangen, mét slot en drager.</p>
<h2>Nog lichter dan deze lijst</h2>
<p>Tenways geeft voor de gewone CGO600 ongeveer vijftien kilo op. Wij hebben er geen vrije foto van, dus hij staat alleen in de tabel op ${h.a('tenways', 'de pagina over Tenways')}. Ook Specialized maakt lichte versies van zijn bekende fietsen, onder de naam SL. Zoekt u nog minder gewicht, dan komt u uit bij racefietsen met hulpmotor, en dat is een ander soort fiets met een andere prijs.</p>
<h2>Voor de camper of de caravan</h2>
<p>Wie een fiets zoekt voor op reis, kijkt naar het laadvermogen van de camper en niet alleen naar de drager. Achter de achteras telt elke kilo zwaarder, omdat hij de voorkant optilt. Twee lichte fietsen in plaats van twee gewone schelen daar al gauw vijftien tot twintig kilo. Een vouwfiets mag binnen mee en staat dan droog. Denk op de camping aan het stopcontact: een kleine accu is in een halve nacht vol, ook als u maar weinig ampère hebt. En neem de sleutel van de accu mee, want zonder sleutel krijgt u hem er niet uit.</p>
<h2>Test het zelf: de trap</h2>
<p>Til de fiets in de winkel met één hand aan de bovenbuis en loop tien passen. Houdt u dat vol, dan lukt een trap ook. Bij een laag frame is er geen handige plek om te pakken, en dan voelt negentien kilo zwaarder dan het is. Vraag de verkoper waar hij zou tillen.</p>`,
  },
});
