interface Calificacion {
  estudianteId: number;
  materia: string;
  categoria: "tareas" | "quiz" | "examen";
  nota: number;
}

function promedioPorCategoria(calificaciones: Calificacion[], estudianteId: number) {
  let sumaTareas = 0, cantTareas = 0;
  let sumaQuiz = 0, cantQuiz = 0;
  let sumaExamen = 0, cantExamen = 0;

  for (const c of calificaciones) {
    if (c.estudianteId === estudianteId) {
      if (c.categoria === "tareas") {
        sumaTareas += c.nota;
        cantTareas++;
      } else if (c.categoria === "quiz") {
        sumaQuiz += c.nota;
        cantQuiz++;
      } else if (c.categoria === "examen") {
        sumaExamen += c.nota;
        cantExamen++;
      }
    }
  }

  return {
    tareas: cantTareas ? (sumaTareas / cantTareas).toFixed(2) : 0,
    quiz: cantQuiz ? (sumaQuiz / cantQuiz).toFixed(2) : 0,
    examen: cantExamen ? (sumaExamen / cantExamen).toFixed(2) : 0,
  };
}

const calificaciones: Calificacion[] = [
  { estudianteId: 1, materia: "Tecnología", categoria: "tareas", nota: 4.5 },
  { estudianteId: 1, materia: "Matemáticas", categoria: "quiz", nota: 3.8 },
  { estudianteId: 1, materia: "Español", categoria: "examen", nota: 4.2 },
  { estudianteId: 1, materia: "Física", categoria: "tareas", nota: 5.0 },
  { estudianteId: 1, materia: "Química", categoria: "examen", nota: 3.5 },
  { estudianteId: 1, materia: "Inglés", categoria: "quiz", nota: 4.0 },
];

const resultado = promedioPorCategoria(calificaciones, 1);

console.log("Promedio por categoría del estudiante 1:");
console.log(resultado);

export {};
