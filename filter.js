/*O filter() é um metodo do Javascript que nos ajuda a filtrar elementos de um array com 
 base em uma condição.
  Ele não modifica o array original, mas cria um novo array apenas com os elementos que
  passaram no filtro.
*/

const numeros = [5,12,8,150,40]

const numerosMaioresQueDez = numeros.filter(numero => numero > 10)
const numerosMenoresQueDez = numeros.filter(numero => numero < 10)

console.log(numeros)
console.log(numerosMenoresQueDez)
console.log(numerosMaioresQueDez)

console.log("----------")

const nomes = ["Ana","Bruno","João","Carlos","Fernanda"]

const nomesGrandes = nomes.filter(nome => nome.length > 5)

console.log(nomesGrandes)

console.log("----------")

//Array de objetos
const produtos = [
    {nome: "Teclado", preco: 29.9, disponivel: true},
    {nome: "Mouse", preco: 19.9, disponivel: false},
    {nome: "Monitor", preco: 799.9, disponivel: true},
    {nome: "Fone de Ouvido", preco: 89.9, disponivel: false},
]

const produtosDisponiveis = produtos.filter(produto => produto.disponivel)
const produtosIndisponiveis = produtos.filter(produto => !produto.disponivel)

console.log("produtosDisponiveis:", produtosDisponiveis)
console.log("produtosIndisponiveis:", produtosIndisponiveis)