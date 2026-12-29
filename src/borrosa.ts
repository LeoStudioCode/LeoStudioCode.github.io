// Miniatura borrosa de unos 200 bytes, incrustada en la página: se ve al instante mientras llega la foto o el video.
import sharp from 'sharp';
export async function borrosa(ruta: string): Promise<string> {
  const b = await sharp(ruta).resize(20).webp({ quality: 35 }).toBuffer();
  return `url(data:image/webp;base64,${b.toString('base64')})`;
}
