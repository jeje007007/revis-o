const readlineSync = require("readline-sync");

let quantidadeSolicitada = Number(readlineSync.question("Digite a quantidade solicitada: "));
let quantidadeEmEstoque = Number(readlineSync.question("Digite a quantidade em estoque: "));

if (quantidadeSolicitada <= quantidadeEmEstoque){
    console.log("Pedido Confirmado!");
} else {
    console.log("Estoque Insuficiente.");
}