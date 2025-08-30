let frutas = ["Maça", "Banana", "Laranja"]

//let cores = new Array("Vermelho", "Verde", "Azul")

//console.log("frutas:", frutas, "cores:", cores)

console.log(frutas[0])

let listaDeCompras = []

listaDeCompras[0] = "Arroz"
listaDeCompras[1] = "Feijão"

listaDeCompras.push("Sal")         //adiciona componente no final da fila
//listaDeCompras.unshift("Lentilha") //adiciona componente no inicio da fila
//listaDeCompras.pop();              //remove componente do final da fila
//listaDeCompras.shift();            //remove componente do inicio da fila

console.log(listaDeCompras)

//Array de Objetos
let produtos = [
    {nome: "Teclado", preco: 98.17},
    {nome: "Mouse", preco: 29.90}
]

console.log(produtos[0].preco)
console.log("----------")

/*
Os arrays são um tipo de valor em Javascript, assim como number e string.
Podemos passar arrays como argumentos em funções
Atribuir arrays em variáveis
Copiar e combinar arrays
*/

//Spread operator(...Array)

let arrayOriginal = [1,2,3]
let arrayDois = [4,5,6]
let copia = [...arrayOriginal, ...arrayDois, 7, 8] //Spread operator manter os valores originais dos arrays originais e pode acrescentar valores nos novo array.

console.log("arrayOriginal: ", arrayOriginal)
console.log("arrayDois:     ", arrayDois)
console.log("copia:         ", copia)