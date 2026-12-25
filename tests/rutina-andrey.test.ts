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

type Lugar = "gym" | "casa";
const DIAS_GYM = ["dia1", "dia3", "dia5"];
const lista = (id: string, lugar: Lugar = "gym"): Exercise[] =>
  lugar === "casa" ? dia(id).casa!.exercises : dia(id).exercises;
/** Todas las listas de ejercicios de un día: gym y, si la tiene, casa. */
const listas = (d: DayData): Exercise[][] => [d.exercises, ...(d.casa ? [d.casa.exercises] : [])];
/** Ids de todos los ejercicios de un día, como en Day.astro. */
const ids = (d: DayData): string[] => [
  ...d.exercises.map((ex) => idEjercicio(d.id, ex.title)),
  ...(d.casa?.exercises ?? []).map((ex) => idEjercicio(`${d.id}-casa`, ex.title)),
];

/** Series directas por grupo en las sesiones dadas. */
const series = (sesiones: string[], lugar: Lugar = "gym") => {
  const total: Record<string, number> = {};
  for (const id of sesiones)
    for (const ex of lista(id, lugar))
      if (ex.grupo) total[ex.grupo] = (total[ex.grupo] ?? 0) + leerMeta(ex.reps)!.series;
  return total;
};

/** Minutos estimados: 3,5 s por rep, doble si es por lado, descansos y el cambio (1 min de máquina, 30 s en casa). */
const minutos = (id: string, lugar: Lugar = "gym"): number => {
  const cambio = lugar === "casa" ? 30 : 60;
  const seg = (ex: Exercise) => {
    const m = leerMeta(ex.reps);
    if (!m) return Number.parseInt(ex.reps) * 60;
    const trabajo = ((m.min + m.max) / 2) * (m.unidad === "s" ? 1 : 3.5);
    const lados = /\/ (brazo|pierna|lado)/.test(ex.reps) || ex.title.includes("lateral en polea") ? 2 : 1;
    // En superserie, el primero solo gasta 15 s en pasar al segundo.
    return m.series * (trabajo * lados + (ex.rest ?? 15)) + (ex.pair?.endsWith("1") ? 0 : cambio);
  };
  return lista(id, lugar).reduce((s, ex) => s + seg(ex), 0) / 60;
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
    t.diagnostic(`${id}: ${minutos(id).toFixed(1)} min`);
    assert.ok(minutos(id) <= 58, `${id}: ${minutos(id)}`);
  }
  t.diagnostic(`dia5: ${minutos("dia5").toFixed(1)} min`);
  // 5 min para entrar y llegar a la primera máquina.
  assert.ok(minutos("dia5") <= SALIDA - HORARIO.abre - 5, `express: ${minutos("dia5")}`);
});

test("casa: los minutos anunciados son los reales", (t) => {
  for (const id of DIAS_GYM) {
    const anunciado = Number(dia(id).casa!.kicker.match(/(\d+) min/)![1]);
    t.diagnostic(`${id}: ${minutos(id, "casa").toFixed(1)} min (dice ${anunciado})`);
    assert.ok(Math.abs(minutos(id, "casa") - anunciado) <= 2.5, `${id}: ${minutos(id, "casa")}`);
  }
});

test("casa: mismas series por músculo que el gym", () => {
  // La pierna se compara por semana: en casa va repartida distinto entre lunes y miércoles.
  assert.deepEqual(series(["dia1", "dia3"], "casa"), series(["dia1", "dia3"]));
  assert.deepEqual(series(["dia5"], "casa"), series(["dia5"]));
});

test("casa: nada que no haya en la casa", () => {
  // En el apto tampoco se puede enganchar la banda en una puerta.
  const noHay = /máquina|polea|mancuerna|smith|prensa|barra|peck|rueda|banco|puerta|ancl/i;
  for (const id of DIAS_GYM)
    for (const ex of lista(id, "casa")) {
      // "Reemplaza la rueda" explica el cambio; no la pide.
      const textos = [ex.title, ex.desc.replace("Reemplaza la rueda", ""), ...(ex.steps ?? [])];
      for (const s of textos) assert.doesNotMatch(s, noHay, ex.title);
      if (ex.registro === "no") continue;
      // Solo el morral tiene un peso que anotar.
      const conMorral = /morral/.test(ex.desc);
      assert.equal(ex.registro, conMorral ? undefined : "reps", `${ex.title}: registro`);
      assert.match(ex.steps!.at(-1)!, /^Más difícil: /, ex.title);
      assert.ok(ex.alternatives?.length, `${ex.title}: sin alternativa`);
    }
  for (const [id, a] of Object.entries(altCatalog))
    if (id.startsWith("casa-")) for (const s of [a.title, a.desc, ...a.steps]) assert.doesNotMatch(s, noHay, id);
});

test("nada de carga pesada sobre la columna", () => {
  for (const ex of days.flatMap(listas).flat())
    assert.doesNotMatch(ex.title, /peso muerto|sentadilla|rumano|crunch|militar|buenos días/i);
});

test("Apple Watch: máximo un cambio de entrenamiento por sesión", () => {
  for (const l of days.flatMap(listas)) {
    const cambios = l.filter((ex, i) => i > 0 && ex.watch !== l[i - 1].watch);
    assert.ok(cambios.length <= 1, l[0].title);
  }
});

test("cada superserie tiene pareja y descanso al final", () => {
  for (const l of days.flatMap(listas))
    l.forEach((ex, i) => {
      if (!ex.pair?.endsWith("1")) return;
      const sig = l[i + 1];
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
    const todos = dias.flatMap(ids);
    assert.equal(new Set(todos).size, todos.length);
    const ejercicios = dias.flatMap(listas).flat();
    const usadas = new Set<string>();
    for (const ex of ejercicios)
      for (const a of ex.alternatives ?? []) {
        assert.ok(catalogo[a.id], `falta la alternativa ${a.id}`);
        usadas.add(a.id);
      }
    assert.deepEqual(Object.keys(catalogo).filter((id) => !usadas.has(id)), [], "alternativas sin usar");
    const fotos = [...ejercicios, ...Object.values(catalogo)].flatMap((x) => x.images ?? []);
    for (const f of fotos) assert.ok(existsSync(new URL(`../public${f}`, import.meta.url)), f);
  });
}

test("los renombres apuntan a ejercicios que existen", () => {
  const enUso = new Set(days.flatMap(ids));
  for (const [viejo, nuevo] of Object.entries(renombres.andrey)) {
    assert.ok(enUso.has(nuevo), nuevo);
    assert.ok(!enUso.has(viejo), `${viejo} sigue en uso`);
  }
});
