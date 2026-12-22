/**
 * Doble progresión: primero suben las repeticiones dentro del rango y, cuando
 * todas las series llegan al tope, sube el peso.
 */
export interface Meta {
  series: number;
  min: number;
  max: number;
  unidad: "reps" | "s" | "m";
}

export interface Registro {
  kg: number;
  /** Repeticiones (o segundos) por serie. Los registros viejos no las tienen. */
  reps?: number[];
  fecha: string;
}

export interface Entrada extends Registro {
  historial: Registro[];
}

export type Veredicto = "subir" | "repetir" | "bajar";

/** "4 × 8–10", "3 × 30 s / lado", "3 × 12 por pierna" → meta. null si no son series × reps. */
export function leerMeta(reps: string): Meta | null {
  const m = reps.match(/^(\d+)\s*×\s*(\d+)(?:\s*[–-]\s*(\d+))?\s*(s|m)?(?=\s|$)/);
  if (!m) return null;
  const min = Number(m[2]);
  return {
    series: Number(m[1]),
    min,
    max: m[3] ? Number(m[3]) : min,
    unidad: (m[4] as "s" | "m" | undefined) ?? "reps",
  };
}

/** Qué hacer la próxima vez, según el último registro. null si no hay reps anotadas. */
export function veredicto(r: Registro | undefined, meta: Meta | null): Veredicto | null {
  if (!meta || !r?.reps?.length) return null;
  if (r.reps.length >= meta.series && r.reps.every((n) => n >= meta.max)) return "subir";
  // La primera serie es la más fresca: si ni esa llega al mínimo, el peso sobra.
  if (r.reps[0] < meta.min) return "bajar";
  return "repetir";
}

/** Agrega un registro; si ya había uno del mismo día, lo corrige en vez de duplicarlo. */
export function anotar(previa: Entrada | undefined, nuevo: Registro, max = 60): Entrada {
  const historial = (previa?.historial ?? []).filter((r) => r.fecha !== nuevo.fecha);
  return { ...nuevo, historial: [...historial, nuevo].slice(-max) };
}
