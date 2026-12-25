export interface AltDetail {
  title: string;
  /** Series × reps sugeridas al usarla como reemplazo. */
  reps: string;
  images?: [string, string];
  icon?: string;
  /** Una línea: por qué / cuándo. */
  desc: string;
  steps: string[];
}

/** Referencia a una alternativa del catálogo, con nota contextual opcional. */
export interface AltRef {
  id: string;
  note?: string;
}

/** Grupo muscular principal: sirve para contar las series semanales (ver tests/). */
export type Grupo =
  | "pecho"
  | "espalda"
  | "hombro"
  | "hombro posterior"
  | "bíceps"
  | "tríceps"
  | "cuádriceps"
  | "femoral"
  | "core";

export interface Exercise {
  /** Par de fotos del ejercicio (posición inicial / final), en /public/exercises. */
  images?: [string, string];
  /** Icono SVG de respaldo cuando no hay foto (ver IconSprite). */
  icon?: string;
  title: string;
  reps: string;
  /** May contain inline HTML (e.g. <b>). Rendered with set:html. */
  desc: string;
  /** Tipo de entrenamiento a seleccionar en el Apple Watch. */
  watch?: string;
  /** Cómo hacerlo, paso a paso. Abre el popup al tocar la tarjeta. */
  steps?: string[];
  grupo?: Grupo;
  /** Segundos de descanso entre series. Muestra el botón del cronómetro. */
  rest?: number;
  /** Superserie: "A1" se hace seguido de "A2"; el descanso va en el último. */
  pair?: string;
  /** Qué se anota: peso + reps (por defecto), solo reps/segundos, o nada. */
  registro?: "peso" | "reps" | "no";
  /** Alternativas (ids de altCatalog) si la máquina está ocupada o quieres variar. */
  alternatives?: AltRef[];
}

/** Bloque de calentamiento o enfriamiento de un día: ítems en orden. */
export interface DayBlock {
  /** Título opcional (por defecto "Calentamiento" / "Enfriamiento"). */
  title?: string;
  /** Ítems en orden; pueden traer HTML inline (<b>). */
  items: string[];
}

/** Versión en casa de una sesión de gym, con su propia lista y su propio registro. */
export interface Casa {
  kicker: string;
  /** Lo que hay que tener a mano, en una línea. */
  equipo: string;
  exercises: Exercise[];
}

export interface DayData {
  id: string;
  num: string;
  kicker: string;
  title: string;
  quote?: string;
  /** Los días de descanso usan una grilla compacta (.recov) en vez de .cards. */
  recovery?: boolean;
  /** Sesión corta que cae en el día de pico y placa (ver src/lib/semana.ts). */
  express?: boolean;
  /** Calentamiento de la sesión, si el día lo define (se pinta antes de las tarjetas). */
  warmup?: DayBlock;
  /** Enfriamiento de la sesión, si el día lo define (se pinta después de las tarjetas). */
  cooldown?: DayBlock;
  exercises: Exercise[];
  /** Si existe, el día muestra el selector Gym | Casa. */
  casa?: Casa;
}

/** Perfiles disponibles en la app. */
export type ProfileId = "andrey" | "valeria";

export interface ProfileMeta {
  id: ProfileId;
  /** Nombre mostrado en el switch y el selector. */
  name: string;
  /** Título del documento. */
  title: string;
  /** theme-color del navegador. */
  themeColor: string;
}

export const profiles: Record<ProfileId, ProfileMeta> = {
  andrey: {
    id: "andrey",
    name: "Andrey",
    title: "Rutina de Andrey — Fuerza + MMA",
    themeColor: "#0a0a0a",
  },
  valeria: {
    id: "valeria",
    name: "Valeria",
    title: "Rutina de Valeria — Rumbo al Acatenango",
    themeColor: "#100b11",
  },
};
