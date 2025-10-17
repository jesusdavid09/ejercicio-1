type Cambio = {
  tipo: string;
  fecha: string;
};

let cambios: Cambio[] = [
  { tipo: "nombre", fecha: "2025-01-10" },
  { tipo: "correo", fecha: "2025-02-12" },
  { tipo: "contraseña", fecha: "2025-03-05" },
  { tipo: "correo", fecha: "2025-04-20" },
  { tipo: "contraseña", fecha: "2025-05-15" },
  { tipo: "contraseña", fecha: "2025-06-10" }
];

function resumenCambios(lista: Cambio[]) {
  let nombre = 0;
  let correo = 0;
  let contrasena = 0;

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].tipo === "nombre") {
      nombre++;
    } else if (lista[i].tipo === "correo") {
      correo++;
    } else if (lista[i].tipo === "contraseña") {
      contrasena++;
    }
  }

  console.log("Cambios de nombre:", nombre);
  console.log("Cambios de correo:", correo);
  console.log("Cambios de contraseña:", contrasena);
}

console.log("Resumen de cambios del usuario:");
resumenCambios(cambios);
