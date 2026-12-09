<div align="center">
  <img src="assets/logo.png" alt="Logo do Incluir+" width="220" />
  <h1>Incluir+</h1>
  <p>
    <strong>Comunicação Aumentativa e Alternativa (CAA), acessibilidade e apoio com IA para Pessoas com Deficiência (PCD), pais e cuidadores.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Node.js-20.6%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 20.6+" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Google_Gemini_API-8E75B2?style=for-the-badge&logo=google&logoColor=white" alt="Gemini API" />
  </p>
</div>

---

## 📖 Sobre o Projeto

O **Incluir+** é uma interface web acessível desenvolvida para apoiar **Pessoas com Deficiência (PCD)**, **pais** e **cuidadores** no dia a dia. O projeto combina recursos de **Comunicação Aumentativa e Alternativa (CAA)**, orientação prática alimentada por Inteligência Artificial e ferramentas nativas de acessibilidade visual e auditiva.

---

## ✨ Funcionalidades

- 👥 **Perfis Personalizados:** Ambientes e contextos separados para PCD e para pais ou cuidadores.
- 🤖 **Assistente Virtual com IA:** Integração com a API Gemini para respostas adaptadas ao perfil ativo.
- ⚡ **Perguntas Rápidas:** Sugestões prontas para agilizar o início das interações.
- 🗣️ **Prancha de Comunicação (CAA):** Acesso rápido a frases essenciais e personalizadas com leitura em voz alta.
- 📅 **Gerador de Rotina Adaptada:** Criação assistida de rotinas estruturadas e acessíveis.
- 🎙️ **Entrada e Saída por Voz:** Reconhecimento de fala (microfone) e leitura automática das respostas em áudio.
- 💬 **Histórico Independente:** Conversas salvas separadamente para cada perfil durante a sessão.

---

## ♿ Recursos de Acessibilidade

| Recurso | Descrição |
| :--- | :--- |
| **🔠 Tamanho da Fonte** | Controles `A-`, `A` e `A+` para diminuir, restaurar ou ampliar o texto da interface. |
| **🌗 Alto Contraste** | Alterna para um tema de fundo preto, textos brancos e destaques em amarelo de alta visibilidade. |
| **📖 Leitura Fácil** | Aumenta o espaçamento entre letras, palavras e linhas para reduzir a fadiga visual e facilitar a leitura. |
| **🔊 Voz Automática** | Lê em voz alta automaticamente todas as respostas geradas pela Inteligência Artificial. |

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura o conteúdo e os elementos da página, como cabeçalhos, formulários, botões e áreas de conversa.
- **CSS3:** Define a aparência visual, como cores, espaçamento, tamanhos, responsividade e os modos de alto contraste e leitura fácil.
- **JavaScript (ES6+):** Controla as interações do site, incluindo a troca de perfis, o chat, o microfone e a leitura em voz alta.
- **Tailwind CSS (via CDN):** Fornece classes prontas para montar rapidamente a interface, facilitando a criação de layouts, espaçamentos, cores e componentes responsivos.
- **Web Speech API:** Permite utilizar recursos de voz no navegador, como reconhecer a fala do usuário e converter textos em áudio.
- **Google Gemini API:** Processa as mensagens enviadas e gera respostas inteligentes de acordo com o perfil selecionado.

---

## 📂 Estrutura do Projeto

```text
incluir+/
├── assets/
│   └── logo.png        # Identidade visual do projeto
├── index.html          # Estrutura da página e interface
├── styles.css          # Estilos personalizados e modos de acessibilidade
├── script.js           # Interação, voz, chat e integração com a IA
├── server.js           # Servidor Node.js e proxy seguro para a API
├── package.json        # Configurações e scripts do projeto
├── .env.example        # Modelo de variáveis de ambiente
└── README.md           # Documentação do projeto