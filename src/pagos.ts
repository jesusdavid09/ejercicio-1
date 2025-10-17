type Pago = {
  metodo: string;
  numeroTarjeta?: string;
  cvv?: string;
  banco?: string;
  numeroCuenta?: string;
};

function validarPago(pago: Pago): boolean {
  if (pago.metodo === "tarjeta") {
    if (pago.numeroTarjeta && pago.cvv) {
      return true;
    } else {
      return false;
    }
  }

  if (pago.metodo === "transferencia") {
    if (pago.banco && pago.numeroCuenta) {
      return true;
    } else {
      return false;
    }
  }

  if (pago.metodo === "efectivo") {
    return true;
  }

  return false;
}

const pago1: Pago = { metodo: "tarjeta", numeroTarjeta: "1234567890123456", cvv: "123" };
const pago2: Pago = { metodo: "transferencia", banco: "Bancolombia", numeroCuenta: "987654321" };
const pago3: Pago = { metodo: "efectivo" };
const pago4: Pago = { metodo: "tarjeta", numeroTarjeta: "", cvv: "" };

console.log("Pago 1 válido:", validarPago(pago1));
console.log("Pago 2 válido:", validarPago(pago2));
console.log("Pago 3 válido:", validarPago(pago3));
console.log("Pago 4 válido:", validarPago(pago4));
