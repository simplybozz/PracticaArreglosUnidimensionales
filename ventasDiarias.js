// Angel De la Cruz, 2023-1761

const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const dias = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const ventas = new Array(7).fill(null);

let idx = 0;

function pedirVenta() {
  if (idx >= 7) {
    const total = ventas.reduce((acc, v) => acc + v, 0);
    const promedio = total / ventas.length;
    let max = ventas[0], maxIndex = 0;
    for (let i = 1; i < ventas.length; i++) {
      if (ventas[i] > max) {
        max = ventas[i];
        maxIndex = i;
      }
    }
    console.log('---- RESULTADOS ----');
    console.log(`Ventas por día: ${ventas.map((v,i)=>`${dias[i]}=${v}`).join(', ')}`);
    console.log(`Total vendido en la semana: ${total}`);
    console.log(`Promedio diario: ${promedio}`);
    console.log(`Día con venta máxima: Día ${maxIndex+1} (${dias[maxIndex]}) con ${max}`);
    rl.close();
    return;
  }

  rl.question(`Ingrese la venta del día ${idx+1} (${dias[idx]}): `, (entrada) => {
    const texto = String(entrada).trim();
    const num = Number(texto.replace(',', '.'));
    if (Number.isNaN(num) || num < 0) {
      console.log('Entrada inválida. Ingrese un número >= 0 (use . o , para decimales).');
      return pedirVenta();
    }
    ventas[idx] = num;
    idx += 1;
    pedirVenta();
  });
}

console.log('=== Ventas diarias (7 días) ===');
pedirVenta();
