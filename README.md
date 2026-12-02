# Incluir+

<p align="center">
  <img src="assets/logo.png" alt="Logo do Incluir+" width="220">
</p>

**Incluir+** é uma interface web acessível de apoio para Pessoas com Deficiência (PCD), pais e cuidadores. O projeto combina comunicação aumentativa e alternativa (CAA), orientação prática com Inteligência Artificial e recursos de acessibilidade visual e auditiva.

## Recursos

- Perfis separados para PCD e para pais ou cuidadores
- Assistente virtual integrado à API Gemini
- Sugestões de perguntas rápidas
- Entrada de texto e reconhecimento de voz
- Prancha de comunicação rápida
- Frases personalizadas com leitura em voz alta
- Gerador de rotina adaptada
- Controle de tamanho da fonte
- Modo de alto contraste
- Modo de leitura fácil
- Leitura automática das respostas
- Histórico independente de conversa por perfil

## Tecnologias

- **HTML5:** estrutura o conteúdo e os elementos da página, como cabeçalhos, formulários, botões e áreas de conversa.
- **CSS3:** define a aparência visual, como cores, espaçamento, tamanhos, responsividade e os modos de alto contraste e leitura fácil.
- **JavaScript:** controla as interações do site, incluindo a troca de perfis, o chat, o microfone e a leitura em voz alta.
- **Tailwind CSS via CDN:** fornece classes prontas para montar rapidamente a interface, facilitando a criação de layouts, espaçamentos, cores e componentes responsivos.
- **Web Speech API:** permite utilizar recursos de voz no navegador, como reconhecer a fala do usuário e converter textos em áudio.
- **API Gemini:** processa as mensagens enviadas e gera respostas inteligentes de acordo com o perfil selecionado.

## Estrutura do projeto

```text
incluir+/
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── logo.png
└── README.md
```

- `index.html`: estrutura da página e interface
- `styles.css`: estilos personalizados e modos de acessibilidade
- `script.js`: interação, voz, chat e integração com a IA

## Como executar

1. Abra o arquivo `index.html` diretamente no navegador ou sirva a pasta com um servidor local.

Exemplo usando Node.js:

```powershell
npx serve .
```

Depois, acesse o endereço exibido pelo servidor, normalmente `http://localhost:3000`.

## Configuração da API Gemini

A integração está preparada no arquivo `script.js`:

```javascript
const apiKey = "";
```

Informe uma chave válida da API Gemini na variável `apiKey` ou disponibilize-a por um mecanismo seguro fornecido pelo ambiente em que o projeto será publicado.

> Não publique chaves reais diretamente no código-fonte de um repositório público. Para produção, utilize variáveis de ambiente ou um backend intermediário.

## Recursos de acessibilidade

### Tamanho da fonte

Use os botões `A-`, `A` e `A+` para diminuir, restaurar ou aumentar o tamanho do texto.

### Alto contraste

Ativa uma combinação de fundo preto, texto branco e destaques amarelos.

### Leitura fácil

Aumenta o espaçamento entre linhas, palavras e letras para facilitar a leitura.

### Voz automática

Quando ativada, solicita que as respostas geradas pela IA sejam lidas em voz alta automaticamente.

## Permissões do navegador

Alguns recursos podem solicitar permissão para:

- Usar o microfone
- Acessar a síntese de voz
- Copiar conteúdo para a área de transferência

Essas permissões dependem do navegador e podem ser configuradas nas opções de privacidade e segurança do site.

## Observação

As respostas da Inteligência Artificial são destinadas a apoio informativo e cotidiano. Elas não substituem acompanhamento médico, terapêutico, jurídico ou profissional especializado.

## Melhorias futuras

- Configuração segura da chave da API por backend
- Persistência de preferências e conversas
- Testes automatizados
- Suporte a outros idiomas
- Melhor visualização responsiva em dispositivos móveis
- Integração com módulos específicos de CAA
