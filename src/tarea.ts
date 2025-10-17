interface Tarea {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: "pendiente" | "en_progreso" | "finalizada";
}

function filtrarTareas(tareas: Tarea[]): Tarea[] {
  return tareas.filter(
    (tarea) => tarea.estado === "pendiente" || tarea.estado === "en_progreso" || tarea.estado === "finalizada"
  );
}

const listaTareas: Tarea[] = [
  { id: 1, descripcion: "Estudiar TypeScript", completada: false, estado: "pendiente" },
  { id: 2, descripcion: "Hacer ejercicio", completada: false, estado: "en_progreso" },
  { id: 3, descripcion: "Leer un libro", completada: true, estado: "finalizada" },
];

const tareasFiltradas = filtrarTareas(listaTareas);

console.log("Tareas pendientes o en progreso o finalizada:");
console.log(tareasFiltradas);
