require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
// Serve o index.html, style.css e script.js da pasta atual
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota para buscar o clima na OpenWeatherMap
app.get('/api/clima', async (req, res) => {
    const { cidade } = req.query;
    const chave = process.env.OPENWEATHER_API_KEY;

    if (!cidade) {
        return res.status(400).json({ erro: 'Cidade não informada.' });
    }

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${chave}&units=metric&lang=pt_br`;
        const resposta = await fetch(url);
        const dados = await resposta.json();
        res.status(resposta.status).json(dados);
    } catch (erro) {
        console.error('Erro OpenWeather:', erro);
        res.status(500).json({ erro: 'Erro ao buscar dados do clima.' });
    }
});

// Rota para pedir sugestão de roupa na Groq
app.post('/api/sugestao', async (req, res) => {
    const { cidade, temperatura, umidade } = req.body;
    const chaveIA = process.env.GROQ_API_KEY;

    try {
        const resposta = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${chaveIA}`
            },
            body: JSON.stringify({
                model: 'openai/gpt-oss-120b',
                messages: [
                    {
                        role: 'user',
                        content: `Me dê uma sugestão de qual roupa usar hoje. Estou na cidade de: ${cidade}. A temperatura atual é: ${temperatura} e a umidade está em: ${umidade}. Me dê sugestões em duas frases curtas.`
                    }
                ]
            })
        });

        const dados = await resposta.json();
        res.status(resposta.status).json(dados);
    } catch (erro) {
        console.error('Erro Groq:', erro);
        res.status(500).json({ erro: 'Erro ao obter resposta da IA.' });
    }
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
}

module.exports = app;