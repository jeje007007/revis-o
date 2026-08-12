const readlineSync = require('readline-sync');

let preco = Number(readlineSync.question("Digite o preco do produto: R$ "));
let imposto = preco * 0.15;
let precoFinal = preco + imposto;

console.log("Preço: R$ " + preco);
console.log("Imposto: R$ " + imposto);
console.log("Preço final: R$ " + precoFinal);