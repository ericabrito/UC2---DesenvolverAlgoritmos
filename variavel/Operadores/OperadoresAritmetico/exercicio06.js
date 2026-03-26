//Compra com desconto e divisão entre amigos

const pizza = 40
const qtdPizza = 3

const refrir = 12
const qtdRefrir = 2

const total = (pizza * qtdPizza) + (refrir * qtdRefrir)

const desconto = total * 0.10
const totalComDesconto = total - desconto


const porPessoa = totalComDesconto / 3

console.log(porPessoa.toFixed(2))

