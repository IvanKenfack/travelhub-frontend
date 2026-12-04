// Vercel refuse les requêtes de plus de 4,5 Mo
const MAX_SIZE = 4 * 1024 * 1024;

export const IMAGE_EXTENSIONS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;
export type ImageType = keyof typeof IMAGE_EXTENSIONS;
export const IMAGE_TYPES = Object.keys(IMAGE_EXTENSIONS) as ImageType[];

const WRONG_TYPE = "Formats acceptés : JPG, PNG et WebP.";

/** Vérification rapide, dans le navigateur puis sur le serveur. Renvoie le message d'erreur. */
export function validateImage(file: File): string | undefined {
  if (file.size === 0) return "Ce fichier est vide.";
  if (file.size > MAX_SIZE) return "L’image dépasse 4 Mo.";
  if (!IMAGE_TYPES.includes(file.type as ImageType)) return WRONG_TYPE;
}

/**
 * Le type annoncé par le navigateur vient du nom du fichier : un .html renommé en .jpg passerait.
 * Les premiers octets indiquent le vrai format.
 */
export function detectImageType(bytes: Uint8Array): ImageType | null {
  const text = (start: number, end: number) => String.fromCharCode(...bytes.subarray(start, end));
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (text(0, 8) === "\x89PNG\r\n\x1a\n") return "image/png";
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "image/webp";
  return null;
}
