/*
O reduce() é um metodo do Javascript que pega um array e o transforma em um unico valor.
Pode ser uma soma, uma string, um objeto, um array filtrado...o que você quiser.
Ele "reduz" todos os valorss do array para um unico resultado.
*/

//Estrutura
//array.reduce((acumulador, elementoAtual) => {
    //codigo para reduzir 0 array
//}, valorinicial)

const numeros = [10, 20, 30, 40]

const soma = numeros.reduce((acumulador, elementoAtual) => {
    return acumulador + elementoAtual
}, 0)

console.log(soma)

console.log("----------")

const palavras = ["Javascript", "é", "muito", "legal!"]

const frase = palavras.reduce((acc, palavra) => {
    return acc + " " + palavra
}, "")

console.log(frase)

console.log("----------")

const palavras2 = ["maçã", "banana", "maçã", "laranja", "maçã", "banana"]

const contagem = palavras2.reduce((acc, fruta) => {
    acc[fruta] = (acc[fruta] || 0) + 1
    return acc
}, {})

console.log(contagem)