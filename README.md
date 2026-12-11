<div align="center">
  <img src="assets/logo.png" alt="Logo do Incluir+" width="220" />
  <h1>Incluir+</h1>
  <p>
    <strong>Assistente acessível de comunicação, rotina e apoio com IA para Pessoas com Deficiência (PCD), pais e cuidadores.</strong>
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

O **Incluir+** é uma aplicação web acessível criada para apoiar **Pessoas com Deficiência (PCD)**, **pais** e **cuidadores** em situações do cotidiano.

O projeto reúne três frentes em uma mesma interface:

- comunicação simples por texto e voz;
- orientação prática com Inteligência Artificial; e
- recursos visuais e auditivos adaptáveis.

As respostas da IA são adaptadas ao perfil selecionado e têm caráter **informativo e de apoio diário**, não substituindo acompanhamento médico, terapêutico, educacional ou jurídico especializado.

---

## 🎯 Objetivos

- facilitar a comunicação em momentos de necessidade;
- incentivar a autonomia da pessoa com deficiência;
- apoiar cuidadores na organização de rotinas adaptadas;
- reduzir barreiras visuais e cognitivas;
- tornar recursos de CAA e assistência por voz fáceis de encontrar e usar;
- manter a chave da API fora do navegador por meio de um servidor intermediário.

---

## ✨ Funcionalidades

### Perfis de uso

- **Para Você:** linguagem simples, direta e acolhedora para estudos, organização, tecnologia assistiva e comunicação.
- **Para Pais e Cuidadores:** respostas práticas sobre rotina, inclusão escolar, direitos, adaptação sensorial e acolhimento emocional.

Ao trocar de perfil, a interface muda de contexto, as perguntas rápidas são atualizadas e o histórico é exibido separadamente.

### Assistente com IA

- perguntas rápidas específicas para cada perfil;
- envio de mensagens por texto;
- entrada por reconhecimento de fala;
- histórico das últimas 10 mensagens enviado à IA para manter o contexto;
- conversas independentes para PCD e cuidadores durante a sessão;
- botão para iniciar uma nova conversa no perfil ativo;
- respostas com formatação segura de negrito e itálico;
- tentativas automáticas de reconexão com espera progressiva em falhas temporárias.

### Comunicação Aumentativa e Alternativa

- oito frases essenciais em botões grandes;
- frases de ajuda, sede, fome, dor, descanso, confirmação, negativo e agradecimento;
- campo para digitar uma frase personalizada;
- indicação visual da última frase que está sendo reproduzida;
- síntese de voz em português do Brasil.

### Gerador de rotina inclusiva

- necessidades para TEA, deficiência visual, auditiva, motora, intelectual e TDAH/neurodivergência;
- objetivos como manhã, estudos, sobrecarga sensorial, sono, escola e ambientes novos;
- campo opcional para idade e outros detalhes;
- respostas estruturadas em preparação, passo a passo e dicas de acolhimento;
- opção para ouvir ou copiar a rotina gerada.

---

## ♿ Recursos de Acessibilidade

| Recurso | Descrição |
| :--- | :--- |
| **Link de acesso direto** | Permite saltar diretamente para o conteúdo principal. |
| **Navegação por teclado** | Controles visíveis, botões semânticos e foco destacado. |
| **Avisos para leitores de tela** | Anúncios dinâmicos em uma região `aria-live`. |
| **Notificações acessíveis** | Mensagens de estado são exibidas em toasts sem usar `alert()`. |
| **Tamanho da fonte** | Controles `A-`, `A` e `A+`, entre 85% e 140%. |
| **Alto contraste** | Tema escuro com texto claro e detalhes amarelos de alta visibilidade. |
| **Leitura fácil** | Aumenta espaçamento entre linhas, letras e palavras. |
| **Voz automática** | Opcionalmente lê todas as respostas novas da IA. |
| **Ouvir individualmente** | Cada resposta, frase da CAA e rotina possui uma ação de leitura. |
| **Parar voz** | Cancela a reprodução ativa com um único controle. |
| **Interface responsiva** | Organização adaptada para celular, tablet e computador. |
| **Fontes legíveis** | Atkinson Hyperlegible e Inter, carregadas do Google Fonts. |

O reconhecimento de voz depende de suporte do navegador e de permissão para usar o microfone. A leitura em voz alta usa a Web Speech API disponível no navegador.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** estrutura semântica e regiões acessíveis.
- **CSS3:** temas, estados visuais e responsividade.
- **JavaScript ES6+:** perfis, chat, voz, CAA e geração de rotina.
- **Tailwind CSS via CDN:** componentes e utilidades visuais.
- **Web Speech API:** reconhecimento de fala e síntese em áudio.
- **Node.js:** servidor web leve e proxy da API.
- **Google Gemini API:** geração das respostas por Inteligência Artificial.
- **Variáveis de ambiente:** carregamento seguro da chave da API pelo servidor.

Não é necessário instalar dependências npm para a execução atual, pois o projeto utiliza módulos nativos do Node.js.

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js **20.6 ou superior**;
- uma chave da Google Gemini API;
- navegador moderno com JavaScript habilitado;
- internet para acessar Tailwind CSS, fontes e Gemini.

> Verifique a instalação com `node --version`.

### 1. Clonar o repositório

```bash
git clone https://github.com/gabrielfernandes2009/incluir-.git
cd incluir-
```

### 2. Configurar a chave da API

Crie o arquivo `.env` a partir do modelo:

```bash
copy .env.example .env
```

No Windows PowerShell, você também pode usar:

```powershell
Copy-Item .env.example .env
```

Abra `.env` e substitua o valor:

```env
GEMINI_API_KEY=sua_chave_da_google_gemini
```

Opcionalmente, é possível alterar a porta ou o endereço de rede:

```env
PORT=3000
HOST=0.0.0.0
GEMINI_API_KEY=sua_chave_da_google_gemini
```

A chave não é enviada ao HTML nem ao JavaScript do navegador. Ela é carregada pelo `server.js` e usada apenas nas chamadas ao servidor de IA.

### 3. Instalar dependências

Este projeto não possui dependências externas no momento:

```bash
npm install
```

O comando pode ser usado para preparar o ambiente e gerar o arquivo de lock, mas não é obrigatório para executar o servidor.

### 4. Iniciar

```bash
npm start
```

Ou execute diretamente:

```bash
node --env-file=.env server.js
```

Acesse:

```text
http://localhost:3000
```

Para permitir acesso pela rede local, mantenha `HOST=0.0.0.0` e use o endereço IP da máquina no dispositivo que realizará o teste.

---

## 🔌 API Interna

### `POST /api/chat`

Recebe o histórico da conversa e o prompt de sistema usado pelo perfil ativo.

Exemplo de corpo:

```json
{
  "contents": [
    {
      "role": "user",
      "parts": [{ "text": "Como posso organizar meu dia?" }]
    }
  ],
  "systemPrompt": "Você é uma companheira virtual de acessibilidade..."
}
```

Resposta de sucesso:

```json
{
  "text": "Resposta gerada pela IA"
}
```

O servidor aplica as seguintes proteções:

- tamanho máximo de corpo de 32 KB;
- máximo de 10 mensagens e 6.000 caracteres por parte;
- máximo de 3.000 caracteres no prompt de sistema;
- limite de 30 requisições por minuto por endereço;
- timeout de 30 segundos nas chamadas ao Gemini;
- resposta JSON sem cache;
- headers básicos contra MIME sniffing;
- chave da API mantida no servidor.

### Arquivos públicos

O servidor disponibiliza apenas uma lista limitada de arquivos:

- `/` e `/index.html`;
- `/script.js`;
- `/styles.css`;
- `/assets/logo.png`.

---

## 📂 Estrutura do Projeto

```text
incluir+/
├── assets/
│   └── logo.png             # Logotipo utilizado na página e no favicon
├── index.html               # Estrutura, perfis, chat, CAA e gerador de rotina
├── styles.css               # Temas, alto contraste, leitura fácil e animações
├── script.js                # Estado, chat, voz, CAA, rotina e chamadas à API
├── server.js                # Servidor HTTP, arquivos públicos e proxy seguro
├── package.json             # Nome, versão, engines e comando de inicialização
├── .env.example             # Modelo das variáveis de ambiente
├── .gitignore               # Arquivos locais ignorados pelo Git
└── README.md                # Documentação completa do projeto
```

---

## 🔒 Privacidade e Segurança

- arquivos `.env*` são ignorados pelo Git, exceto `.env.example`;
- a chave Gemini não deve ser adicionada ao HTML, JavaScript ou repositório;
- o histórico do chat fica em memória no navegador e é separado por perfil;
- não há banco de dados ou armazenamento persistente das conversas no projeto atual;
- atualizar ou fechar a página reinicia o histórico;
- mensagens enviadas à IA passam pela API da Google e estão sujeitas às políticas e ao processamento desse serviço;
- evite inserir dados médicos, documentos, contatos ou outras informações pessoais sensíveis.

---

## 🧪 Navegadores Recomendados

Chrome ou Edge em versões atuais são recomendados para testar todos os recursos de voz.

| Recurso | Observação |
| :--- | :--- |
| Interface e chat | Navegadores modernos |
| Alto contraste e leitura fácil | Navegadores modernos |
| Síntese de voz | Suporte varia conforme navegador e sistema |
| Reconhecimento por microfone | Geralmente requer navegador compatível, HTTPS ou `localhost` e permissão |

---

## ⚠️ Limitações Conhecidas

- não há persistência de chat após recarregar ou fechar a página;
- a qualidade e disponibilidade da voz dependem das funções instaladas no navegador e no sistema;
- o reconhecimento por microfone pode não estar disponível em navegadores de alguns dispositivos;
- o gerador de rotina usa uma chamada única à IA e não salva o resultado no servidor;
- Tailwind e Google Fonts dependem de conexão com CDN;
- o serviço Gemini pode ficar indisponível ou exigir cobrança, dependente da configuração da conta;
- as orientações da IA não substituem profissionais habilitados.

---

## 🛠️ Solução de Problemas

### `A IA ainda não está configurada no servidor`

Confirme que o arquivo `.env` existe e contém `GEMINI_API_KEY`. Reinicie o servidor após alterar o arquivo.

### `Não foi possível conectar ao serviço de IA`

Verifique sua conexão, a validade da chave e se o modelo configurado está disponível para sua conta.

### Porta já está em uso

Altere a variável `PORT` no `.env`, por exemplo:

```env
PORT=8080
```

Depois reinicie o servidor e acesse `http://localhost:8080`.

### Microfone não funciona

- confirme a permissão do navegador;
- use Chrome ou Edge atualizado;
- acesse via `localhost` ou HTTPS;
- verifique se outro aplicativo não está bloqueando o dispositivo de entrada.

---

## 🤝 Contribuindo

Contribuições são bem-vindas.

1. Faça um fork do projeto.
2. Crie uma branch para sua alteração:

   ```bash
   git checkout -b minha-melhoria
   ```

3. Faça commits claros e pequenos.
4. Teste a interface em perfil PCD e cuidador.
5. Valide teclado, alto contraste, leitura fácil e estados da IA.
6. Abra um Pull Request descrevendo o problema, a solução e como testar.

---

## ⚖️ Aviso sobre Uso

O Incluir+ pode apoiar o cotidiano e a comunicação, mas não realiza diagnóstico, prescrição, tratamento ou orientação jurídica oficial. Em situações médicas, legais ou de risco, procure profissionais especializados e os canais adequados de atendimento.

---

## 📄 Licença

Verifique a licença antes de redistribuir ou utilizar este projeto em produção.