import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { altCatalog, days } from "../src/data/rutina-andrey.ts";
import { altCatalog as altValeria, days as daysValeria } from "../src/data/rutina-valeria.ts";
import type { AltDetail, DayData, Exercise } from "../src/data/types.ts";
import renombres from "../src/data/pesos-renombres.json" with { type: "json" };
import { idEjercicio } from "../src/lib/ejercicio.ts";
import { leerMeta } from "../src/lib/progreso.ts";
import { HORARIO, SALIDA } from "../src/lib/semana.ts";

const dia = (id: string): DayData => days.find((d) => d.id === id)!;

/** Series directas por grupo en las sesiones dadas. */
const series = (ids: string[]) => {
  const total: Record<string, number> = {};
  for (const id of ids)
    for (const ex of dia(id).exercises)
      if (ex.grupo) total[ex.grupo] = (total[ex.grupo] ?? 0) + leerMeta(ex.reps)!.series;
  return total;
};

/** Minutos estimados: 3,5 s por rep, doble si es por lado, descansos y 1 min para cambiar de máquina. */
const minutos = (d: DayData): number => {
  const seg = (ex: Exercise) => {
    const m = leerMeta(ex.reps);
    if (!m) return Number.parseInt(ex.reps) * 60;
    const trabajo = ((m.min + m.max) / 2) * (m.unidad === "s" ? 1 : 3.5);
    const lados = /\/ (brazo|pierna|lado)/.test(ex.reps) || ex.title.includes("lateral en polea") ? 2 : 1;
    // En superserie, el primero solo gasta 15 s en pasar al segundo.
    return m.series * (trabajo * lados + (ex.rest ?? 15)) + (ex.pair?.endsWith("1") ? 0 : 60);
  };
  return d.exercises.reduce((s, ex) => s + seg(ex), 0) / 60;
};

test("lunes + miércoles bastan solos: el viernes es extra", () => {
  const s = series(["dia1", "dia3"]);
  for (const g of ["pecho", "espalda", "hombro"]) assert.ok(s[g] >= 7, `${g}: ${s[g]}`);
  for (const g of ["bíceps", "tríceps", "cuádriceps", "core"]) assert.ok(s[g] >= 5, `${g}: ${s[g]}`);
  assert.ok(s["femoral"] >= 3);
});

test("con el viernes, pecho y espalda llegan a 10 series", () => {
  const s = series(["dia1", "dia3", "dia5"]);
  for (const g of ["pecho", "espalda", "hombro"]) assert.ok(s[g] >= 10, `${g}: ${s[g]}`);
});

test("las sesiones caben en el tiempo", (t) => {
  for (const id of ["dia1", "dia3"]) {
    t.diagnostic(`${id}: ${minutos(dia(id)).toFixed(1)} min`);
    assert.ok(minutos(dia(id)) <= 58, `${id}: ${minutos(dia(id))}`);
  }
  t.diagnostic(`dia5: ${minutos(dia("dia5")).toFixed(1)} min`);
  // 5 min para entrar y llegar a la primera máquina.
  assert.ok(minutos(dia("dia5")) <= SALIDA - HORARIO.abre - 5, `express: ${minutos(dia("dia5"))}`);
});

test("nada de carga pesada sobre la columna", () => {
  for (const d of days)
    for (const ex of d.exercises) assert.doesNotMatch(ex.title, /peso muerto|sentadilla|rumano|crunch|militar/i);
});

test("Apple Watch: máximo un cambio de entrenamiento por sesión", () => {
  for (const d of days) {
    const cambios = d.exercises.filter((ex, i) => i > 0 && ex.watch !== d.exercises[i - 1].watch);
    assert.ok(cambios.length <= 1, d.id);
  }
});

test("cada superserie tiene pareja y descanso al final", () => {
  for (const d of days)
    d.exercises.forEach((ex, i) => {
      if (!ex.pair?.endsWith("1")) return;
      const sig = d.exercises[i + 1];
      assert.equal(sig?.pair, ex.pair[0] + "2", ex.title);
      assert.equal(leerMeta(sig.reps)!.series, leerMeta(ex.reps)!.series, ex.title);
      assert.ok(!ex.rest && sig.rest, ex.title);
    });
});

const perfiles: [string, DayData[], Record<string, AltDetail>][] = [
  ["andrey", days, altCatalog],
  ["valeria", daysValeria, altValeria],
];
for (const [nombre, dias, catalogo] of perfiles) {
  test(`${nombre}: ids únicos, alternativas y fotos existen`, () => {
    const ids = dias.flatMap((d) => d.exercises.map((ex) => idEjercicio(d.id, ex.title)));
    assert.equal(new Set(ids).size, ids.length);
    const usadas = new Set<string>();
    for (const ex of dias.flatMap((d) => d.exercises))
      for (const a of ex.alternatives ?? []) {
        assert.ok(catalogo[a.id], `falta la alternativa ${a.id}`);
        usadas.add(a.id);
      }
    assert.deepEqual(Object.keys(catalogo).filter((id) => !usadas.has(id)), [], "alternativas sin usar");
    const fotos = [...dias.flatMap((d) => d.exercises), ...Object.values(catalogo)].flatMap((x) => x.images ?? []);
    for (const f of fotos) assert.ok(existsSync(new URL(`../public${f}`, import.meta.url)), f);
  });
}

test("los renombres apuntan a ejercicios que existen", () => {
  const ids = new Set(days.flatMap((d) => d.exercises.map((ex) => idEjercicio(d.id, ex.title))));
  for (const [viejo, nuevo] of Object.entries(renombres.andrey)) {
    assert.ok(ids.has(nuevo), nuevo);
    assert.ok(!ids.has(viejo), `${viejo} sigue en uso`);
  }
});
