// Angel De la Cruz, 2023-1761

const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const arr = new Array(6).fill(null);
let idx = 0;

function pedirNumero() {
  if (idx >= 6) {
    const invertido = [...arr].reverse();
    console.log('---- RESULTADOS ----');
    console.log(`Original: [${arr.join(', ')}]`);
    console.log(`Invertido: [${invertido.join(', ')}]`);
    rl.close();
    return;
  }

  rl.question(`Ingrese el número ${idx+1} de 6: `, (entrada) => {
    const texto = String(entrada).trim();
    const num = Number(texto.replace(',', '.'));
    if (Number.isNaN(num)) {
      console.log('Entrada inválida. Ingrese un número válido (use . o , para decimales).');
      return pedirNumero();
    }
    arr[idx] = num;
    idx += 1;
    pedirNumero();
  });
}

console.log('=== Inversión de Arreglo (6 números) ===');
pedirNumero();
