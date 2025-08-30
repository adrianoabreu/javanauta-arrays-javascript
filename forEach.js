/*
O metodo forEach é uma forma simples e moderna de percorrer arrays em Javascript.
Ele executa uma função para cada elemento do array. 
Pense no forEach como um garçom que passa em cada mesa do restaurante e anota os pedidos
dos clientes.
*/

const frutas = ["Maçã", "Banana", "Laranja"]

frutas.forEach((item, index, array) => console.log(`Eu gosto de ${item}, ${item} está no índice ${index} e o array completo conta com ${array}`))

console.log("----------")

//forEach não retorna valores, podendo assim utilizar o map() como opção

const numeros = [1, 2, 3]

const dobrarNumeros = numeros.forEach(num => num * 2);
console.log(dobrarNumeros)

