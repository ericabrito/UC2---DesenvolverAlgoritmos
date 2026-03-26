const idade = 65;
const pcd = false;
const credencial = true;

const podeEstacionar = ((idade >= 60 || pcd) && credencial) 
    // Pode estacionar" 
    //Proibido: Falta requisito ou credencial";

console.log(podeEstacionar);
