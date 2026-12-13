import { definePage } from '../../lib/guide-types';
import { model } from '../../lib/engine/fiets';
const S6 = model('vanmoof-s6');
export default definePage({
  id: 'vanmoof', group: 'merken', order: 4, galerie: (m) => m.merk === 'VanMoof', reeks: (r) => r.merk === 'VanMoof', related: ['tenways', 'elektrische-fiets-verzekering', 'elektrische-fiets-tweedehands'], sources: ['mVanmoof', 'anwbOnderhoud', 'bdFietsplan'],
  nl: {
    slug: 'vanmoof', nav: 'VanMoof', menu: 'VanMoof', card: 'S6, S5 en A5: wat is nog te koop en met wie vergelijkt u hem?',
    title: 'VanMoof 2026: prijs van de S6 en wat er nog te koop is',
    description: 'VanMoof in 2026: de S6 met prijs, accu en bereik, waarom de S5 en A5 online zijn uitverkocht, wat u bij een tweedehands VanMoof nakijkt en de alternatieven.',
    h1: 'VanMoof: wat is er in 2026 nog te koop, en wat kost het?',
    intro: 'Een VanMoof kopen betekent in 2026 vooral: de S6. Zet hem naast een andere stadsfiets, of kijk wat er van de S5 en de A5 over is.',
    resume: (h) => `VanMoof ging in juli 2023 failliet en werd eind augustus van dat jaar overgenomen. Sindsdien is de reeks klein: op 13 december 2026 verkocht de Nederlandse webwinkel nog één model, de S6, voor ${h.eur(S6.prijs)}. De S5 en de A5 met lage instap stonden er als uitverkocht bij. De S6 heeft een accu van ${h.num(S6.wh[0])} Wh, een motor in het voorwiel en een naaf die vanzelf schakelt, en weegt volgens het merk ${h.num(S6.gewicht!, 1)} kilo. Wat een VanMoof anders maakt, is niet de rit maar de beveiliging: een slot in het achterwiel, een alarm en plaatsbepaling op uw telefoon. Dat is de reden om hem te kiezen en ook de reden om even na te denken. Bijna alles aan de fiets is eigen ontwerp, dus voor reparaties hebt u iemand nodig die het merk kent. Zoek die eerst, en kijk daarna naar de prijs en naar wat andere merken voor hetzelfde geld bieden.`,
    faqs: (h) => [
      { q: 'Wie repareert een VanMoof na het faillissement?', a: 'Het merk werkt met aangesloten werkplaatsen; welke dat zijn, staat op de site van VanMoof en verandert. Bel er een voordat u koopt en vraag naar de wachttijd en of onderdelen voor úw model op voorraad zijn. Banden en remmen kan een gewone fietsenmaker doen. Voor de motor, het slot en de elektronica is dat meestal niet zo.' },
      { q: 'Waar let ik op bij een tweedehands VanMoof?', a: 'Laat de verkoper de fiets in de app van zijn account halen waar u bij staat, want anders krijgt u hem niet van het slot. Vraag de aankoopbon, test het schakelen en laad de accu een keer vol. Bij de S3 en X3 zit de accu vast in het frame; is hij op, dan is vervangen duur. Vraag ook of er openstaande reparaties zijn.' },
      { q: 'Mag ik een VanMoof opvoeren?', a: `Nee, niet op de openbare weg. Een e-bike mag u ondersteunen tot ${h.P.regels.ebike_max_kmh} km/h. Zet u hem in een app sneller, dan is het voor de wet een bromfiets zonder kenteken. Daar staat ${h.eur(h.P.regels.boete_opgevoerd)} boete op, en bij een ongeluk kan de verzekeraar de schade op u verhalen.` },
    ],
    body: (h) => `
<h2>VanMoof S6, S5 of A5: de verschillen</h2>
<p>De S6 is de opvolger van de S5 en heeft dezelfde rechte bovenbuis met lampen erin. Er is ook een S6 Open, met een lager frame en kleinere wielen, die volgens VanMoof een kilo minder weegt; de prijs daarvan konden wij niet lezen. De A5 was het model met de laagste instap. Hij is online uitverkocht; een winkel of een partij gereviseerde fietsen kan er nog een hebben. Van de S5 en de A5 tonen wij daarom alleen wat het merk nog vermeldt, zonder prijs.</p>
<p>Voor de S6 noemt VanMoof ${h.num(S6.bereik_min!)} kilometer op vol vermogen en ${h.num(S6.bereik_max!)} in de zuinigste stand. Plan met het eerste getal. De accu zit vast, dus u laadt waar de fiets staat. Woont u op drie hoog zonder stopcontact in de berging, dan is dit niet uw fiets.</p>
<h2>Wat kiest u als u twijfelt?</h2>
<p>Het gaat meestal tussen VanMoof en drie andere stadsfietsen. Met ${h.a('duel-vanmoof-s6-cowboy-cross', 'de Cowboy Cross')} krijgt u een grotere accu en een drager. ${h.a('duel-vanmoof-s6-tenways-cgo009', 'De Tenways CGO009')} kost ruim duizend euro minder en heeft minder techniek aan boord. En ${h.a('duel-vanmoof-s6-ampler-nova-pro', 'de Ampler Nova Pro')} is bijna zes kilo lichter voor een vergelijkbaar bedrag. Elk van die drie duels zet de cijfers met foto naast elkaar.</p>
<h2>Verzekeren hoort erbij</h2>
<p>Een bekende fiets is een gewilde fiets. VanMoof bouwt een alarm en plaatsbepaling in, maar een verzekeraar wil meestal ook een goedgekeurd extra slot en een aankoopbewijs. Vraag de premie op voordat u koopt, want voor dure e-bikes in de grote steden loopt die op. Wat een verzekering u per jaar kost tegenover wat de fiets nog waard is, rekent u uit op ${h.a('elektrische-fiets-verzekering', 'de verzekeringspagina')}. Via ${h.a('fiets-van-de-zaak', 'een fietsplan')} zit de verzekering vaak in de lease.</p>`,
  },
});
