/** Accepte seulement un chemin interne, pour empêcher une redirection vers un autre site */
export function safePath(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  // « //site.com » et « /\site.com » désignent un autre domaine, et les navigateurs
  // ignorent les tabulations et retours à la ligne
  return /^\/(?![/\\])[^\t\r\n]*$/.test(value) ? value : undefined;
}
