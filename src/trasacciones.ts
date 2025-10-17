type Transaccion = {
  monto: number;
  tipo: string;
  categoria: string;
};

function agruparPorTipo(transacciones: Transaccion[]) {
  let ingreso = 0;
  let egreso = 0;

  for (const t of transacciones) {
    if (t.tipo === "ingreso") {
      ingreso = ingreso + t.monto;
    } else if (t.tipo === "egreso") {
      egreso = egreso + t.monto;
    }
  }

  return { ingreso, egreso };
}

const listaTransacciones: Transaccion[] = [
  { monto: 150000, tipo: "ingreso", categoria: "salario" },
  { monto: 200000, tipo: "ingreso", categoria: "venta" },
  { monto: 50000, tipo: "egreso", categoria: "alimentación" },
  { monto: 130000, tipo: "egreso", categoria: "transporte" },
];

const resultado = agruparPorTipo(listaTransacciones);

console.log("Suma total agrupada por tipo:");
console.log(resultado);
