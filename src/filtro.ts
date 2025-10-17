interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(lista: Usuario[]) {
  return lista.filter(u => u.edad >= 18 && u.activo && u.rol != "visitante");
}

const usuarios: Usuario[] = [
  { nombre: "Ana", edad: 25, activo: true, rol: "admin" },
  { nombre: "Carlos", edad: 17, activo: true, rol: "editor" },
  { nombre: "Marta", edad: 30, activo: false, rol: "editor" },
  { nombre: "Luis", edad: 22, activo: true, rol: "visitante" },
  { nombre: "Sofía", edad: 28, activo: true, rol: "editor" },
];

const resultadoUsuarios = filtrarUsuarios(usuarios);

console.log("Usuarios válidos:");
console.log(resultadoUsuarios);

export {};
