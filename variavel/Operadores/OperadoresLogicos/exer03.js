 //Verificando se a pessoa pode usar o cupom:
 // Condições:
 // - Precisa gasta acima de R$ 100 (>100)
 // OU - ||
 // - Ser cliente VIP (true)


 const valorCompra = 200
 const clienteVip = false


 const podeUsarCupom   = valorCompra > 100 || clienteVip

 console.log(podeUsarCupom)