/** Par de fotos (posición inicial / final) de free-exercise-db (dominio público) en /public/exercises. */
export const img = (id: string): [string, string] => [
  `/exercises/${id}_0.webp`,
  `/exercises/${id}_1.webp`,
];
