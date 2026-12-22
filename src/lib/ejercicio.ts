/** Id estable por ejercicio: `<dia>-<slug-del-titulo>`. Con él se guarda su registro. */
export const idEjercicio = (dia: string, titulo: string): string =>
  `${dia}-${titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
