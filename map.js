/*
O map() é um metodo do Javascript que transforma um array, criando um novo array com os
 resultados de uma função aplicada a cada item.
 É como uma fábrica: você coloca um array dentro dela, cada item passa por um "processamento"
 e sai um novo array com os valores tranformados.

 1. O map() percorre cada item do array original e aplica a função que você passou;
 2. Ele NÃO modifica o array original, apenas cria um novo;

 */

const numeros = [1, 2, 3, 4, 5];

const numerosDobrados = numeros.map(numero => numero * 2)

console.log(numeros)
console.log(numerosDobrados)

const usuarios = [
    {nome: "Alice", idade: 25},
    {nome: "Roberto", idade: 29},
    {nome: "Samira", idade: 35},
]

const nomes = usuarios.map(usuario => usuario.nome)

console.log(usuarios)
console.log(nomes)

