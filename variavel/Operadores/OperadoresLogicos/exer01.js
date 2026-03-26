// Operadores lógicos Utilizados geralmente para testar

/* - Operador e ( Tudo deve ser 
verdadeiro ).
Representamos com : &&

 - Operador OU (Uma condição sendo verdadeira  ja basta). Representamos com : ||
 
 -Operador NÃO (inverte o valor). Representamos com : ! */



 const idade = 16 // idade da pessoa
 const temAssinatura = true // indica se a pessoa tem assinatura ativa

 //Verificando se a pessoa pode acessar:
 // Condiçõs:
 // - Precisa ser  maior ou igual a 18 anos (>=)
 // E - &&
 // - Ter assinatura (true)

 const podeAcessar  = idade >= 18 && temAssinatura
 console.log(podeAcessar)