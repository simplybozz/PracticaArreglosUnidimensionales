// Angel De la Cruz, 2023-1761

const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const temps = new Array(10).fill(null);
let idx = 0;

function pedirTemp() {
  if (idx >= 10) {
    let max = temps[0], min = temps[0], suma = 0, diasSobre30 = 0;
    for (let i = 0; i < temps.length; i++) {
      const t = temps[i];
      if (t > max) max = t;
      if (t < min) min = t;
      suma += t;
      if (t > 30) diasSobre30 += 1;
    }
    const promedio = suma / temps.length;
    console.log('---- RESULTADOS ----');
    console.log(`Temperaturas: [${temps.join(', ')}]`);
    console.log(`Más alta: ${max}`);
    console.log(`Más baja: ${min}`);
    console.log(`Promedio: ${promedio}`);
    console.log(`Días por encima de 30°C: ${diasSobre30}`);
    rl.close();
    return;
  }

  rl.question(`Ingrese la temperatura del día ${idx+1}: `, (entrada) => {
    const texto = String(entrada).trim();
    const num = Number(texto.replace(',', '.'));
    if (Number.isNaN(num)) {
      console.log('Entrada inválida. Ingrese un número (use . o , para decimales, puede ser negativo).');
      return pedirTemp();
    }
    temps[idx] = num;
    idx += 1;
    pedirTemp();
  });
}

console.log('=== Temperaturas (10 días) ===');
pedirTemp();
