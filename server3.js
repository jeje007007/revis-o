const readline = require("readline-sync");

let precos = [];

for (let i = 0; i < 5; i++) {
    precos[i] = Number(readline.question(`Digite o preco do periferico ${i + 1}: `));
}

for (let i = 0; i < precos.length; i++) {
    let novoPreco = precos[i] * 0.9;
    console.log(`Novo preco: R$ ${novoPreco.toFixed(2)}`);
}