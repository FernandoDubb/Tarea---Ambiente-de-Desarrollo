const dayjs = require("dayjs");

const peso = 10;       
const distancia = 60; 

const costoBase = 50;
let recargoPeso = 0;
let recargoDistancia = 0;

if (peso > 5) {
  const librasExtra = peso - 5;
  recargoPeso = librasExtra * 20;
}

if (distancia > 50) {
  const kmExtra = distancia - 50;
  recargoDistancia = kmExtra * 10;
}
const costoTotal = costoBase + recargoPeso + recargoDistancia;

const diasProcesamiento = 2;
const diasTransporte = Math.ceil(distancia / 100);
const fechaEntrega = dayjs().add(diasProcesamiento + diasTransporte, "day");

console.log(`Costo base: L${costoBase.toFixed(2)}`);
console.log(`Recargo por peso: L${recargoPeso.toFixed(2)}`);
console.log(`Recargo por distancia: L${recargoDistancia.toFixed(2)}`);
console.log(`Costo total: L${costoTotal.toFixed(2)}`);
console.log(`Fecha estimada de entrega: ${fechaEntrega.format("YYYY-MM-DD")}`);

