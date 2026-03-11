const sorteio = document.querySelector('.sorteio');
let button = document.querySelector('button#sortear');

let qntNumbers = 0;
let minValue = 0;
let maxValue = 0;
let repeatMode = false;
let luckyRound = 1;

// Presets de layout
function sorteioConfigLayout() {
    let modo = repeatMode ? "checked" : "";
    return `
        <div class="tutorial">
            <h1>Quero sortear:</h1>
            <p>defina o intervalo e a quantidade de números, clique em "Sortear" e veja os resultados na tela. É rápido e fácil!</p>
        </div>

        <div class="configs-sorteio">
            <div>
                <label for="numeros">números</label>
                <div class="input-wrapper">
                    <input type="number" 
                    name="numeros" id="numeros" 
                    value="${qntNumbers}" min="1" max="1000" 
                    required>
                </div>
            </div>

            <div>
                <label for="minimo">de</label>
                <div class="input-wrapper">
                    <input type="number" 
                    name="minimo" id="minimo" 
                    value="${minValue}" 
                    required>
                </div>
            </div>

            <div>
                <label for="maximo">até</label>
                <div class="input-wrapper">
                    <input type="number" 
                    name="maximo" id="maximo" 
                    value="${maxValue}" 
                    required>
                </div>
            </div>
        </div>

        
        <div class="repeat">
            <div class="switch">
                <input type="checkbox" name="check-box-repeat" id="check-box-repeat" ${modo}>
                <span class="slider"></span>
            </div>
            <label for="check-box-repeat">Não repetir número</label>
        </div>

        <button type="button" id="sortear">
            <div>
                <h1>Sortear</h1>
                <div class="icon">
                    <img src="assets/arrow-right.svg" alt="">
                </div>
            </div>
        </button>
    `
}
function resultadoLayout() {
    return `
        <div class="tutorial" style="text-align: center;">
            <h1>resultado do sorteio</h1>
            <p style="text-transform: uppercase; font: var(--overline);">
                ${luckyRound}° resultado
            </p>
        </div>

        <ul class="lista-numeros"></ul>

        <button type="button" id="reload" class="hidden">
            <div>
                <h1>Sortear novamente</h1>
                <div class="icon">
                    <img src="assets/reload-play-icon.svg" alt="">
                    <img src="assets/reload-arrow-icon.svg" alt="">
                </div>
            </div>
        </button>
    `;
}

sorteio.addEventListener('click', function(event) {
    if (event.target && event.target.id === "sortear") {
        // buscar inputs
        let inputQntNumbers = document.querySelector('#numeros');
        let inputMin = document.querySelector('#minimo');
        let inputMax = document.querySelector('#maximo');

        // definindo valores baseado nos valores do input
        qntNumbers = Number(inputQntNumbers.value);
        minValue = Number(inputMin.value);
        maxValue = Number(inputMax.value);
        repeatMode = document.querySelector('#check-box-repeat').checked;

        // Verificando se as configurações do sorteio são válidas
        if (qntNumbers <= 0 || qntNumbers >= 1000) {
            alert("A quantidade de números a serem sorteados devem ser no mínimo 1 e no máximo 1000");
            return;
        } else if (minValue >= maxValue) {
            alert("O valor mínimo deve ser menor que o valor máximo");
            return;
        } else if (maxValue <= minValue) {
            alert("O valor máximo deve ser maior que o valor mínimo");
            return;
        }
        
        // Transição de layout passo I.
        sorteio.classList.add("hidden");
        sorteio.setAttribute("style", "height: calc(auto + 3.5rem);"); // +espaço como reserva para entrada do button depois
        setTimeout(gerarSorteio, 200);
    } else if (event.target && event.target.id === "reload") {
        // Reconstroi layout + transição
        sorteio.classList.add("hidden");
        setTimeout(() => {
            sorteio.removeAttribute("style","animation: showButton 0.2s ease-in-out forwards;");
            sorteio.innerHTML = sorteioConfigLayout();
            sorteio.classList.remove("hidden");
        }, 200);
    }
})

function gerarSorteio() {
    // Transição de layout passo II.
    sorteio.innerHTML = resultadoLayout();
    sorteio.classList.remove("hidden");

    // Sorteando números...
    let i = 0;
    let sorteando = setInterval(() => {
        i++;
        sortearNumero(minValue, maxValue);
        if(i >= qntNumbers) {
            clearInterval(sorteando);
            setTimeout(showButton, 200);
        }
    }, 3000);
    
    luckyRound++;
}

function sortearNumero(min, max) {
    // Fórmula para sortear um número random com valores máximos e mínimos
    let num = Math.floor(Math.random() * (max - min + 1)) + min;

    inserirNaLista(num);
}

function inserirNaLista(number) {
    // Pegando a ul de numeros
    const listaDeNumeros = document.querySelector('.sorteio ul.lista-numeros');

    // Criando novo número(li)
    let novoNumero = document.createElement('li');
    novoNumero.classList.add("numero-sorteado");
    novoNumero.textContent = number.toString();
    
    // Colocando na lista de números(ul)
    listaDeNumeros.append(novoNumero);
}

function showButton() {
    // Recupera ref's e mostra button(+ transição)
    sorteio.setAttribute("style", "animation: upContent 0.5s forwards;")
    button = document.querySelector('button#reload');
    button.classList.remove("hidden");
}