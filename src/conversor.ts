type Unidad = "cm" | "m" | "km" | "in" | "ft";

function convertirUnidades(valor: number, desde: Unidad, hasta: Unidad) {
  let metros = 0;

  if (desde === "cm") metros = valor / 100;
  else if (desde === "m") metros = valor;
  else if (desde === "km") metros = valor * 1000;
  else if (desde === "in") metros = valor * 0.0254;
  else if (desde === "ft") metros = valor * 0.3048;

  if (hasta === "cm") return metros * 100;
  else if (hasta === "m") return metros;
  else if (hasta === "km") return metros / 1000;
  else if (hasta === "in") return metros / 0.0254;
  else if (hasta === "ft") return metros / 0.3048;

  return 0;
}

console.log("100 cm a m =", convertirUnidades(100, "cm", "m"));
console.log("2 km a ft =", convertirUnidades(2, "km", "ft"));
console.log("10 in a cm =", convertirUnidades(10, "in", "cm"));
console.log("5 ft a m =", convertirUnidades(5, "ft", "m"));
