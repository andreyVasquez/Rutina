import assert from "node:assert/strict";
import { test } from "node:test";
import { lectura, metaProteina, tendencia } from "../src/lib/cuerpo.ts";
import { diasEntre, isoLocal, semanaDe } from "../src/lib/fecha.ts";
import { anotar, leerMeta, veredicto } from "../src/lib/progreso.ts";
import { avisoSalida, hora, ordenSemana, SALIDA } from "../src/lib/semana.ts";

test("isoLocal usa la fecha del dispositivo, no UTC", () => {
  assert.equal(isoLocal(new Date(2026, 11, 21, 20, 30)), "2026-12-21");
});

test("semanaDe va de lunes a domingo, también si hoy es domingo", () => {
  assert.equal(semanaDe("2026-12-27")[0], "2026-12-21");
  assert.equal(semanaDe("2026-12-21")[6], "2026-12-27");
  assert.equal(diasEntre("2026-12-28", "2027-01-04"), 7);
});

test("leerMeta entiende los formatos de las dos rutinas", () => {
  assert.deepEqual(leerMeta("4 × 6–10"), { series: 4, min: 6, max: 10, unidad: "reps" });
  assert.deepEqual(leerMeta("3 × 10 por lado"), { series: 3, min: 10, max: 10, unidad: "reps" });
  assert.deepEqual(leerMeta("2 × 30–45 s / lado"), { series: 2, min: 30, max: 45, unidad: "s" });
  assert.deepEqual(leerMeta("3 × 40 m por lado"), { series: 3, min: 40, max: 40, unidad: "m" });
  for (const r of ["6 min", "15 % · 4,0 km/h", "según la fase", "Descanso"]) assert.equal(leerMeta(r), null);
});

test("veredicto: doble progresión", () => {
  const meta = leerMeta("3 × 8–12");
  const con = (...reps: number[]) => veredicto({ kg: 40, fecha: "2026-12-21", reps }, meta);
  assert.equal(con(12, 12, 12), "subir");
  assert.equal(con(12, 12, 11), "repetir");
  assert.equal(con(12, 12), "repetir"); // faltó una serie
  assert.equal(con(7, 6, 6), "bajar");
  assert.equal(veredicto({ kg: 40, fecha: "2026-12-21" }, meta), null);
});

test("anotar corrige el registro del mismo día", () => {
  const a = anotar(undefined, { kg: 40, fecha: "2026-12-14", reps: [8] });
  const b = anotar(a, { kg: 42, fecha: "2026-12-21", reps: [8] });
  const c = anotar(b, { kg: 42.5, fecha: "2026-12-21", reps: [9] });
  assert.equal(c.historial.length, 2);
  assert.equal(c.kg, 42.5);
});

test("la express cae en el día de pico y placa", () => {
  assert.deepEqual(ordenSemana(5).slice(1, 6), ["dia1", "dia2", "dia3", "dia4", "dia5"]);
  assert.deepEqual(ordenSemana(1).slice(1, 6), ["dia5", "dia2", "dia1", "dia4", "dia3"]);
  assert.deepEqual(ordenSemana(null), ordenSemana(5));
  assert.deepEqual(ordenSemana(2), ordenSemana(5));
});

test("hora de salida", () => {
  assert.equal(hora(SALIDA), "5:45");
  assert.equal(avisoSalida(5 * 60 + 20)!.texto, "Te quedan 25 min");
  assert.equal(avisoSalida(5 * 60 + 50)!.texto, "Sal ya");
  assert.equal(avisoSalida(6 * 60), null);
});

test("cuerpo: proteína, tendencia y lectura", () => {
  assert.equal(metaProteina(78), 155);
  assert.equal(tendencia([{ fecha: "2026-12-01", kg: 80 }, { fecha: "2026-12-08", kg: 79 }]), null);
  const t = tendencia([
    { fecha: "2026-11-01", kg: 82, cintura: 90 },
    { fecha: "2026-11-24", kg: 80, cintura: 88 },
    { fecha: "2026-12-22", kg: 78.4, cintura: 86 },
  ])!;
  assert.equal(t.dias, 28);
  assert.equal(t.cintura, -2);
  assert.match(lectura(t, 78.4), /Definiendo/);
  assert.match(lectura({ dias: 28, kgSemana: -1.2, cintura: -3 }, 78), /muy rápido/);
  assert.match(lectura({ dias: 28, kgSemana: 0.3, cintura: 2 }, 78), /subiendo grasa/);
});
