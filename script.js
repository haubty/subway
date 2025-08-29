//Vegetariano?
let vegetariano = prompt('voce é vegetariano? (s/n)')
//opçoes do nosso lanche
let pao
let proteina
let salada
let lanche 

if(vegetariano === 's'){
    //menu vegetariano
    pao = Number(prompt('1- Gergelin 2- Tres queijos 3- Italiano'))
    switch (pao) {
        case 1:
            lanche = 'Gergelin'
            break;
        case 2:
            lanche = 'Tres queijos'
            break;
        case 3:
            lanche = 'Italiano'
            break;
        default:
            alert('Codigo do pao invalido')
            break;
    }
    proteina = Number(prompt('1- Hamburgeur de Soja /2- Hamburguer de Tofu 3- Batata'))
    switch (proteina) {
        case 1:
            lanche += ' + Hamburguer de Soja'
            break;
        case 2:
            lanche += ' + Hamburguer de Tofu'
            break;
        case 3:
            lanche += ' + Hamburguer de Batata'
            break;
        default:
            alert('Codigo da proteina invalido')
            break;
    }
    salada = Number(prompt('1- Alface 2-Tomate  3- Repolho'))
    switch (salada) {
        case 1:
            lanche += ' + Alface'
            break;
        case 2:
            lanche += ' + Tomate'
            break;
        case 3:
            lanche += ' + Repolho'
            break;
        default:
            alert('Codigo da salada invalido')
            break;
    }
}else{
    //menu normal
switch (pao) {
    case 1:
        
        break;

    default:
        break;
}
}

alert('seu lanche é: ' + lanche)