// Photos des fiches : du dossier de relevé (reports/…/photos, hors dépôt) vers public/fotos/<id>.webp, 900 × 600.
// `foto.uitsnede` = [x, y, l, h] en fractions de l'image (recadrage sur le modèle), `foto.afdekken` = zones masquées
// (texte d'un stand), `foto.passend` = image entière sur fond blanc au lieu d'un recadrage (§19 : adaptation déclarée).
import sharp from 'sharp'; import fs from 'node:fs'; import os from 'node:os';
const R = `${os.homedir()}/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/construction/efietswijzer/photos`;
const { modellen } = JSON.parse(fs.readFileSync('src/data/modellen.json', 'utf8'));
const extra = Object.fromEntries(JSON.parse(fs.readFileSync('scripts/nl/modellen-extra.json', 'utf8')).map((e) => [e.id, e]));
fs.mkdirSync('public/fotos', { recursive: true });
for (const m of modellen) {
  const e = extra[m.id] ?? {}, src = `${R}/${m._bron_foto}`;
  let img = sharp(src).rotate();
  const { width: W, height: H } = await sharp(src).metadata();
  if (e.afdekken) {
    const lagen = e.afdekken.map(([x, y, l, h, kleur]) => ({ input: { create: { width: Math.round(l * W), height: Math.round(h * H), channels: 3, background: kleur } }, left: Math.round(x * W), top: Math.round(y * H) }));
    img = sharp(await img.composite(lagen).toBuffer());
  }
  if (e.uitsnede) { const [x, y, l, h] = e.uitsnede; img = sharp(await img.extract({ left: Math.round(x * W), top: Math.round(y * H), width: Math.round(l * W), height: Math.round(h * H) }).toBuffer()); }
  await img.resize(900, 600, e.passend ? { fit: 'contain', background: '#ffffff' } : { fit: 'cover' }).webp({ quality: 80 }).toFile(`public/fotos/${m.foto.bestand}`);
  console.log('✓', m.foto.bestand);
}
