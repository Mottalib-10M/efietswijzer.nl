/** Titels en omschrijvingen op de lengte van §11 (titel 50-60, omschrijving 150-160 tekens). */
export const kies = (opties: string[], min: number, max: number) => opties.find((o) => o.length >= min && o.length <= max) ?? [...opties].sort((a, b) => Math.abs(a.length - (min + max) / 2) - Math.abs(b.length - (min + max) / 2))[0];
/** Kern plus aanvullingen, zo gekozen dat het geheel tussen 150 en 160 tekens valt. */
export function vul(kern: string, extra: string[]): string {
  for (let mask = 0; mask < 1 << extra.length; mask++) {
    const d = `${kern}${extra.filter((_, i) => mask & (1 << i)).join('')}.`;
    if (d.length >= 150 && d.length <= 160) return d;
  }
  return `${kern}.`;
}
