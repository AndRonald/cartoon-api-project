# 🪐 Desenhos: Personagens (Rick and Morty API)

Este projeto é um exemplo prático de consumo de API pública e manipulação dinâmica do DOM (Document Object Model) usando JavaScript. Ele exibe cards de personagens da série animada *Rick and Morty*.

## 🚀 Tecnologias Utilizadas

* **HTML5:** Estrutura básica da página.
* **CSS3:** Estilização responsiva e moderna (`styles.css`).
* **JavaScript (ES6+):** Lógica para consumo da API e manipulação do DOM (`script.js`).

## 💡 Conceitos Demonstrados

O projeto exemplifica os seguintes conceitos fundamentais do desenvolvimento Front-end:

1.  **Consumo de API (`fetch()`):**
    * [cite_start]Faz requisições assíncronas ao *endpoint* `https://rickandmortyapi.com/api/character`[cite: 15].
    * [cite_start]Utiliza `async/await` para lidar com as `Promises` retornadas por `fetch()` e `response.json()`[cite: 8, 9].
    * [cite_start]Trata erros de requisição e exibe mensagens de *status* ("Carregando..." ou "Erro")[cite: 4].
2.  **Manipulação Dinâmica do DOM:**
    * [cite_start]Usa métodos como `document.createElement()`, `appendChild()`, `textContent` e `className` para construir dinamicamente os elementos HTML (os *cards*) com base nos dados recebidos da API[cite: 6, 10, 11].
    * [cite_start]A grade de cards é atualizada de forma dinâmica[cite: 6].
3.  **Paginação e Busca:**
    * [cite_start]Implementa o botão **"Carregar mais"** para buscar a próxima página de resultados, utilizando a URL fornecida pelo campo `info.next` da resposta da API[cite: 16].
    * Implementa uma **barra de busca** com *debounce* (atraso de 500ms) que filtra os personagens por nome (`?name=`) na API.
4.  **Estrutura de Dados:**
    * [cite_start]Processa a resposta JSON da API, que contém os campos `name`, `status`, `species` e `image` para montar os cards[cite: 13, 17].

## ⚙️ Como Executar o Projeto

1.  **Clone ou Baixe** este repositório.
2.  **Abra o arquivo `index.html`** em seu navegador (Chrome, Firefox, etc.).

Como o projeto utiliza apenas HTML, CSS e JavaScript Vanilla, ele não requer *build* ou ambiente Node.js, podendo ser executado diretamente pelo navegador.

## 📝 Detalhes da API

| Característica | Detalhe |
| :--- | :--- |
| **API Escolhida** | [cite_start]Rick and Morty API (pública e sem token) [cite: 13] |
| **Endpoint Base** | [cite_start]`https://rickandmortyapi.com/api/character` [cite: 15] |
| **Campos Utilizados** | [cite_start]`name`, `status`, `species`, `image` [cite: 13] |
| **Paginação** | [cite_start]Gerenciada pela API via `info.next` [cite: 16] |

## 📁 Estrutura de Arquivos

* `index.html`: Estrutura HTML da página, incluindo a barra de busca e o contêiner de cards.
* `script.js`: Toda a lógica JavaScript (funções `fetchCharacters`, `renderCharacters`, e *handlers* de busca/botão).
* `styles.css`: Estilos para layout e responsividade.
* `teoria_api.pdf`: Documento teórico descrevendo os conceitos de API, DOM Manipulation e a escolha da API.
