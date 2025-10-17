interface CampoFormulario {
  nombre: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
}

function validarCampos(lista: CampoFormulario[]) {
  let invalidos: string[] = [];

  for (let campo of lista) {
    if (campo.tipo === "texto" && campo.valor === "") {
      invalidos.push(campo.nombre);
    } else if (campo.tipo === "numero" && typeof campo.valor !== "number") {
      invalidos.push(campo.nombre);
    } else if (campo.tipo === "email" && typeof campo.valor !== "string") {
      invalidos.push(campo.nombre);
    }
  }

  return invalidos;
}

const campos: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Juan" },
  { nombre: "edad", tipo: "numero", valor: "veinte" },
  { nombre: "correo", tipo: "email", valor: "juanmail.com" },
  { nombre: "telefono", tipo: "numero", valor: 3105551234 }
];

const resultadoCampos = validarCampos(campos);

if (resultadoCampos.length > 0) {
  console.log("Campos inválidos:", resultadoCampos);
} else {
  console.log("Todos los campos son válidos");
}

export {};

