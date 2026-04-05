/* Fazer um algoritmo para verificar se um número inteiro informado pelo usuário, 
#está na faixa entre 1 e 9, emitindo uma mensagem “Valor na Faixa”. Se o número 
#for menor que 1 e maior que 9, emitir uma mensagem “Valor Fora da Faixa” */

const readline = require("readline");

const rl= readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite um número inteiro: ", (numero => {
    if (numero >= 1 && numero <= 9) {
        console.log("Valor na Faixa");
    } else {
        console.log("Valor fora da Faixa");
    }
}))