# Previsão do Tempo 🌤️🌧️

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/963d8c4f-f3fb-4011-a373-e493a4f550a8" />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-E96E50?style=for-the-badge&logo=openweather&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-F05A28?style=for-the-badge&logo=groq&logoColor=white)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Acessar_Site-8A2BE2?style=for-the-badge&logo=githubpages&logoColor=white)](https://alicesilva2012.github.io/previsao_tempo/)

> Uma aplicação web interativa de previsão do tempo para consultar a condição do clima em tempo real e receber sugestões de roupas geradas por Inteligência Artificial.

---

## 💻 Sobre o Projeto

O projeto **Previsão do Tempo** é uma plataforma web criada com o objetivo de fornecer informações climáticas precisas e em tempo real de qualquer cidade do mundo. Além da interface intuitiva e busca por texto, o projeto inova ao integrar uma IA que sugere roupas adequadas com base na temperatura e umidade atuais da região pesquisada.

Esse projeto destaca conceitos avançados de manipulação do DOM, consumo de múltiplas APIs RESTful, requisições assíncronas, métodos HTTP (`GET`/`POST`) e utilização de recursos nativos do navegador como a Web Speech API.

---

## ⚙️ Funcionalidades

- **Busca Meteorológica:** Consulta em tempo real da temperatura, umidade e ícones climáticos através da API do OpenWeatherMap.
- **Sugestão de Roupas (IA):** Envio dos dados climáticos atuais (temperatura e umidade) para a IA (via Groq API), que processa e retorna na tela uma sugestão de vestimenta adequada.
- **Tratamento de Assincronicidade:** Uso de `async/await` e blocos `try/catch` para lidar com requisições na web e garantir uma experiência fluida.

---

## 📊 Estrutura de Retorno dos Dados

Abaixo está o formato de como os dados processados pelas APIs são exibidos na interface para o usuário:

| Dado | Origem | Exemplo de Retorno |
| :--- | :--- | :--- |
| **Cidade** | OpenWeatherMap | São Paulo |
| **Temperatura** | OpenWeatherMap | 25 ºC |
| **Umidade** | OpenWeatherMap | Umidade: 60% |
| **Ícone** | OpenWeatherMap | 🌤️ *(Imagem dinâmica)* |
| **Sugestão de Roupa** | Groq API (IA) | "Use uma camiseta leve e bermuda. Não esqueça os óculos de sol." |

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação da página, campos de input, botões de ação e contêineres dinâmicos.
- **CSS3:** Estilização visual, layout estruturado com Flexbox, responsividade de elementos com a função matemática `clamp()` e microinterações de UI (transições de estado e `hover`).
- **JavaScript (Vanilla):**
  - Requisições HTTP (`fetch`) utilizando os métodos `GET` (clima) e `POST` (IA).
  - Lógica assíncrona com `async` / `await`.
  - Manipulação do DOM (`querySelector`, `innerHTML`, `textContent`).
- **APIs Externas:**
  - `OpenWeatherMap API`: Fornece os dados meteorológicos.
  - `Groq API (Modelos OpenAI)`: Processa as variáveis e gera textos de sugestão.

---

## 🌎 Teste meu projeto no seu navegador! 

- **Previsão do Tempo:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://alicesilva2012.github.io/previsao_tempo/)

---

## 🚀 Como Executar o Projeto Localmente

Caso queira clonar o projeto e rodar o código diretamente na sua máquina, siga os passos abaixo:

### Pré-requisitos

- Uma chave de API gratuita da [Groq](https://console.groq.com) (crie uma conta para gerar a sua) e do [OpenWeatherMap](https://openweathermap.org/api).
- Um navegador web moderno (Google Chrome, Firefox, Edge, etc.).
- [Git](https://git-scm.com) instalado na máquina.
- Um editor de código como o [VS Code](https://code.visualstudio.com/) (opcional).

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
   - Abra o arquivo `script.js` e insira suas chaves da **OpenWeatherMap** e da **Groq** nas variáveis correspondentes.

4. **Execute a aplicação:**
   - Dê um duplo clique no arquivo `index.html` para abri-lo no navegador, ou
   - Clique com o botão direito no `index.html` e selecione `Open with Live Server`.

---

## 📁 Estrutura do Arquivo

```mermaid
graph TD
    A[previsao_tempo] --> B[index.html]
    A --> C[style.css]
    A --> D[script.js]

    style B fill:#e34f26,stroke:#fff,stroke-width:2px,color:#fff
    style C fill:#1572b6,stroke:#fff,stroke-width:2px,color:#fff
    style D fill:#f7df1e,stroke:#333,stroke-width:2px,color:#000
```

---

<div align="center">
  <p>Gostou? Deixa uma estrela no repositório! ⭐️</p>
</div>
