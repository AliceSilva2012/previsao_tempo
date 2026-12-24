async function cliqueBotao() {
    let cidade = document.querySelector('.input-cidade').value;
    let caixa = document.querySelector('.caixa-media');

    let respostaServidor = await fetch(`/api/clima?cidade=${encodeURIComponent(cidade)}`);
    let dadosJson = await respostaServidor.json();

    if (!respostaServidor.ok) {
        caixa.innerHTML = `<p class="cidade">Cidade não encontrada.</p>`;
        return;
    }

    caixa.innerHTML = `
        <h2 class="cidade">${dadosJson.name}</h2>
        <p class="temp">${Math.floor(dadosJson.main.temp)} ºC</p>
        <img class="icone" src="https://openweathermap.org/img/wn/${dadosJson.weather[0].icon}.png">
        <p class="umidade">Umidade: ${dadosJson.main.humidity}%</p>
        <button class="botao-ia" onclick="pedirSugestaoRoupa()">Sugestão de roupa</button>
        <p class="respostaIA"></p>
    `;
}

function detectaVoz() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert('Seu navegador não suporta reconhecimento de voz. Use o Google Chrome.');
        return;
    }

    let reconhecimento = new SpeechRecognition();

    reconhecimento.lang = 'pt-BR';
    reconhecimento.continuous = false;
    reconhecimento.interimResults = false;

    reconhecimento.start();

    reconhecimento.onstart = function() {
        console.log('Ouvindo...');
    };

    reconhecimento.onresult = function(evento) {
        let textoTranscrito = evento.results[0][0].transcript;
        console.log(textoTranscrito);

        document.querySelector('.input-cidade').value = textoTranscrito;
        cliqueBotao();
    };

    reconhecimento.onerror = function(evento) {
        console.log('Erro:', evento.error);
    };
}

async function pedirSugestaoRoupa() {
    let temperatura = document.querySelector('.temp').textContent;
    let umidade = document.querySelector('.umidade').textContent;
    let cidade = document.querySelector('.cidade').textContent;
    let elementoResposta = document.querySelector('.respostaIA');

    elementoResposta.textContent = 'Gerando sugestão...';

    try {
        let resposta = await fetch('/api/sugestao', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cidade, temperatura, umidade })
        });

        let dados = await resposta.json();

        if (dados.choices && dados.choices[0]) {
            elementoResposta.textContent = dados.choices[0].message.content;
        } else {
            elementoResposta.textContent = 'Erro na sugestão, resposta não encontrada.';
        }
    } catch (erro) {
        console.error('Erro na requisição:', erro);
        elementoResposta.textContent = 'Erro ao obter resposta da IA.';
    }
}