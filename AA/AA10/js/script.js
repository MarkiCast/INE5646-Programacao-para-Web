
// EX1
function calculadora(a, b, f) {
    let resultado =  f(a, b);
    console.log(resultado);
}

function soma(a, b) {
    return a+b;
}

function subtrai(a, b) {
    return a-b;
}

calculadora(31, 12, soma);
calculadora(11, 25, subtrai);

// EX2

var callback = function() {
    console.log("Estou na função de callback");
}    
console.log("Iniciei")
setTimeout(callback, 5000);
console.log("Estou após o setTimeout")

// EX3 - EX4

function consoleAtrasado(mensagem, atraso) {
    setTimeout(() => console.log(mensagem), atraso);
}

console.log("Olá");
consoleAtrasado("Teste", 10000);
console.log("Bye");

// EX5

const olaTchau = () => {
    console.log("Olá")
    setTimeout(() => console.log("Tchau"), 2000)
}
olaTchau()

// Os dois funcionam, pois setTimeout não bloqueia a execução

// EX6

const resolverEm1s1 = new Promise(resolve => setTimeout(resolve, 1000));
for (let i = 0; i < 10; i++) {
    resolverEm1s1.then(() => console.log("oi"))            
}

// EX7

const resolverEm1s = new Promise(resolve => setTimeout(resolve, 1000));
for (let i = 0; i < 10; i++) {
    resolverEm1s.then(() => console.log(i))            
}

// EX8 - EX9

let i = 0;
let max = 10;

async function p() {
    while (i < max) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(i++);
    }
}

p();