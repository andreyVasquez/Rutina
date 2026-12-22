/** Fechas como "YYYY-MM-DD" en la zona horaria del dispositivo. */

const DIA = 86_400_000;

/**
 * Fecha local en ISO corto. No usar toISOString(): da la fecha en UTC y en
 * Colombia (UTC-5) todo lo guardado después de las 7 p. m. queda con el día siguiente.
 */
export function isoLocal(d: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** "YYYY-MM-DD" → Date al mediodía UTC (sin saltos por zona horaria). */
export function desdeISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
}

export const sumarDias = (iso: string, n: number): string =>
  new Date(desdeISO(iso).getTime() + n * DIA).toISOString().slice(0, 10);

/** Días de `a` hasta `b` (positivo si `b` es después). */
export const diasEntre = (a: string, b: string): number =>
  Math.round((desdeISO(b).getTime() - desdeISO(a).getTime()) / DIA);

/** 0 = domingo … 6 = sábado. */
export const diaSemana = (iso: string): number => desdeISO(iso).getUTCDay();

/** Las 7 fechas (lunes a domingo) de la semana en la que cae `iso`. */
export function semanaDe(iso: string): string[] {
  const lunes = sumarDias(iso, -((diaSemana(iso) + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));
}

/** "15 dic" */
export const fechaCorta = (iso: string): string =>
  new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", timeZone: "UTC" })
    .format(desdeISO(iso))
    .replace(" de ", " ")
    .replace(".", "");
