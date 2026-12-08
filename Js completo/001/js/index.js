
//LAÇOS DE REPETIÇÃO

const carros = ["Kombi", "prisma", "gol", "uno", "celta", "palio", "fusca"];
    var tamanho = carros.length;
    for (let i = 0; i < tamanho; i++) {
        document.getElementById("txt").innerHTML += carros[i] + " - ";
    }

/*
var ano = new Date().getFullYear();
for (let i = ano; i >= 1900; i--) {
    document.getElementById("ano").innerHTML += "<option value='"+i+"'>"+i+"</option>";
}


/*
for (let i=0; i<10001; i++) {
    document.getElementById("txt").innerHTML += i + ", ";
}

/*
//SWITCH CASE
function diaDaSemana() {
    let dia = new Date().getDay();

    console.log(dia);
    
    switch (dia) {
        case 0:
            document.getElementById("txt").innerHTML = "Domingo";
            break;
        case 1:
            document.getElementById("txt").innerHTML = "Segunda-feira";
            break;
        case 2:
            document.getElementById("txt").innerHTML = "Terça-feira";
            break;
        case 3:
            document.getElementById("txt").innerHTML = "Quarta-feira";
            break;
        case 4:
            document.getElementById("txt").innerHTML = "Quinta-feira";
            break;
        case 5:
            document.getElementById("txt").innerHTML = "Sexta-feira";
            break;
        case 6:
            document.getElementById("txt").innerHTML = "Sábado";
            break;
        default:
            document.getElementById("txt").innerHTML = "Dia inválido";
    }
}
/*
function verificacor() {
    let cor = document.getElementById("cor").value;
    cor = cor.toLowerCase();
    switch (cor) {
        case "vermelho":
            document.body.style.backgroundColor = "red";
            break;
        case "azul":
            document.body.style.backgroundColor = "blue";
            break;
        case "verde":
            document.body.style.backgroundColor = "green";
            break;
        default:
            document.body.style.backgroundColor = "white";
    }
}
/*
switch (expressao){
    case a:
        //o que acontece
        break;
    case b:
        //o que acontece
        break;
    default:
        //valor padrão sem escolha
}

/*
function verificar() {
    let nome = document.getElementById("nome").value;
    if (nome == "" || nome == null) {
        let p = document.getElementById("teste");
        p.innerHTML = "Campo vazio!";
        p.style.color = "red";
    }
    else{
        let p = document.getElementById("teste");
        p.innerHTML = "Campo preenchido!";
        p.style.color = "green";
    }
}

/*
var hora = new Date().getHours();
if (hora < 12) {
    alert("Bom dia!");
} else if (hora < 18) {
    alert("Boa tarde!");
} else {
    alert("Boa noite!");
}


/*
const numeros = [5, 12, 8, 130, 44, 7, 1, 9, 15, 22];
const maior20 = numeros.filter(function(valor) {
    return valor > 20;
});

document.getElementById("txt").innerHTML = maior20;

function filtragem(value, index, array) {
    return value > 20;
}

function MaiorNumero(array) {
    return Math.max.apply(null, array);
}

function MenorNumero(array) {
    return Math.min.apply(null, array);
}


/*
const numeros = [5, 12, 8, 130, 44, 7, 1, 9, 15, 22];
numeros.sort(function(a, b) {
  return a - b;
});

document.getElementById("txt").innerHTML = numeros;




/*
const jogadores = ["João", "Maria", "Pedro", "Ana", "Lucas", "Carla", "Rafael", "Fernanda"];
const jogOrdem = jogadores.sort();
const jogReversa = jogadores.reverse();

document.getElementById("txt").innerHTML = jogOrdem;


/*
const jogadores = ["João", "Maria", "Pedro", "Ana", "Lucas", "Carla", "Rafael", "Fernanda"];
const melhores = jogadores.slice(2, 6);

document.getElementById("txt").innerHTML = melhores;


/* 
atribuindo valores a variáveis em um nova lista.
atribuindo valores a variáveis em um nova lista.
const lista1 = ["arroz", "feijão", "macarrão", "carne"];
const lista2 = ["batata", "tomate", "alface", "cenoura"];

const slista = lista1.concat(lista2);

document.getElementById("txt").innerHTML = slista;

/*
const pessoa = ["João", 25, "Engenheiro de Software"];
pessoa.push("São Paulo");

document.getElementById("txt").innerHTML = pessoa;


/*toda matriz começa com 0.

opção 1:

var item1 = "arroz";
var item2 = "feijão";
var item3 = "macarrão";
var item4 = "carne";

const lista = [item1, item2, item3, item4];

alert(lista[0]);

opção 2:

const lista = [
    "arroz",
    "feijão",
    "macarrão",
    "carne"
];

opção 3:

const lista = [];
lista[0] = "arroz";
lista[1] = "feijão";
lista[2] = "macarrão";
lista[3] = "carne";

opção 4:

const lista = new Array("arroz", "feijão", "macarrão", "carne");

let x=lista[2]

const pessoa = ["João", 25, "São Paulo"];

-> caso queria colocar obejeto dentro de uma matriz utilize chaves {} ex:
const pessoa = {nome: "João", idade: 25, cidade: "São Paulo"};

-> caso queira saber quantos itens tem no seu array utilize o .length ex:
const lista = ["arroz", "feijão", "macarrão", "carne"];

console.log(lista.length);

-> para mostrar o ultimo item do array utilize o .length -1 ex:
const lista = ["arroz", "feijão", "macarrão", "carne"];

console.log(lista[lista.length - 1]);

-> para adicionar um item no final do array utilize o .push
const lista = ["arroz", "feijão", "macarrão", "carne"];
lista.push("batata"); ou lista[lista.length] = "batata";

-> para adicionar um item no inicio do array utilize o .unshift
const lista = ["arroz", "feijão", "macarrão", "carne"];
lista.unshift("batata");



/*
function alertaOla() {
    window.alert("Olá Mundo!");
    document.body.style.backgroundColor = "red";
}

function eventoDblClick() {
    window.alert("Clique duplo!");
    document.body.style.backgroundColor = "blue";
}

function viraVermelho() {
    let div = document.getElementById("teste");
    div.style.backgroundColor = "red";

}

function viraAzul() {
    let div = document.getElementById("teste");
    div.style.backgroundColor = "blue";
}

function adicionaTexto(){
    let p = document.getElementById("teste");
    p.append("Olá Mundo!");
}
function limpaTxt(){
    document.getElementById("campoTxt").value = "";
}
function mudou(){
    console.log("Mudou!");
}
function teclaPress(){
    let input = document.getElementById("campoTxt");
    console.log(input)
}


/*
const carro = { marca: "Fiat", modelo: "Uno", ano: 2020, placa: "ABC-1234", buzina: function() { console.log("Buzinando!"); }, completo: function() { return "A marca é" + this.marca + ", seu modelo é " + this.modelo + " e o ano é  " + this.ano; } };
    console.log(carro.ano);
    console.log(carro["modelo"]);
    console.log(carro.completo());


/*
function minhaFuncao(){
    var x = 2;
}


/*
function paraCelsius(fahrenheit) {
    return (5 / 9) * (fahrenheit - 32);
}

var x = paraCelsius(77);

console.log("A temperatura em Celsius é: " + x + "°C");


/*
function alertaOla() {
    window.alert("Olá Mundo!");
}


/*
//Função de cotação do Dólar
function realParaDolar(real, cotacaoDolar) {
    return valorDolar = real * cotacaoDolar;
}
var total = realParaDolar(100, 5.25);
window.alert("O valor total em Dólar em"+real+"R$ é de: "+total+"$");


/*
function soma(v1,v2) {
    return v1 + v2;
}
document.getElementById("txt").innerHTML = soma(10,20);
var resultado = soma(10,20);
alert(resultado);

/*
var idade, eleitor, resultado;
idade = 18;
eleitor = (idade >= 18) ? "Eleitor é maior de idade" : "Eleitor é menor de idade";

resultado = (idade > 60 && idade < 70); true or false
resultado = (idade === 60 || idade === 70); true or false
resultado = !(idade === 60); true or false - negação





var valor1, valor2, resultado;
valor1 = 10;
valor2 = 20;

resultado = (valor1 == valor2); igualdade
resultado = (valor1 != valor2); diferença
resultado = (valor1 > valor2); maior que
resultado = (valor1 < valor2); menor que
resultado = (valor1 >= valor2); maior ou igual
resultado = (valor1 <= valor2); menor ou igual
resultado = (valor1 === valor2); igualdade estrita

resultado = valor1 + valor2; soma
resultado = valor1 - valor2; subtração
resultado = valor1 * valor2; multiplicação
resultado = valor1 / valor2; divisão
resultado = valor1 % valor2; resto
resultado = valor1 ** valor2; exponenciação

valor1 += valor2; incremento
valor1 -= valor2; decremento

resultado = ++valor1; incremento
resultado = --valor2; decremento
console.log(resultado);


var pote = "pregos";
    console.log(pote);

    Declaração de variáveis
    let a, b, c;

    Atribuição de valores
    a = 5;
    b = 10;
    c = a + b;
    console.log(c); 


    document.getElementById("txt").innerHTML="texto";
    document.write("olá Mundo!");
    window.alert("olá Mundo!");
    console.log("olá Mundo!");

*/