# Automation Exercise - Test Automation Challenge

> Projeto desenvolvido para o desafio técnico de **Engenheiro de Qualidade**, utilizando **Playwright**, **TypeScript**, **Cucumber (BDD)** e **Page Object Model**, cobrindo testes **Web (UI)** e **API**.

---

# Objetivo

Este projeto automatiza os principais fluxos da aplicação **Automation Exercise**, atendendo aos requisitos obrigatórios propostos no desafio.

Foram implementados testes para:

- Interface Web (BDD + Gherkin)
- API REST
- Arquitetura em Page Objects
- Separação entre regras de negócio e implementação
- Evidências automáticas em caso de falha (coloquei um teste especifico que falha para visualizar como é retornado, evitei de colocar o skip para justamente verificar o retono quando tem falha)
- Organização por funcionalidades

---

# Tecnologias utilizadas

| Tecnologia | Finalidade |
|------------|------------|
| Playwright | Automação Web e API |
| TypeScript | Linguagem principal |
| Cucumber | Execução BDD |
| Gherkin | Escrita dos cenários |
| Page Object Model | Organização das páginas |
| Dotenv | Configuração de ambiente |

---

# Arquitetura utilizada

O projeto segue uma arquitetura baseada em responsabilidades.

## Features

Contêm apenas regras de negócio escritas em linguagem natural.

Exemplo:

```gherkin
Scenario: Login com sucesso

Given que o usuário acessa a tela de login
When informa credenciais válidas
Then deve visualizar a mensagem de login realizado
```

---

## Step Definitions

Responsáveis apenas por ligar o texto do Gherkin às implementações.

Não possuem regras de automação complexas.

---

## Pages

Toda interação com a interface foi encapsulada em classes Page Object.

Exemplo:

```text
LoginPage

CadastroPage

ProductsPage

CheckoutPage

NavigationPage
```

Assim, qualquer alteração na interface exige mudança apenas na respectiva página.

---

## Config

Centraliza informações reutilizáveis:

- usuário padrão
- configurações
- variáveis de ambiente

---

## API

Os testes de API foram implementados utilizando **APIRequestContext** do próprio Playwright, conforme solicitado pelo desafio.

---

# Casos de teste implementados

## Web

| ID | Caso |
|-----|------|
| W01 | Cadastro de usuário |
| W02 | Login válido |
| W03 | Login inválido |
| W04 | Busca de produtos |
| W05 | Adicionar produto ao carrinho |
| W06 | Checkout completo |
| W07 | Remover produto do carrinho |
| W08 | Validação de campo obrigatório |
| W09 | Navegação por categorias |
| W10 | Scenario Outline + Examples |
| W11 | Organização utilizando Tags |
| W12 | Evidências automáticas em falha |

---

## API

| ID | Caso |
|-----|------|
| A01 | GET Products | Validar status code e estrutura do response
| A02 | GET Brands | Validar status code e estrutura do response. 
| A03 | POST Search Product | Enviar request com parâmetro válido. Validar resposta
| A04 | POST Search Product sem parâmetro | Enviar request sem o parâmetro obrigatório. Validar comportamento da API
| A05 | POST Create Account | Criar conta via API. Validar status e resposta. 
| A06 | POST Verify Login válido | Autenticar com credenciais corretas. Validar resposta. 
| A07 | POST Verify Login inválido | Autenticar com credenciais incorretas. Validar comportamento da API
| A08 | DELETE Delete Account | Remover a conta criada. Validar status e efeito da operação.
| A09 | PUT Update Account | Atualizar dados da conta. Validar status e resposta. 
| A10 | Validação de Schema | Implementar validação programática de schema em pelo menos um endpoint.

---

# Padrões utilizados

- Page Object Model
- Reutilização de Steps
- Gherkin
- Boas práticas de Playwright
- Dados configuráveis via `.env`, isso é importante para evitar de colocarmos informações e credenciais sensiveis diretamente no teste, mesmo considerando este projeto simples, coloquei mesmo assim para usar como regra. E tambem evita de sempre colocar o link do ambiente em cada teste, não fica bonito. 

---

# Instalação

## Clonar

```bash
git clone https://github.com/opedroamarall/automation-project.git

cd automation-project
```

---

## Instalar dependências

```bash
npm install
```

---

## Instalar navegadores

```bash
npx playwright install
```

---

# Configuração

Crie um arquivo na raiz do projeto:

```text
.env
```

Exemplo:

```env
BASE_URL=https://automationexercise.com

TEST_USER_PASSWORD=Password@123

obs: Se fosse um projeto de um cliente, isso não seria passado aqui no README.
```

---

# Executando os testes

## Todos

```bash
npm run test:all
```

---

## Apenas API

```bash
npm run test:api
```

---

## Apenas BDD

```bash
npm run test:bdd
```

---

## Validar Steps sem executar

```bash
npm run test:bdd:dry
```

---

## Apenas Smoke

```bash
npm run test:bdd:smoke
```

---

## Apenas Regression

```bash
npm run test:bdd:regression
```

---

# Relatórios

## Playwright

Após a execução dos testes de API:

```bash
npx playwright show-report
```

---

## Cucumber

Ao final da execução BDD é gerado automaticamente:

```text
cucumber-report.html
```

Para abrir:

```bash
npm run report:bdd
```

---

# Evidências

Em caso de falha, o Playwright gera automaticamente:

- Screenshot
- Vídeo
- Trace

Esses arquivos ficam disponíveis na pasta:

```text
test-results/
```

---

# Organização por Tags

Exemplo:

```gherkin
@smoke
Scenario:
```

```gherkin
@regression
Scenario:
```

Permite executar apenas subconjuntos dos testes.

---

# Diferenciais do projeto

Além de atender aos requisitos obrigatórios do desafio, este projeto foi estruturado pensando em escalabilidade e manutenção.

## Arquitetura limpa

Separação clara entre:

- Features
- Steps
- Pages
- Configurações
- API

---

## Reutilização

Todos os fluxos reutilizam os mesmos Page Objects, reduzindo duplicidade de código.

---

## Código desacoplado

As regras de negócio permanecem nos arquivos `.feature`, enquanto a implementação fica isolada nas Step Definitions e nas Pages.

---

## Configuração por ambiente

O projeto utiliza variáveis de ambiente através do `.env`, evitando informações sensíveis diretamente no código.

---

## Evidências automáticas

Quando ocorre uma falha durante a execução dos testes Web, o Playwright captura automaticamente:

- Screenshot
- Vídeo
- Trace

facilitando a análise e depuração.

---

## Cobertura completa

O projeto contempla:

- Testes Web
- Testes API
- BDD
- Scenario Outline
- Tags
- Validação de Schema
- Evidências automáticas

conforme os requisitos definidos no desafio.

---

# Justificativa da Stack

Foi escolhida a combinação **Playwright + TypeScript + Cucumber** pelos seguintes motivos:

- Excelente desempenho para automação Web e API na mesma ferramenta.
- Suporte nativo a múltiplos navegadores.
- Integração simples com TypeScript.
- Recursos nativos para captura de evidências (screenshots, vídeos e traces).
- Facilidade de manutenção através do padrão Page Object Model.
- A utilização do Cucumber e do Gherkin permite que os cenários sejam descritos em linguagem natural, aproximando os testes dos requisitos de negócio e facilitando a comunicação entre QA, desenvolvimento e áreas não técnicas.

---

# Autor

**Pedro Amaral**