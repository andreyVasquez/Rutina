/**
 * Semana de Andrey. Las dos sesiones completas (dia1 y dia3) cubren todo el
 * cuerpo; la express (dia5) es extra y cae en el día de pico y placa, porque es
 * la única que cabe entre que abre el gym y empieza la restricción.
 */

/** Horas en minutos desde medianoche. */
export const HORARIO = {
  abre: 5 * 60,
  restriccion: 6 * 60,
  /** Trayecto gym → casa. */
  viaje: 10,
  /** Colchón para salir del parqueadero y llegar antes de la hora. */
  margen: 5,
} as const;

/** Hora límite para salir del gym el día de pico y placa. */
export const SALIDA = HORARIO.restriccion - HORARIO.viaje - HORARIO.margen;

export const DIAS_GYM = [1, 3, 5] as const;
/** Día de pico y placa por defecto (viernes). */
export const PYP_DEFECTO = 5;

export const NOMBRE_DIA = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

/**
 * Qué sección toca cada día de la semana (0 = domingo … 6 = sábado). Si el
 * pico y placa no cae en día de gym, la express se queda el viernes.
 */
export function ordenSemana(pyp: number | null): string[] {
  const orden = ["dia6", "dia1", "dia2", "dia3", "dia4", "dia5", "dia6"];
  const express = DIAS_GYM.find((d) => d === pyp) ?? PYP_DEFECTO;
  const [a, b] = DIAS_GYM.filter((d) => d !== express);
  orden[a] = "dia1";
  orden[b] = "dia3";
  orden[express] = "dia5";
  return orden;
}

/** 345 → "5:45" */
export const hora = (min: number): string =>
  `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;

/** Aviso del reloj el día de pico y placa; null fuera de la ventana de la mañana. */
export function avisoSalida(minutos: number): { texto: string; urgente: boolean } | null {
  if (minutos < HORARIO.abre - 30 || minutos >= HORARIO.restriccion) return null;
  const quedan = SALIDA - minutos;
  if (quedan <= 0) return { texto: "Sal ya", urgente: true };
  if (minutos < HORARIO.abre) return { texto: `Abre en ${HORARIO.abre - minutos} min`, urgente: false };
  return { texto: `Te quedan ${quedan} min`, urgente: quedan <= 10 };
}
