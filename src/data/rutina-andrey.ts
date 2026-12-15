import type { AltDetail, DayData, Exercise } from "./types";

const img = (id: string): [string, string] => [
  `/exercises/${id}_0.jpg`,
  `/exercises/${id}_1.jpg`,
];

/**
 * Rutina de Andrey: MMA/boxeo + estética.
 * Lunes, miércoles y viernes gym (máx. 1 h, máquinas Matrix); martes boxeo;
 * jueves MMA; fin de semana pádel o descanso.
 * Por la escoliosis se mantiene: nada de carga pesada sobre la columna
 * (sin sentadilla ni peso muerto con barra, presses sentado con respaldo) y
 * un ejercicio de core en posición neutra cada día de gym.
 * Cada tarjeta abre su paso a paso y sus alternativas (al menos una en máquina).
 */
export const altCatalog: Record<string, AltDetail> = {
  /* ---- Calentamiento / cardio ---- */
  "eliptica-suave": {
    title: "Elíptica suave",
    reps: "5–6 min",
    images: img("Elliptical_Trainer"),
    desc: "Calentamiento sin impacto.",
    steps: ["2 min a ritmo de charla.", "Sube la resistencia hasta sudar ligero."],
  },
  "bici-suave": {
    title: "Bici estática suave",
    reps: "5–6 min",
    images: img("Bicycling_Stationary"),
    desc: "Calentamiento sin impacto si no hay espacio para saltar.",
    steps: ["Asiento a la altura de la cadera.", "Pedalea suave y sube la resistencia poco a poco."],
  },
  "escaladora": {
    title: "Escaladora",
    reps: "5–6 min",
    images: img("Stairmaster"),
    desc: "Sube el pulso rápido sin impacto.",
    steps: ["Pisa el escalón completo.", "Ritmo constante, sin colgarte de las manijas."],
  },
  "sprints-cortos-bici": {
    title: "Sprints cortos en bici de aire",
    reps: "6 × 6 s",
    images: img("Bicycling_Stationary"),
    desc: "Potencia de piernas sin impacto.",
    steps: ["<b>6 s a todo</b> con brazos y piernas.", "60 s suave y repite 6 veces."],
  },

  /* ---- Pierna ---- */
  "prensa": {
    title: "Prensa con las dos piernas",
    reps: "3 × 8–10",
    images: img("Leg_Press"),
    desc: "Espalda apoyada, cero técnica que vigilar.",
    steps: [
      "Pies al ancho de hombros en el centro de la plataforma.",
      "Baja hasta 90° de rodilla con la cadera pegada al respaldo.",
      "Empuja fuerte sin bloquear las rodillas.",
    ],
  },
  "extension-una-pierna": {
    title: "Extensión de cuádriceps a una pierna",
    reps: "3 × 10–12 / pierna",
    images: img("Single-Leg_Leg_Extension"),
    desc: "Cuádriceps en máquina, un lado a la vez.",
    steps: ["Rodillo sobre el tobillo.", "Extiende y aprieta 1 s arriba.", "Baja en 2 s; cambia de pierna."],
  },
  "bulgara-sin-peso": {
    title: "Sentadilla búlgara sin peso",
    reps: "3 × 10 / pierna",
    images: img("Split_Squats"),
    desc: "Primero el equilibrio, después las mancuernas.",
    steps: ["Pie de atrás sobre el banco.", "Baja lento con el torso recto.", "Sube con el talón de adelante."],
  },
  "glute-ham-maquina": {
    title: "Glute-ham en máquina (GHD)",
    reps: "3 × 6",
    images: img("Glute_Ham_Raise"),
    desc: "La máquina hecha para el nórdico.",
    steps: ["Rodillas detrás del cojín, talones trabados.", "Baja recto frenando con el femoral.", "Jala con los talones para volver."],
  },
  "femoral-sentado": {
    title: "Femoral sentado en máquina",
    reps: "3 × 8–10",
    images: img("Seated_Leg_Curl"),
    desc: "El femoral en máquina, pesado.",
    steps: ["Rodilla alineada con el eje.", "Flexiona hasta el final.", "Vuelve en 3 s sin rebote."],
  },
  "femoral-acostado": {
    title: "Femoral acostado en máquina",
    reps: "3 × 8–10",
    images: img("Lying_Leg_Curls"),
    desc: "La versión boca abajo.",
    steps: ["Cadera pegada al banco.", "Talones al glúteo con control.", "Baja en 2–3 s."],
  },

  /* ---- Espalda ---- */
  "dominada-asistida": {
    title: "Dominada asistida",
    reps: "3 × 6–8",
    images: img("Band_Assisted_Pull-Up"),
    desc: "El patrón de la dominada con la máquina de contrapeso.",
    steps: ["Contrapeso para 6–8 limpias.", "Barbilla sobre la barra, sin balanceo.", "Baja en 2–3 s."],
  },
  "jalon-unilateral": {
    title: "Jalón unilateral",
    reps: "3 × 10 / lado",
    images: img("Wide-Grip_Lat_Pulldown"),
    desc: "Un brazo a la vez en la polea alta.",
    steps: ["Codo hacia las costillas.", "Torso quieto.", "Mismas reps por lado."],
  },
  "jalon-cerrado": {
    title: "Jalón agarre cerrado",
    reps: "3 × 10–12",
    images: img("Close-Grip_Front_Lat_Pulldown"),
    desc: "Más dorsal bajo y bíceps.",
    steps: ["Triángulo en la polea alta.", "Jala al esternón con el pecho arriba.", "Sube controlado."],
  },
  "remo-sentado-polea": {
    title: "Remo sentado en polea",
    reps: "3 × 10–12",
    images: img("Seated_Cable_Rows"),
    desc: "Con los dos brazos, torso quieto.",
    steps: ["Pecho firme, torso vertical.", "Codos atrás hasta el abdomen.", "Aprieta 1 s y regresa."],
  },
  "remo-mancuerna": {
    title: "Remo con mancuerna a una mano",
    reps: "3 × 10 / lado",
    images: img("One-Arm_Dumbbell_Row"),
    desc: "Mano y rodilla en el banco.",
    steps: ["Espalda plana.", "Mancuerna a la cadera.", "Baja hasta estirar."],
  },
  "facepull-banda": {
    title: "Face pull con banda",
    reps: "3 × 15",
    icon: "i-facepull",
    desc: "Tu banda en cualquier poste.",
    steps: ["Banda a la altura de la cara.", "Jala abriendo las manos, codos altos.", "Aprieta 1 s atrás."],
  },
  "reverse-peck": {
    title: "Aperturas invertidas en peck fly",
    reps: "3 × 12–15",
    images: img("Reverse_Machine_Flyes"),
    desc: "Hombro posterior guiado por la máquina.",
    steps: ["De frente al respaldo.", "Abre los brazos atrás apretando escápulas.", "Regresa lento."],
  },

  /* ---- Pecho y hombro ---- */
  "press-mancuernas": {
    title: "Press con mancuernas",
    reps: "3 × 8–10",
    images: img("Dumbbell_Bench_Press"),
    desc: "Banco plano, más rango que la máquina.",
    steps: ["Mancuernas a los lados del pecho.", "Empuja explosivo sin chocarlas.", "Baja en 2–3 s."],
  },
  "press-inclinado-barra": {
    title: "Press inclinado con barra",
    reps: "3 × 8–10",
    images: img("Barbell_Incline_Bench_Press_-_Medium_Grip"),
    desc: "Pecho alto en banco a 30–45°.",
    steps: ["Agarre un poco más ancho que los hombros.", "Barra a la parte alta del pecho.", "Empuja sin despegar la espalda."],
  },
  "peck-fly": {
    title: "Aperturas en peck fly",
    reps: "3 × 12",
    images: img("Butterfly"),
    desc: "Pectoral aislado en máquina.",
    steps: ["Manijas a la altura del pecho.", "Junta al frente con codos suaves.", "Aprieta 1 s y abre lento."],
  },
  "aperturas-polea": {
    title: "Cruce de poleas",
    reps: "3 × 12",
    images: img("Cable_Crossover"),
    desc: "El pecho con tensión de principio a fin.",
    steps: ["Poleas altas, un paso al frente.", "Junta las manos frente al pecho bajo.", "Abre lento hasta estirar."],
  },
  "press-hombro-smith": {
    title: "Press de hombro en Smith, sentado",
    reps: "3 × 8–10",
    images: img("Smith_Machine_Overhead_Shoulder_Press"),
    desc: "Sentado con respaldo, recorrido fijo.",
    steps: ["Banco con respaldo bajo la barra.", "Baja hasta la barbilla.", "Empuja sin arquear la lumbar."],
  },
  "press-hombro-mancuernas": {
    title: "Press de hombro con mancuernas, sentado",
    reps: "3 × 8–10",
    images: img("Seated_Dumbbell_Press"),
    desc: "Respaldo alto, espalda pegada.",
    steps: ["Mancuernas a la altura de las orejas.", "Empuja sin bloquear codos.", "Baja en 2 s."],
  },
  "laterales-maquina": {
    title: "Elevación lateral en máquina",
    reps: "4 × 12–15",
    icon: "i-lateral",
    desc: "El hombro medio guiado por la máquina.",
    steps: ["Hombros alineados con el eje.", "Sube hasta la horizontal sin encoger.", "Baja en 2 s."],
  },
  "laterales-polea": {
    title: "Elevación lateral en polea",
    reps: "3 × 12–15",
    images: img("Cable_Seated_Lateral_Raise"),
    desc: "Tensión pareja de abajo hasta arriba.",
    steps: ["Polea baja, maneral en la mano contraria.", "Sube hasta la horizontal.", "Baja en 2 s; cambia de brazo."],
  },
  "laterales-mancuernas": {
    title: "Elevación lateral con mancuernas",
    reps: "4 × 12–15",
    images: img("Side_Lateral_Raise"),
    desc: "Mancuernas livianas, técnica limpia.",
    steps: ["Codos apenas flexionados.", "Sube hasta la horizontal sin impulso.", "Baja en 2 s."],
  },

  /* ---- Brazo ---- */
  "maquina-triceps": {
    title: "Máquina de tríceps",
    reps: "3 × 12–15",
    images: img("Machine_Triceps_Extension"),
    desc: "Tríceps guiado.",
    steps: ["Codos alineados con el eje.", "Extiende y aprieta 1 s.", "Regresa lento."],
  },
  "press-frances-z": {
    title: "Press francés con barra Z",
    reps: "3 × 10–12",
    images: img("EZ-Bar_Skullcrusher"),
    desc: "Tríceps con estiramiento completo, acostado.",
    steps: ["Codos al techo.", "Extiende solo el codo.", "Baja en 2 s sin abrir los codos."],
  },
  "fondos-banco": {
    title: "Fondos en banco",
    reps: "3 × 10–15",
    images: img("Bench_Dips"),
    desc: "Tríceps sin equipo.",
    steps: ["Manos al borde del banco.", "Baja hasta 90° de codo.", "Empuja arriba."],
  },
  "curl-scott": {
    title: "Curl en máquina Scott",
    reps: "3 × 10–12",
    images: img("Machine_Preacher_Curls"),
    desc: "Brazo apoyado: el bíceps no hace trampa.",
    steps: ["Axilas al borde del cojín.", "Sube sin despegar los codos.", "Baja lento sin rebote."],
  },
  "curl-martillo-mancuernas": {
    title: "Curl martillo con mancuernas",
    reps: "3 × 10–12",
    images: img("Hammer_Curls"),
    desc: "Antebrazo y bíceps a la vez.",
    steps: ["Palmas enfrentadas.", "Sube sin balancear.", "Baja en 2 s."],
  },
  "curl-barra-z": {
    title: "Curl con barra Z",
    reps: "3 × 10–12",
    images: img("EZ-Bar_Curl"),
    desc: "Bíceps completo, muñecas cómodas.",
    steps: ["Codos pegados.", "Sube sin echar la espalda atrás.", "Baja en 2 s."],
  },
  "curl-maquina": {
    title: "Curl de bíceps en máquina",
    reps: "3 × 10–12",
    images: img("Machine_Bicep_Curl"),
    desc: "Brazos apoyados, placa seleccionada.",
    steps: ["Axilas sobre el cojín.", "Sube hasta la contracción máxima.", "Baja lento."],
  },

  /* ---- Core (columna neutra) ---- */
  "plancha-lateral-rodillas": {
    title: "Plancha lateral con rodillas",
    reps: "3 × 30 s / lado",
    images: img("Side_Bridge"),
    desc: "Misma línea, menos palanca.",
    steps: ["Rodillas dobladas y apoyadas.", "Cadera arriba.", "Mismo tiempo por lado."],
  },
  "pallof-rodilla": {
    title: "Pallof de rodilla en polea",
    reps: "3 × 10 / lado",
    images: img("Pallof_Press"),
    desc: "Más estable, misma polea.",
    steps: ["Rodilla del lado de la polea en el piso.", "Extiende sin girar; 2 s.", "Termina el lado y cambia."],
  },
  "bird-dog": {
    title: "Bird dog",
    reps: "3 × 6 / lado",
    icon: "i-birddog",
    desc: "Tronco quieto, brazo y pierna contrarios.",
    steps: ["Cuatro apoyos, espalda neutra.", "Estira brazo y pierna contrarios; 5 s.", "Cambia de lado."],
  },
};

const fuerza = "Fuerza tradicional";

/* Core de cierre en los tres días de gym. */
const planchaLateral: Exercise = {
  images: img("Side_Bridge"),
  title: "Plancha lateral",
  reps: "3 × 30 s / lado",
  desc: "Core para la columna y para aguantar golpes al cuerpo.",
  watch: "Core",
  steps: [
    "Antebrazo al piso, codo bajo el hombro, piernas estiradas.",
    "Cadera arriba en línea recta de pies a cabeza.",
    "Mismo tiempo en los dos lados.",
  ],
  alternatives: [
    { id: "plancha-lateral-rodillas", note: "si molesta la zona lumbar." },
    { id: "pallof-rodilla", note: "en polea, si no hay colchoneta." },
  ],
};

export const days: DayData[] = [
  {
    id: "dia1",
    num: "01",
    kicker: "Lunes · gym · ~55 min",
    title: "Piernas de Peleador",
    exercises: [
      {
        images: img("Rope_Jumping"),
        title: "Calentamiento",
        reps: "8 min",
        desc: "5 min de cuerda + 3 min de movilidad de cadera.",
        watch: "Saltar la cuerda",
        steps: [
          "Salta bajo, en la punta de los pies: 2 min suave, 3 min con ritmo.",
          "Gato-camello ×10, puente de glúteo ×10, círculos de cadera ×10 por lado.",
        ],
        alternatives: [
          { id: "eliptica-suave" },
          { id: "bici-suave" },
        ],
      },
      {
        images: img("Leg_Press"),
        title: "Contraste: prensa pesada + sprint en bici",
        reps: "4 rondas",
        desc: "5 reps pesadas de prensa y, sin descanso, 6 s de sprint en la bici de aire.",
        watch: "Fuerza funcional",
        steps: [
          "Prensa: 5 reps pesadas, hasta 90° de rodilla, cadera pegada al respaldo.",
          "Bici de aire: <b>6 s a todo</b>.",
          "2 min de descanso. 4 rondas.",
        ],
        alternatives: [
          { id: "sprints-cortos-bici", note: "solo los sprints." },
          { id: "prensa", note: "solo la prensa." },
        ],
      },
      {
        images: img("Leg_Press"),
        title: "Prensa a una pierna",
        reps: "3 × 6–8 / pierna",
        desc: "Pesada, empezando por la pierna más débil.",
        watch: fuerza,
        steps: [
          "Un pie al centro de la plataforma.",
          "Baja en 3 s hasta 90° de rodilla.",
          "Empuja explosivo; mismas reps con la otra pierna.",
        ],
        alternatives: [
          { id: "prensa" },
          { id: "extension-una-pierna" },
        ],
      },
      {
        images: img("Split_Squat_with_Dumbbells"),
        title: "Sentadilla búlgara",
        reps: "3 × 8 / pierna",
        desc: "Mancuernas moderadas, torso recto.",
        watch: fuerza,
        steps: [
          "Pie de atrás sobre un banco, mancuernas a los lados.",
          "Baja hasta casi tocar el piso con la rodilla de atrás.",
          "Sube con el talón de adelante. 90 s entre series.",
        ],
        alternatives: [
          { id: "extension-una-pierna" },
          { id: "bulgara-sin-peso" },
        ],
      },
      {
        images: img("Natural_Glute_Ham_Raise"),
        title: "Curl nórdico asistido",
        reps: "3 × 5",
        desc: "Baja lo más lento que puedas frenando con el femoral.",
        watch: "Fuerza funcional",
        steps: [
          "De rodillas, talones trabados bajo el rodillo de la máquina de femoral.",
          "Cuerpo recto: déjate caer lento frenando con el femoral.",
          "Recíbete con las manos y empújate arriba.",
        ],
        alternatives: [
          { id: "glute-ham-maquina" },
          { id: "femoral-sentado" },
          { id: "femoral-acostado" },
        ],
      },
      {
        images: img("Leg_Extensions"),
        title: "Extensión de cuádriceps",
        reps: "3 × 12–15",
        desc: "Para la estética: cuádriceps marcado, al fallo en la última serie.",
        watch: fuerza,
        steps: ["Rodillo sobre los tobillos.", "Extiende y aprieta 1 s arriba.", "Baja en 2 s."],
        alternatives: [
          { id: "extension-una-pierna" },
          { id: "prensa" },
        ],
      },
      { ...planchaLateral },
    ],
  },
  {
    id: "dia2",
    num: "02",
    kicker: "Martes",
    title: "Boxeo",
    recovery: true,
    exercises: [
      {
        icon: "i-bag",
        title: "Clase de boxeo",
        reps: "Clase",
        desc: "Vendas, guantes y agua con electrolitos.",
        watch: "Boxeo",
      },
    ],
  },
  {
    id: "dia3",
    num: "03",
    kicker: "Miércoles · gym · ~55 min",
    title: "Espalda, Hombros y Bíceps",
    exercises: [
      {
        images: img("Elliptical_Trainer"),
        title: "Calentamiento",
        reps: "8 min",
        desc: "5 min de elíptica + banda para hombro.",
        watch: "Elíptica",
        steps: [
          "5 min de elíptica moviendo los brazos.",
          "Banda: 15 separaciones al frente + 15 rotaciones externas por lado.",
        ],
        alternatives: [
          { id: "bici-suave" },
          { id: "escaladora" },
        ],
      },
      {
        images: img("Wide-Grip_Lat_Pulldown"),
        title: "Jalón al pecho",
        reps: "4 × 8–10",
        desc: "Espalda ancha: la V empieza aquí.",
        watch: fuerza,
        steps: [
          "Agarre un poco más ancho que los hombros.",
          "Jala a la clavícula con los codos hacia el piso.",
          "Sube controlado hasta estirar.",
        ],
        alternatives: [
          { id: "dominada-asistida" },
          { id: "jalon-unilateral" },
          { id: "jalon-cerrado" },
        ],
      },
      {
        images: img("Leverage_Iso_Row"),
        title: "Remo a un brazo con pecho apoyado",
        reps: "3 × 10 / brazo",
        desc: "Espalda densa sin cargar la lumbar.",
        watch: fuerza,
        steps: [
          "Pecho firme contra la almohadilla.",
          "Jala con un brazo sin girar el torso; aprieta 1 s.",
          "Mismas reps con el otro brazo.",
        ],
        alternatives: [
          { id: "remo-sentado-polea" },
          { id: "remo-mancuerna" },
        ],
      },
      {
        images: img("Cable_Seated_Lateral_Raise"),
        title: "Elevación lateral en polea",
        reps: "4 × 12–15",
        desc: "Hombros anchos: la guardia se ve más grande.",
        watch: fuerza,
        steps: [
          "Polea baja al costado, maneral en la mano contraria.",
          "Sube hasta la horizontal sin encoger el hombro.",
          "Baja en 2 s; mismas reps por brazo.",
        ],
        alternatives: [
          { id: "laterales-maquina" },
          { id: "laterales-mancuernas" },
        ],
      },
      {
        images: img("Face_Pull"),
        title: "Face pull en polea",
        reps: "3 × 15",
        desc: "Hombro posterior y postura.",
        watch: "Fuerza funcional",
        steps: [
          "Cuerda a la altura de la cara.",
          "Jala a la frente abriendo la cuerda, codos altos.",
          "Aprieta 1 s atrás y regresa lento.",
        ],
        alternatives: [
          { id: "reverse-peck" },
          { id: "facepull-banda" },
        ],
      },
      {
        images: img("Machine_Bicep_Curl"),
        title: "Curl de bíceps en máquina",
        reps: "3 × 10–12",
        desc: "Bíceps al fallo en la última serie.",
        watch: fuerza,
        steps: ["Axilas sobre el cojín, brazos apoyados.", "Sube hasta la contracción máxima.", "Baja lento."],
        alternatives: [
          { id: "curl-barra-z" },
          { id: "curl-scott" },
        ],
      },
      {
        images: img("Pallof_Press"),
        title: "Pallof press en polea",
        reps: "3 × 10 / lado",
        desc: "Core anti-rotación: la guardia no se tuerce.",
        watch: "Core",
        steps: [
          "Polea a la altura del pecho, de lado a la torre.",
          "Extiende los brazos sin girar el torso; 2 s.",
          "Vuelve al pecho; cambia de lado.",
        ],
        alternatives: [
          { id: "pallof-rodilla" },
          { id: "bird-dog" },
        ],
      },
    ],
  },
  {
    id: "dia4",
    num: "04",
    kicker: "Jueves",
    title: "MMA",
    recovery: true,
    exercises: [
      {
        icon: "i-bag",
        title: "Clase de MMA",
        reps: "Clase",
        desc: "Vendas, guantes, protector bucal y agua con electrolitos.",
        watch: "Artes marciales",
      },
    ],
  },
  {
    id: "dia5",
    num: "05",
    kicker: "Viernes · gym · ~55 min",
    title: "Pecho, Hombros y Brazos",
    exercises: [
      {
        images: img("Rope_Jumping"),
        title: "Calentamiento",
        reps: "8 min",
        desc: "5 min de cuerda + banda para hombro.",
        watch: "Saltar la cuerda",
        steps: [
          "5 min de cuerda: 2 suaves y 3 con ritmo.",
          "Banda: 15 separaciones al frente + 15 rotaciones externas por lado.",
          "Una serie liviana de press de pecho.",
        ],
        alternatives: [
          { id: "eliptica-suave" },
          { id: "bici-suave" },
        ],
      },
      {
        images: img("Leverage_Chest_Press"),
        title: "Press de pecho en máquina",
        reps: "4 × 8–10",
        desc: "Empuja explosivo como un golpe, baja en 2–3 s.",
        watch: fuerza,
        steps: [
          "Manijas a la mitad del pecho, espalda pegada.",
          "Empuja explosivo sin bloquear los codos.",
          "Vuelve en 2–3 s.",
        ],
        alternatives: [
          { id: "press-mancuernas" },
          { id: "peck-fly" },
        ],
      },
      {
        images: img("Leverage_Incline_Chest_Press"),
        title: "Press inclinado en máquina",
        reps: "3 × 10",
        desc: "Pecho alto: el que se ve con camiseta.",
        watch: fuerza,
        steps: ["Asiento con las manijas a la altura de la clavícula.", "Empuja arriba y al frente.", "Baja en 2 s."],
        alternatives: [
          { id: "press-inclinado-barra" },
          { id: "aperturas-polea" },
        ],
      },
      {
        images: img("Leverage_Shoulder_Press"),
        title: "Press de hombro en máquina",
        reps: "3 × 8–10",
        desc: "Sentado y con respaldo.",
        watch: fuerza,
        steps: ["Manijas a la altura de las orejas.", "Empuja sin arquear la lumbar.", "Baja en 2 s."],
        alternatives: [
          { id: "press-hombro-smith" },
          { id: "press-hombro-mancuernas" },
        ],
      },
      {
        icon: "i-lateral",
        title: "Elevación lateral en máquina",
        reps: "3 × 12–15",
        desc: "Segundo día de hombro medio de la semana.",
        watch: fuerza,
        steps: ["Hombros alineados con el eje.", "Sube hasta la horizontal sin encoger.", "Baja en 2 s."],
        alternatives: [
          { id: "laterales-mancuernas" },
          { id: "laterales-polea", note: "un brazo a la vez." },
        ],
      },
      {
        images: img("Triceps_Pushdown_-_Rope_Attachment"),
        title: "Tríceps en polea",
        reps: "3 × 12–15",
        desc: "Superserie con el curl martillo.",
        watch: fuerza,
        steps: ["Codos pegados.", "Abre la cuerda abajo y aprieta 1 s.", "Pasa directo al curl martillo."],
        alternatives: [
          { id: "maquina-triceps" },
          { id: "press-frances-z" },
        ],
      },
      {
        images: img("Cable_Hammer_Curls_-_Rope_Attachment"),
        title: "Curl martillo en polea",
        reps: "3 × 10–12",
        desc: "Antebrazo y bíceps para el agarre. Luego 60 s de descanso.",
        watch: fuerza,
        steps: ["Misma cuerda en la polea baja.", "Pulgares arriba, codos quietos.", "Baja en 2 s."],
        alternatives: [
          { id: "curl-maquina" },
          { id: "curl-martillo-mancuernas" },
        ],
      },
      {
        images: img("Dip_Machine"),
        title: "Tríceps press en máquina",
        reps: "3 × 10–12",
        desc: "Superserie con el curl Scott.",
        watch: fuerza,
        steps: ["Manijas a la altura del pecho bajo.", "Empuja y aprieta 1 s.", "Pasa directo al Scott."],
        alternatives: [
          { id: "maquina-triceps" },
          { id: "fondos-banco" },
        ],
      },
      {
        images: img("Machine_Preacher_Curls"),
        title: "Curl en máquina Scott",
        reps: "3 × 10–12",
        desc: "Brazo apoyado, sin trampa. Luego 60 s de descanso.",
        watch: fuerza,
        steps: ["Axilas al borde del cojín.", "Sube sin despegar los codos.", "Baja lento sin rebote."],
        alternatives: [
          { id: "curl-maquina" },
          { id: "curl-barra-z" },
        ],
      },
      { ...planchaLateral },
    ],
  },
  {
    id: "dia6",
    num: "06",
    kicker: "Sábado y domingo",
    title: "Pádel o Descanso",
    recovery: true,
    exercises: [
      {
        icon: "i-padel",
        title: "Pádel",
        reps: "1–2 h",
        desc: "Un día del finde. El otro, descanso total.",
        watch: "Pádel",
      },
    ],
  },
];
