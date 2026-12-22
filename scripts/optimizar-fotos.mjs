// Convierte a WebP (máx. 640 px de ancho) las fotos .jpg de public/exercises y
// borra el .jpg original. Correr después de agregar fotos nuevas.
// Uso: pnpm fotos
import sharp from "sharp";
import { readdir, unlink } from "node:fs/promises";

const dir = new URL("../public/exercises/", import.meta.url);
const jpgs = (await readdir(dir)).filter((f) => f.endsWith(".jpg"));

await Promise.all(
  jpgs.map(async (f) => {
    const origen = new URL(encodeURI(f), dir);
    const destino = new URL(encodeURI(f.replace(/\.jpg$/, ".webp")), dir);
    await sharp(origen.pathname)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(destino.pathname);
    await unlink(origen);
  }),
);
console.log(`✓ ${jpgs.length} fotos convertidas a WebP`);
