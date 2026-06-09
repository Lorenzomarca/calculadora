
const menuOperacoes = document.getElementById('menu-operacoes');
const calcContainer = document.getElementById('calc-container');
const cards = document.querySelectorAll('.card');


cards.forEach(card => {
    card.addEventListener('click', () => {
        const operacaoDesejada = card.getAttribute('data-op');

        menuOperacoes.classList.add('hidden');

        calcContainer.classList.remove('hidden');
        document.getElementById(`box-${operacaoDesejada}`).classList.remove('hidden');
    });
});


function fecharOperacao() {

    calcContainer.classList.add('hidden');
    const allBoxes = document.querySelectorAll('.calc-box');
    allBoxes.forEach(box => box.classList.add('hidden'));

    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = '');
    const resultados = document.querySelectorAll('.resultado span');
    resultados.forEach(res => res.innerText = '-');

    menuOperacoes.classList.remove('hidden');
}


function calcular(tipo) {
    let n1, n2, resultado;

    if (tipo === 'soma') {
        n1 = parseFloat(document.getElementById('soma-n1').value);
        n2 = parseFloat(document.getElementById('soma-n2').value);
        resultado = n1 + n2;
        document.getElementById('res-soma').innerText = isNaN(resultado) ? "Inválido" : resultado;
    } 
    else if (tipo === 'subtracao') {
        n1 = parseFloat(document.getElementById('sub-n1').value);
        n2 = parseFloat(document.getElementById('sub-n2').value);
        resultado = n1 - n2;
        document.getElementById('res-subtracao').innerText = isNaN(resultado) ? "Inválido" : resultado;
    } 
    else if (tipo === 'multiplicacao') {
        n1 = parseFloat(document.getElementById('mult-n1').value);
        n2 = parseFloat(document.getElementById('mult-n2').value);
        resultado = n1 * n2;
        document.getElementById('res-multiplicacao').innerText = isNaN(resultado) ? "Inválido" : resultado;
    } 
    else if (tipo === 'divisao') {
        n1 = parseFloat(document.getElementById('div-n1').value);
        n2 = parseFloat(document.getElementById('div-n2').value);
        if (n2 === 0) {
            document.getElementById('res-divisao').innerText = "Erro (div. por 0)";
        } else {
            resultado = n1 / n2;
            document.getElementById('res-divisao').innerText = isNaN(resultado) ? "Inválido" : resultado;
        }
    }
}