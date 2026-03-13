const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const musicaFocoInput = document.querySelector('#alternar-musica');
const startPauseBt = document.querySelector('#start-pause');
const iniciarOuPausarBt = document.querySelector('#start-pause span');
const iniciarouPausarBtIcone = document.querySelector('.app__card-primary-butto-icon'); 
const tempoNaTela = document.querySelector('#timer');

// Sons
const musica = new Audio('./sons/luna-rise-part-one.mp3');
const audioPlay = new Audio('./sons/play.wav');
const audioPause = new Audio('./sons/pause.mp3');
const audioTempoFinalizado = new Audio('./sons/beep.mp3');
musica.loop = true;

// UPGRADE: Objeto de configuração para facilitar manutenção
const tempos = {
    'foco': 1500,
    'descanso-curto': 300,
    'descanso-longo': 900
};

let tempoDecorridoEmSegundos = tempos['foco']; 
let intervaloId = null;

musicaFocoInput.addEventListener('change', () => {
    musica.paused ? musica.play() : musica.pause();
});

// UPGRADE: Eventos simplificados chamando a lógica de tempo
focoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = tempos['foco'];
    alterarContexto('foco');
    focoBt.classList.add('active');
});

curtoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = tempos['descanso-curto'];
    alterarContexto('descanso-curto');
    curtoBt.classList.add('active');
});

longoBt.addEventListener('click', () => {
    tempoDecorridoEmSegundos = tempos['descanso-longo'];
    alterarContexto('descanso-longo');
    longoBt.classList.add('active');
});

function alterarContexto(contexto) {
    mostrarTempo(); // UPGRADE: Atualiza o número na tela assim que muda o modo
    botoes.forEach(botao => botao.classList.remove('active'));
    
    html.setAttribute('data-contexto', contexto);
    banner.setAttribute('src', `imagens/${contexto}.png`);
    
    switch (contexto) {
        case 'foco':
            titulo.innerHTML = `Otimize sua produtividade,<br><strong class="app__title-strong">mergulhe no que importa.</strong>`;
            break;
        case "descanso-curto":
            titulo.innerHTML = `Que tal dar uma respirada?,<br><strong class="app__title-strong">Relaxe por alguns minutos.</strong>`;
            break;
        case "descanso-longo":
            titulo.innerHTML = `Hora de uma pausa mais longa?<br><strong class="app__title-strong">Recarregue suas energias.</strong>`;
            break;
    }
}

const contagemRegressiva = () => {
    if (tempoDecorridoEmSegundos <= 0) {
        audioTempoFinalizado.play();
        zerar();
        alert('Tempo finalizado!');
        return;
    }
    tempoDecorridoEmSegundos -= 1;
    mostrarTempo();
}

startPauseBt.addEventListener('click', iniciarOuPausar);

function iniciarOuPausar() {
    if (intervaloId) {
        audioPause.play();
        zerar();
        return;
    }
    audioPlay.play();
    intervaloId = setInterval(contagemRegressiva, 1000);
    iniciarOuPausarBt.textContent = "Pausar";
    iniciarouPausarBtIcone.setAttribute('src', 'imagens/pause.png');
}

function zerar() {
    clearInterval(intervaloId);
    intervaloId = null;
    iniciarOuPausarBt.textContent = "Começar";
    iniciarouPausarBtIcone.setAttribute('src', 'imagens/play_arrow.png');
}

// UPGRADE: Função de tempo mais robusta usando String.padStart
function mostrarTempo() {
    const minutos = Math.floor(tempoDecorridoEmSegundos / 60);
    const segundos = tempoDecorridoEmSegundos % 60;
    
    // Formata para garantir sempre 2 dígitos (ex: 05:01 em vez de 5:1)
    const tempoFormatado = `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
    tempoNaTela.innerHTML = `${tempoFormatado}`;
}

mostrarTempo();