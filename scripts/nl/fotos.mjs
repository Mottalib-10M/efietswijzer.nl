// Photos du catalogue : reports/…/photos-velos (94 vélos vérifiés, hors dépôt) → public/fotos/<id>.webp (900 × 675) et klein/ (450 × 338).
// Format 4:3 comme la plupart des originaux : le vélo entier reste visible sur la carte, au téléphone aussi. Une photo d'un autre
// format est posée entière sur son propre fond flouté ; `UIT` = recadrage [x, y, l, h] en fractions, pour les photos en hauteur ou avec bords vides.
import sharp from 'sharp'; import fs from 'node:fs'; import os from 'node:os';
const R = `${os.homedir()}/Documents/GitHub/reports/etude-ve-velo-pays-2026-12-12/photos-velos`;
const BRON = JSON.parse(fs.readFileSync('scripts/nl/fotos.json', 'utf8'));
const UIT = { 'cowboy-cross': [0, 0.08, 1, 0.82], 'isy-p12-adventure': [0.16, 0.16, 0.7, 0.79], 'isy-xxl-adventure': [0.14, 0.14, 0.76, 0.78], 'kalkhoff-entice-3': [0.18, 0.14, 0.7, 0.8] };
fs.mkdirSync('public/fotos/klein', { recursive: true });
const { modellen } = JSON.parse(fs.readFileSync('src/data/modellen.json', 'utf8'));
for (const f of fs.readdirSync('public/fotos')) if (f.endsWith('.webp') && !modellen.some((m) => m.foto.bestand === f)) fs.rmSync(`public/fotos/${f}`);
for (const m of modellen) {
  const src = `${R}/${BRON[m.id]}`, { width: W, height: H } = await sharp(src).metadata();
  let img = sharp(src);
  if (UIT[m.id]) { const [x, y, l, h] = UIT[m.id]; img = sharp(await img.extract({ left: Math.round(x * W), top: Math.round(y * H), width: Math.round(l * W), height: Math.round(h * H) }).toBuffer()); }
  const heel = await img.resize(900, 675, { fit: 'inside' }).toBuffer();
  const groot = await sharp(await sharp(heel).resize(900, 675, { fit: 'cover' }).blur(28).toBuffer()).composite([{ input: heel }]).png().toBuffer();
  await sharp(groot).webp({ quality: 78 }).toFile(`public/fotos/${m.foto.bestand}`);
  await sharp(groot).resize(450).webp({ quality: 74 }).toFile(`public/fotos/klein/${m.foto.bestand}`);
}
console.log(modellen.length, 'photos');
