///elementos ID

const containerInput = document.getElementById("container");
const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById ("altura");
const botao = document.getElementById("imcForm");
const resultado = document.getElementById("result");

/// elementos div

const imcValueElement = document.getElementById("imcValue");
const imcCategoryElement = document.getElementById("imcCategory");
const imcDescriptionElement = document.getElementById("imcDescription");
const resultDiv = document.getElementById("result");

///variaveis de descrição
let categoria;
let descricao;
let cor;

///eventos
botao.addEventListener('submit', function (e){
    e.preventDefault ();

    ///declarar valores a variaveis

const peso = parseFloat(pesoInput.value);
const altura = parseFloat(alturaInput.value);

///Calcular o IMC

const imc = peso / (altura*altura); 
const imcArredondamento = imc.toFixed(1);

///classificação do imc

if (imc < 18.5) {
    categoria = "anêmico";
    descricao = "Você está com anemia. Por favor, procure um médico.";
    cor = 'rgba(243, 21, 21, 1)';
}

else if (imc >= 18.5 && imc <25) {
    categoria = "normal";
    descricao = "Você está com o peso normal. Nada a se preocupar";
    cor = 'rgba(118, 255, 7, 1)';
}

else if (imc > 25 && imc < 30) {
    categoria = "sobrepeso";
    descricao = "Você está sobrepeso. Nada preocupante, mas tome cuidado";
    cor = 'rgba(236, 234, 88, 1)';
}

else if (imc >= 30 && imc < 35) {
    categoria = "obesidade grau 1";
    descricao = "Você está obeso. Considere fazer uma dieta. Obesidade é doença";
    cor = 'rgba(255, 252, 82, 1)';
}

else if (imc >= 35 && imc <40) {
    categoria ="obesidade grau 2";
    descricao = "Você está com obesidade grau 2. Por favor, deixe o sedentarismo de lado e FAÇA uma dieta";
    cor = 'rgba(243, 63, 57, 1)';
}
else {
    categoria = "obesidade grau 3";
    descricao = "Você está com obesidade grau 3. Por favor procure um médico urgentemente";
    cor = 'rgba(241, 0, 0, 1)';
}
/// mostrar texto 
imcValueElement.textContent = imcArredondamento;
imcCategoryElement.textContent = categoria;
imcDescriptionElement.textContent = descricao;

///cor de fundo

resultDiv.style.backgroundColor = cor
resultDiv.classList.add('show');
imcDescriptionElement.style.color = 'rgba(0, 0, 0, 1)';

});

