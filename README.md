# Automação de Testes de FrontEnd com Cypress

Este é um projeto para testes automatizados de FrontEnd utilizando _Cypress_ e _TypeScript_. Seguindo o padrão _Page Objects_.

## Setup

1. Instalar Node 22 LTS + NPM

    - https://docs.npmjs.com/downloading-and-installing-node-js-and-npm

2. Instalar Git Client

    - https://git-scm.com/book/en/v2/Getting-Started-Installing-Git

3. Fazer um clone do projeto

    ```bash
    git clone https://github.com/fteixeira471/vr_frontend.git
    ```

4. Instalar dependências
    ```bash
    npm install
    ```

---

## Executando o teste

Foram adicionados alguns scripts no arquivo _package.json_ para facilitar a execução dos testes. As opções são as seguintes:

1. Abre o modo interativo do Cypress

```bash
npm run test:open
```

2. Executa os testes em modo headless utilizando o Electron (navegador instalado em conjunto com o Cypress)

```bash
npm test
```

3. Executa os testes em modo headless utilizando o Chrome

```bash
npm run test:chrome
```

4. Executa os testes em modo headless utilizando o Firefox

```bash
npm run test:firefox
```

---

## Estrutura das pastas do projeto

-   `cypress/e2e/`: descrição dos testes, bem como as interações e validações.
-   `cypress/pages/`: classes de Page Objects.
-   `cypress/utils/`: funções/métodos utilitários.
-   `cypress/support/`: configurações globais.
