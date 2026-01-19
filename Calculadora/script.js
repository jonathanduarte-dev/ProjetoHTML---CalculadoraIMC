// Selecionar o formulário e o elemento de resultado
const form = document.querySelector('form');
const resultadoDiv = document.getElementById('resultado');

// Adicionar evento de submit ao formulário
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Previne o recarregamento da página
    
    // Obter os valores de altura e peso (idade é ignorada)
    const altura = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);
    
    // Validar se os valores são válidos
    if (altura <= 0 || peso <= 0) {
        resultadoDiv.innerHTML = '<p style="color: red;">Por favor, insira valores válidos!</p>';
        return;
    }
    
    // Calcular o IMC
    const imc = peso / (altura * altura);
    
    // Determinar a classificação do IMC
    let classificacao = '';
    let cor = '';
    
    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        cor = '#3498db'; // azul
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = 'Peso normal';
        cor = '#27ae60'; // verde
    } else if (imc >= 25 && imc < 30) {
        classificacao = 'Sobrepeso';
        cor = '#f39c12'; // laranja
    } else if (imc >= 30 && imc < 35) {
        classificacao = 'Obesidade grau 1';
        cor = '#e74c3c'; // vermelho
    } else if (imc >= 35 && imc < 40) {
        classificacao = 'Obesidade grau 2';
        cor = '#c0392b'; // vermelho escuro
    } else {
        classificacao = 'Obesidade grau 3';
        cor = '#7f1d1d'; // vermelho muito escuro
    }
    
    // Exibir o resultado
    resultadoDiv.innerHTML = `
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Classificação:</strong> <span style="color: ${cor}; font-weight: bold;">${classificacao}</span></p>
    `;
});