import { diasEntre } from "./fecha.ts";

export interface Medida {
  fecha: string;
  kg: number;
  /** Contorno a la altura del ombligo, en cm. */
  cintura?: number;
}

export interface Tendencia {
  dias: number;
  kgSemana: number;
  /** Cambio total de cintura en el periodo; null si falta alguna de las dos medidas. */
  cintura: number | null;
}

/** ~2 g por kg de peso, redondeado a 5 g: cubre ganar músculo y cuidarlo al definir. */
export const metaProteina = (kg: number): number => Math.round((kg * 2) / 5) * 5;

/** Compara la última medida con la más cercana a 4 semanas atrás (mínimo 2 semanas). */
export function tendencia(medidas: Medida[]): Tendencia | null {
  const orden = [...medidas].sort((a, b) => a.fecha.localeCompare(b.fecha));
  const ultima = orden.at(-1);
  if (!ultima) return null;
  const lejania = (m: Medida) => Math.abs(diasEntre(m.fecha, ultima.fecha) - 28);
  const base = orden
    .filter((m) => diasEntre(m.fecha, ultima.fecha) >= 14)
    .sort((a, b) => lejania(a) - lejania(b))[0];
  if (!base) return null;
  const dias = diasEntre(base.fecha, ultima.fecha);
  return {
    dias,
    kgSemana: ((ultima.kg - base.kg) / dias) * 7,
    cintura:
      ultima.cintura != null && base.cintura != null ? ultima.cintura - base.cintura : null,
  };
}

/** Traduce la tendencia a una decisión. El peso solo no distingue grasa de músculo: manda la cintura. */
export function lectura(t: Tendencia, kg: number): string {
  const pct = (t.kgSemana / kg) * 100;
  if (pct < -1) return "Bajas muy rápido: así se pierde músculo. Come un poco más.";
  if (t.cintura == null) return "Mide también la cintura: el peso solo no dice si es grasa o músculo.";
  if (t.cintura <= -1)
    return pct < -0.2 ? "Definiendo a buen ritmo. No cambies nada." : "Menos cintura con el mismo peso: lo ideal.";
  if (t.cintura >= 1)
    return pct > 0.2
      ? "Estás subiendo grasa: recorta unas 250 kcal al día."
      : "Sube la cintura sin subir el peso: repite la medida antes de cambiar algo.";
  if (pct > 0.2) return "Subes de peso y la cintura no: buena ganancia.";
  if (pct < -0.2) return "Baja el peso pero no la cintura: cuida la proteína y no aflojes en el gym.";
  return "Estable. Si quieres marcar más, recorta unas 250 kcal al día.";
}
