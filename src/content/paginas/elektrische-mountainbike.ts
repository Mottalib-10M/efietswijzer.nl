import { definePage } from '../../lib/guide-types';
import type { Model } from '../../lib/engine/params';
const kies = (m: Model) => m.categorie === 'mtb' || m.id.startsWith('specialized-turbo-tero');
export default definePage({
  id: 'elektrische-mountainbike', group: 'soorten', order: 4, galerie: kies, related: ['duel-specialized-turbo-levo-4-moustache-game-160', 'model-cube-ams-hybrid-one44', 'lichte-elektrische-fiets'], sources: ['rvoRegels', 'anwbOnderhoud'],
  nl: {
    slug: 'elektrische-mountainbike', nav: 'Elektrische mountainbike', menu: 'Mountainbike', card: 'Licht, zwaar of met spatborden: welke e-mtb past hier?',
    title: 'Elektrische mountainbike 2026: welke past in Nederland?',
    description: 'Elektrische mountainbike in 2026: lichte en zware modellen met foto, prijs, accu en gewicht, wat u in Nederland echt nodig hebt en waar u ermee mag rijden.',
    h1: 'Elektrische mountainbike: licht, zwaar of toch een toerfiets?',
    intro: 'Een elektrische mountainbike voor de Veluwe is een andere fiets dan een voor de Alpen. Vergelijk ze hier op gewicht, accu en prijs.',
    resume: (h) => { const l = h.M.vanCategorie('mtb'), s = [...l].sort((a, b) => a.gewicht! - b.gewicht!), t = h.M.model('specialized-turbo-tero'); return `Er zijn grofweg drie soorten elektrische mountainbikes. De zware heeft een motor met veel kracht en een accu van zeshonderd tot achthonderd wattuur, en is gemaakt om in de bergen omhoog te rijden. De lichte heeft een kleinere motor en accu en stuurt bijna als een gewone mountainbike; van de ${l.length} in ons overzicht weegt de ${h.naam(s[0])} met ${h.num(s[0].gewicht!, 1)} kilo het minst. De derde soort is een mountainbike met spatborden, drager en verlichting, die u ook naar het werk neemt. De Specialized Turbo Tero is daar een voorbeeld van en begint bij ${h.eur(t.prijs)}, een flink stuk onder de rest. Nederlandse routes zijn kort, vlak en zanderig. Daar hebt u een berijder met conditie of een lichte e-mtb voor nodig, en zelden een fiets van zesduizend euro met zestien centimeter veerweg. Gaat u elk jaar twee weken naar de Ardennen of Oostenrijk, dan verandert de rekening.`; },
    faqs: (h) => [
      { q: 'Mag een elektrische mountainbike op Nederlandse mtb-routes?', a: `Meestal wel, zolang de ondersteuning bij ${h.P.regels.ebike_max_kmh} km/h stopt, want dan is het een gewone fiets. De eigenaar van het terrein mag eigen regels stellen, en voor sommige gebieden hebt u een vignet nodig. Kijk op het bord bij het begin van de route. Een opgevoerde fiets is een bromfiets en mag het bos helemaal niet in.` },
      { q: 'Hoeveel onderhoud vraagt een volledig geveerde e-mountainbike?', a: 'Meer dan een stadsfiets. Een veervork en een demper moeten geregeld open voor nieuwe olie en afdichtingen, en ketting en remblokken slijten sneller door zand en kracht. Rijdt u vooral over bospaden, neem dan een fiets met alleen vering voor, een hardtail. Die is goedkoper, lichter en heeft minder draaipunten die speling krijgen.' },
      { q: 'Is een fatbike hetzelfde als een elektrische mountainbike?', a: `Nee. Een fatbike uit de webwinkel heeft dikke banden en een motor in het wiel, maar geen vering en remmen die voor afdalingen zijn gemaakt. In het bos hebt u er weinig aan. Voor fatbikes komt er bovendien een aparte categorie met een minimumleeftijd van ${h.P.regels.fatbike_min_leeftijd} jaar; een mountainbike hoort daar volgens de plannen niet automatisch bij.` },
    ],
    body: (h) => `
<h2>Een elektrische mountainbike voor Nederland kiezen</h2>
<p>Begin bij waar u rijdt. Voor een rondje van twee uur op de Veluwe of in Limburg volstaat een accu van 400 Wh. Een lichte fiets is dan leuker, want in bochten en over wortels voelt u elke kilo. De Cube AMS Hybrid ONE44 en de Stevens E-Maverick horen bij die soort. Wilt u een dag door heuvels rijden zonder naar de accu te kijken, dan komt u uit bij de Moustache Game 160 of de Specialized Turbo Levo 4. Die wegen zes tot acht kilo meer. Zet die twee naast elkaar in ${h.a('duel-specialized-turbo-levo-4-moustache-game-160', 'het duel Levo of Game')}.</p>
<h2>Eén fiets voor werk en bos</h2>
<p>Rijdt u vijf dagen naar kantoor en één dag door het bos, koop dan geen volledig geveerde mountainbike. U mist spatborden en verlichting en rijdt uw banden op asfalt kapot. Een Turbo Tero heeft grove banden, een verende vork en toch een drager. De Tero X heeft ook achtervering. Beide staan bij de foto’s, al zijn het volgens ons toerfietsen. Via ${h.a('fiets-van-de-zaak', 'uw werkgever')} kan dat ook, als u hem voor woon-werk gebruikt.</p>
<h2>Maat en proefrit</h2>
<p>Bij een mountainbike telt de lengte van het frame meer dan de hoogte. U staat vaak op de pedalen en moet de fiets onder u kunnen bewegen. Een rondje over de parkeerplaats zegt daar niets over. Huur daarom een keer een elektrische mountainbike bij een mtb-centrum; dat kost een paar tientjes en bespaart een misser van duizenden euro’s.</p>
<h2>Stalling en diefstal</h2>
<p>Deze fietsen zijn duur, licht te verkopen en zelden verzekerd via de inboedel. Zet hem binnen en vraag naar ${h.a('elektrische-fiets-verzekering', 'een fietsverzekering')} die ook op vakantie geldt. Let bij een camper of fietsendrager op de voorwaarden: sommige polissen dekken diefstal van een drager alleen overdag.</p>`,
  },
});
