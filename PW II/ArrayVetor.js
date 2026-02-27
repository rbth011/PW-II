// exercicio.1 //
const letras = ['a', 'b', 'c', 'd', 'e'];
letras.splice(1, 3); 
console.log('', letras); 

// exercicio.2 //
const idade = [18, 13, 26, 30]

console.log(idade[0]);
console.log(idade[1]); 
console.log(idade[2]);
console.log(idade[3]);

// exercicio.3 //
const media = [n1 = 3, n2 = 7, n3 = 10]

const resultado = (media[0] + media[1] + media[2]);
console.log('A soma das notas é: ' + resultado);

// exercicio.4 //
const valor = [10, 20, 30, 40, 50];
const valorMaior = valor.reduce((maior, atual) => atual > maior ? atual : maior);
console.log('O maior valor é:', valorMaior);



