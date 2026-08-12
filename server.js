const readlineSync = require('readline-sync');
const correta = 'secret'; 

while (true) {
    let senha = readlineSync.question('Digite a senha: ');

    if (senha != correta) {
        console.log('Acesso Negado');
    } else {
        console.log('Acesso Concedido!');
        break; 
    }
}