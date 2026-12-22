/**
 * Datos del usuario en localStorage, por perfil: `rutina:<nombre>:<perfil>`.
 * Todo vive en el dispositivo; la copia de seguridad (Respaldo.astro) exporta
 * e importa las claves que empiezan por PREFIJO.
 */
export const PREFIJO = "rutina:";

export const perfil = (): string => document.documentElement.dataset.profile ?? "andrey";

export const clave = (nombre: string): string => `${PREFIJO}${nombre}:${perfil()}`;

/** Lee JSON; si no existe o está dañado devuelve `porDefecto`. */
export function leer<T>(k: string, porDefecto: T): T {
  try {
    return (JSON.parse(localStorage.getItem(k) ?? "null") as T | null) ?? porDefecto;
  } catch {
    return porDefecto;
  }
}

/** Guarda JSON. Devuelve false si el navegador no dejó (modo privado, sin espacio). */
export function guardar(k: string, valor: unknown): boolean {
  try {
    localStorage.setItem(k, JSON.stringify(valor));
    // Pide que el navegador no borre los datos por falta de espacio.
    navigator.storage?.persist?.().catch(() => {});
    return true;
  } catch {
    return false;
  }
}
