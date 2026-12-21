# Previsão do Tempo 🌤️🌧️

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/963d8c4f-f3fb-4011-a373-e493a4f550a8" />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-E96E50?style=for-the-badge&logo=openweather&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-F05A28?style=for-the-badge&logo=groq&logoColor=white)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Acessar_Site-8A2BE2?style=for-the-badge&logo=githubpages&logoColor=white)](https://alicesilva2012.github.io/previsao_tempo/)

> Uma aplicação web interativa de previsão do tempo desenvolvida com **JavaScript Vanilla**, integrando a **OpenWeatherMap API**, **Web Speech API** e **Groq API (IA)** para consulta climática por texto ou voz e recomendações inteligentes de vestimenta em tempo real.

---

## 💻 Sobre o Projeto

O projeto **Previsão do Tempo** (`previsao_tempo`) foi desenvolvido para praticar o consumo assíncrono de múltiplas APIs RESTful, manipulação dinâmica do DOM e integração com recursos nativos do navegador sem depender de frameworks externos.

A aplicação permite consultar condições climáticas atualizadas de qualquer cidade do mundo — seja digitando ou utilizando reconhecimento de voz — e envia os dados meteorológicos coletados para um modelo de Inteligência Artificial, que gera sugestões personalizadas de roupas adequadas para a temperatura e umidade do momento.

---

## ⚙️ Funcionalidades

- **Busca Meteorológica em Tempo Real:** Consulta de temperatura atual, umidade relativa do ar e ícone dinâmico da condição climática via **OpenWeatherMap API**.
- **Reconhecimento de Voz (Web Speech API):** Botão de microfone integrado que captura o nome da cidade falado pelo usuário, preenche o campo de busca e dispara a consulta automaticamente.
- **Sugestão de Roupas com IA (Groq API):** Envio contextualizado da cidade, temperatura e umidade via requisição `POST` para a **Groq API**, retornando uma recomendação prática de vestimenta na interface.
- **Tratamento de Assincronicidade e Erros:** Uso de `async/await` combinado com blocos `try/catch` para gerenciar requisições externas e garantir feedback claro na interface.

---

## 🧠 Fluxo da Arquitetura

```mermaid
flowchart LR
    A[👤 Usuário] -->|Texto ou Voz| B[💻 Front-End JS]
    B <-->|Reconhecimento de Voz| C[🎙️ Web Speech API]
    B -->|GET /weather| D[🌤️ OpenWeatherMap API]
    D -->|Temp, Umidade e Ícone| B
    B -->|POST /chat/completions| E[🤖 Groq API]
    E -->|Sugestão de Roupa| B
```

---

## 📊 Estrutura de Retorno dos Dados

Abaixo está o formato de como os dados processados pelas APIs são exibidos na interface para o usuário:

| Dado | Origem | Exemplo de Retorno |
| :--- | :--- | :--- |
| **Cidade** | OpenWeatherMap | São Paulo |
| **Temperatura** | OpenWeatherMap | 25 °C |
| **Umidade** | OpenWeatherMap | Umidade: 67% |
| **Ícone** | OpenWeatherMap | 🌤️ *(Imagem dinâmica)* |
| **Sugestão de Roupa** | Groq API (IA) | *"Use uma camiseta de manga curta combinada com uma bermuda ou calça de tecido leve..."* |

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da página, campos de busca, botões de ação e contêineres dinâmicos.
- **CSS3:** Estilização visual, centralização com Flexbox, tipografia fluida com a função matemática `clamp()` e microinterações de interface (`transition` e `:hover`).
- **JavaScript (ES6+):**
  - Requisições HTTP assíncronas com `fetch` (`GET` e `POST`) e `async/await`.
  - Integração nativa com a **Web Speech API** (`SpeechRecognition`) para captura de áudio.
  - Manipulação dinâmica do DOM (`querySelector`, `innerHTML`, `textContent`).
- **APIs Externas:** OpenWeatherMap API e Groq API.
- **Git & GitHub Pages:** Versionamento de código e hospedagem estática.

---

## 🌎 Teste meu projeto no seu navegador! 

- **Previsão do Tempo:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://alicesilva2012.github.io/previsao_tempo/)

---

## 🚀 Como Executar o Projeto Localmente

Caso queira clonar o projeto e rodar o código diretamente na sua máquina, siga os passos abaixo:

### Pré-requisitos

- Uma chave de API gratuita da [Groq](https://groq.com) e da [OpenWeatherMap](https://openweathermap.org) (crie sua própria conta). 
- Um navegador web moderno com suporte à Web Speech API (Google Chrome, Microsoft Edge, etc.).
- [Git](https://git-scm.com) instalado na máquina.
- Um editor de código como o [VS Code](https://visualstudio.com) (opcional).

### ☕ Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/AliceSilva2012/previsao_tempo.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd previsao_tempo
   ```

3. **Configure suas chaves de API:**
   - Abra o arquivo `script.js` e insira suas chaves da **OpenWeatherMap** e da **Groq** nas constantes correspondentes.

4. **Execute a aplicação:**
   - Dê um duplo clique no arquivo `index.html` para abri-lo no navegador, ou
   - Clique com o botão direito no `index.html` e selecione `Open with Live Server` no VS Code.

---

## 📁 Estrutura de Arquivos

```text
previsao_tempo/
├── index.html
├── style.css
├── script.js
├── LICENSE
└── README.md
```

---

<div align="center">
  <p>Gostou? Deixa uma estrela no repositório! ⭐️</p>
</div>
