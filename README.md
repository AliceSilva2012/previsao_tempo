# Previsão do Tempo 🌦️🤖

<img width="1440" height="900" alt="image" src="https://github.com/user-attachments/assets/98916082-36c5-46e3-87d2-b089f29926f1" />

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![OpenWeatherMap API](https://img.shields.io/badge/OpenWeatherMap-EB6E4B?style=for-the-badge&logo=icloud&logoColor=white)
![Groq API](https://img.shields.io/badge/Groq%20API-F55036?style=for-the-badge&logo=fastapi&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini%20Pro-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

> Uma aplicação web full-stack de previsão do tempo desenvolvida com **Node.js** e **Express.js**, integrando consulta climática em tempo real, reconhecimento de voz e sugestões personalizadas de roupa geradas por Inteligência Artificial — com back-end intermediário para proteger as chaves de API via variáveis de ambiente (`.env`).

---

## 💻 Sobre o Projeto

O projeto **Previsão do Tempo** (`previsao_tempo`) foi desenvolvido para praticar o consumo assíncrono de APIs REST, reconhecimento de voz no navegador e segurança no uso de credenciais por meio de um servidor back-end.

A aplicação permite pesquisar qualquer cidade digitando ou falando pelo microfone, exibindo temperatura atual, umidade e ícone da condição climática via **OpenWeatherMap API**, além de gerar sugestões rápidas de roupa usando a **Groq API**. Todo o tráfego com as APIs externas passa pelo `server.js`, mantendo as chaves fora do código do front-end e fora do repositório no GitHub.

---

## 🌎 Teste meu projeto no seu navegador!

- **🔗 Previsão do Tempo:** [VEJA ESTE PROJETO NO SEU NAVEGADOR!](https://previsao-tempo-project.vercel.app)

> [!TIP]
> Quer rodar na sua máquina? Veja o passo a passo na seção [Como Executar o Projeto Localmente](#-como-executar-o-projeto-localmente) abaixo.

---

## ⚙️ Funcionalidades

- **Consulta de Clima em Tempo Real:** Busca de temperatura (em ºC), umidade relativa do ar e ícone meteorológico de qualquer cidade através da **OpenWeatherMap API** (`GET /api/clima`).
- **Pesquisa por Voz:** Reconhecimento de fala nativo do navegador com a **Web Speech API** (`SpeechRecognition` em `pt-BR`), preenchendo o campo e disparando a busca automaticamente.
- **Sugestão de Roupa com IA:** Rota dedicada (`POST /api/sugestao`) integrada à **Groq API** que analisa a cidade, temperatura e umidade atuais para recomendar o que vestir em duas frases curtas.
- **Proteção de Chaves de API (`.env`):** O servidor Express lê as credenciais diretamente de variáveis de ambiente (`dotenv`), impedindo a exposição de chaves no código do navegador ou no GitHub.

---

## 🏗️ Arquitetura

O projeto utiliza uma arquitetura dividida em duas camadas principais:

- **Front-end (`index.html`, `style.css`, `script.js`):** responsável pela interface de busca, captura de áudio via Web Speech API, renderização dinâmica dos dados climáticos e comunicação assíncrona com o back-end via Fetch API.
- **Back-end (`server.js`):** responsável por servir os arquivos estáticos, ler as chaves do `.env` e intermediar as chamadas para a OpenWeatherMap API e Groq API.

---

## 🧠 Fluxo da Arquitetura

```mermaid
flowchart LR
    A[🎤 Usuário / Navegador] -->|Texto ou Web Speech API| B[💻 Front-End]
    B -->|GET /api/clima?cidade=...| C[⚙️ Servidor Express]
    B -->|POST /api/sugestao| C
    C -.->|Lê chaves| D[(🔒 .env)]
    C -->|Temperatura & Umidade| E[🌦️ OpenWeatherMap API]
    C -->|Prompt de Roupa| F[🤖 Groq API]
```

---

## 🔌 Endpoints da API REST

O servidor Express expõe duas rotas dedicadas para consultar o clima e gerar recomendações com IA sem expor credenciais no cliente:

| Método | Rota | Descrição | Corpo / Retorno |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/clima` | Recebe o nome da cidade via query param (`?cidade=`) e retorna os dados meteorológicos da OpenWeatherMap. | `JSON` (dados do clima) |
| `POST` | `/api/sugestao` | Envia cidade, temperatura e umidade para a Groq API e devolve uma sugestão curta de roupa. | Body: `{ cidade, temperatura, umidade }` → `JSON` |

---

## 📸 Demonstração das Funcionalidades

### 1. Busca de Clima por Texto ou Voz
Pesquise qualquer cidade digitando ou usando o botão de microfone (**Web Speech API**) para visualizar a temperatura atual, a umidade e o ícone meteorológico da **OpenWeatherMap API**.

<img width="1440" height="417" alt="image" src="https://github.com/user-attachments/assets/320fe146-5567-46e8-aff2-cca98f6a893a" />

### 2. Sugestão de Roupa com Inteligência Artificial
Ao clicar em **Sugestão de roupa**, o front-end envia os dados do clima para `POST /api/sugestao` e exibe uma recomendação curta gerada pela **Groq API**.

<img width="1438" height="496" alt="image" src="https://github.com/user-attachments/assets/9ad9d180-013b-4f9f-8f07-43dac714281a" />

---

## 🚀 Como Executar o Projeto Localmente

Caso queira clonar o projeto e rodar o código diretamente na sua máquina, siga os passos abaixo:

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18.x ou superior recomendada).
- [Git](https://git-scm.com) instalado na máquina.
- Uma chave gratuita da [OpenWeatherMap](https://openweathermap.org/api) e da [Groq](https://console.groq.com/).
- Um editor de código como o [VS Code](https://code.visualstudio.com/).

### ☕ Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/AliceSilva2012/previsao_tempo.git
   ```

2. **Acesse a pasta do projeto:**
    ```bash
    cd previsao_tempo
    ```

3. **Instale as dependências (`express`, `dotenv`, `cors`):**
   ```bash
   npm install
   ```

4. **Configure as variáveis de ambiente:**
   Crie um arquivo .env na raiz do projeto com as suas chaves:
   ```bash
   OPENWEATHER_API_KEY=sua_chave_openweathermap
   GROQ_API_KEY=sua_chave_groq
   ```

5. **Execute o servidor (Back-end):**
   ```bash
   node server.js
   ```

> [!WARNING]
> Se estiver no macOS/Windows e ocorrer erro de certificado SSL SELF_SIGNED_CERT_IN_CHAIN, rode: `NODE_TLS_REJECT_UNAUTHORIZED=0 node server.js`

6. **Acesse no navegador:**
   ```bash
   http://localhost:5000
   ```

---

### 🧪 Como Testar os Endpoints (`curl`)

Com o servidor rodando localmente (`node server.js`), você pode testar as rotas diretamente pelo terminal:

<details>
<summary><b>⚡️ Ver comandos <code>curl</code> para testar a API</b></summary>

```bash
# 1. Consultar o clima de uma cidade
curl "http://localhost:5000/api/clima?cidade=Maua"

# 2. Pedir sugestão de roupa para a IA
curl -X POST http://localhost:5000/api/sugestao \
  -H "Content-Type: application/json" \
  -d '{"cidade": "Mauá", "temperatura": "34 ºC", "umidade": "Umidade: 45%"}'
```

</details>

---

## 🛠️ Tecnologias Utilizadas

| Categoria | Tecnologias |
|---|---|
| **Back-end** | Node.js, Express.js, Dotenv, CORS |
| **Front-end** | HTML5, CSS3, JavaScript (ES6+) |
| **APIs Externas** | OpenWeatherMap API, Groq API, Web Speech API |
| **Integração** | Fetch API, REST, `async/await` |
| **Segurança** | Variáveis de ambiente (`.env`) + `.gitignore` |
| **Versionamento & Deploy** | Git, GitHub, Vercel |

---

## 🤝 Desenvolvimento & Mentoria com IA

Este projeto foi desenvolvido com o auxílio do **Google Gemini Pro**, atuando como tutor técnico e *pair programmer* durante a migração das chaves de API para o back-end com `.env`, criação das rotas Express, depuração de certificados TLS e documentação do repositório.

---

## 📁 Estrutura de Arquivos

```text
previsao_tempo/
├── .env                # Chaves de API locais (ignorado pelo Git)
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── script.js
├── server.js
└── style.css
```

---

**Gostou? Deixa uma estrela no repositório! ⭐️**
