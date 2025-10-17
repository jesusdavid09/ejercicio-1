interface Producto {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: string;
}

function tieneBajoStock(producto: Producto): boolean {
  if (producto.categoria === "alimentos" && producto.cantidad < 20) {
    return true;
  }

  if (producto.categoria === "tecnología" && producto.cantidad < 5) {
    return true;
  }

  if (producto.categoria === "papelería" && producto.cantidad < 50) {
    return true;
  }

  return false;
}

const productos: Producto[] = [
  { id: 1, nombre: "Manzanas", cantidad: 15, categoria: "alimentos" },
  { id: 2, nombre: "Laptop", cantidad: 3, categoria: "tecnología" },
  { id: 3, nombre: "Cuadernos", cantidad: 80, categoria: "papelería" },
  { id: 4, nombre: "Auriculares", cantidad: 6, categoria: "tecnología" },
  { id: 5, nombre: "Galletas", cantidad: 25, categoria: "alimentos" },
];

for (const producto of productos) {
  if (tieneBajoStock(producto)) {
    console.log(producto.nombre + " tiene bajo stock (" + producto.cantidad + " unidades).");
  } else {
    console.log(producto.nombre + " tiene stock suficiente.");
  }
}
