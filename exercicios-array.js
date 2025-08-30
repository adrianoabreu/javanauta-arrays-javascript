/*
Nós temos uma lista de produtos. E precisamos filtrar produtos acima de R$ 50.
Depois, precisamos aplicar um desconto de 10%.
Por fim, precisamos exibir os produtos já com desconto no console.
*/

const produtos = [
    {nome: "Camiseta", preco: 30},
    {nome: "Tênis", preco: 300},
    {nome: "Calça", preco: 80},
    {nome: "Boné", preco: 40},
    {nome: "Jaqueta", preco: 400},
]

const produtosAcimaDe50 = produtos.filter(produto => produto.preco > 50)

console.log(produtosAcimaDe50)

const produtosComDesconto = produtosAcimaDe50.map(produto => (
    {
        nome: produto.nome,
        preco:produto.preco * 0.9
    }
))

console.log(produtosComDesconto)

produtosComDesconto.forEach(produto => {
    console.log(`Produto: ${produto.nome}, Preço com desonto: R$ ${produto.preco.toFixed(2)}`)
})

console.log("----------")

//Substituindo filter, map e forEach pelo reduce. O resultado é o mesmo
const produtos2 = [
    {nome: "Camiseta", preco: 30},
    {nome: "Tênis", preco: 300},
    {nome: "Calça", preco: 80},
    {nome: "Boné", preco: 40},
    {nome: "Jaqueta", preco: 400},
]

const produtosRefactoradosComReduce = produtos.reduce((acumulador, produto) => {
    if(produto.preco > 50) {
        const produtoComDesconto = {
            nome: produto.nome,
            preco: produto.preco * 0.9
        }

        console.log(`Produto: ${produtoComDesconto.nome}, Preço com desonto: R$ ${produtoComDesconto.preco.toFixed(2)}`)
        acumulador.push(produtoComDesconto)
    }

    return acumulador
}, [])