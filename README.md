# Automation Exercise - Test Automation Challenge

> Projeto desenvolvido para o desafio técnico de **Engenheiro de Qualidade**, utilizando **Playwright**, **TypeScript**, **Cucumber (BDD)** e **Page Object Model**, cobrindo testes **Web (UI)** e **API**.

---

# Objetivo

Automatizar os principais fluxos da aplicação **Automation Exercise**, atendendo aos requisitos obrigatórios do desafio técnico.

O projeto contempla:

- Testes Web utilizando **BDD + Gherkin**
- Testes de API utilizando **Playwright APIRequestContext**
- Arquitetura baseada em **Page Object Model**
- Separação entre regras de negócio e implementação
- Organização por funcionalidades
- Captura automática de evidências em caso de falha

> **Observação:** Foi criado um cenário específico que falha propositalmente para demonstrar o requisito **W12 – Evidência automática em falha**, permitindo visualizar como screenshots, vídeos e traces são gerados durante a execução.

---

# Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Playwright | Automação Web e API |
| TypeScript | Linguagem principal |
| Cucumber | Execução BDD |
| Gherkin | Escrita dos cenários |
| Page Object Model | Organização das páginas |
| Dotenv | Configuração de ambiente |

---

## Features

Contêm regras de negócio escritas em linguagem natural.

Exemplo:

```gherkin
Scenario: Login com sucesso

Given que o usuário acessa a tela de login
When informa credenciais válidas
Then deve visualizar a mensagem de login realizado
```

## Step Definitions

Responsáveis por conectar os cenários escritos em Gherkin com a implementação da automação.

## Page Objects

Toda interação com a interface foi encapsulada em Page Objects, reduzindo duplicidade de código e facilitando manutenção.

Exemplos:

- LoginPage
- CadastroPage
- ProductsPage
- CheckoutPage
- NavigationPage

## Config

Centraliza configurações reutilizáveis, como:

- usuário de testes;
- variáveis de ambiente;
- bloqueio de anúncios;
- configurações compartilhadas.

## API

Os testes de API utilizam o **APIRequestContext** do Playwright, conforme solicitado no desafio.

---

# Casos de teste implementados

## Web

| ID | Caso |
|---|---|
| W01 | Cadastro de usuário |
| W02 | Login válido |
| W03 | Login inválido |
| W04 | Busca de produtos |
| W05 | Adicionar produto ao carrinho |
| W06 | Fluxo completo de checkout |
| W07 | Remover produto do carrinho |
| W08 | Validação de campo obrigatório |
| W09 | Navegação por categorias |
| W10 | Scenario Outline + Examples |
| W11 | Organização utilizando tags |
| W12 | Evidências automáticas em falha |

## API

| ID | Caso | Critério |
|---|---|---|
| A01 | GET `/productsList` | Validar status code e estrutura da resposta |
| A02 | GET `/brandsList` | Validar status code e estrutura da resposta |
| A03 | POST `/searchProduct` | Enviar parâmetro válido e validar resposta |
| A04 | POST `/searchProduct` sem parâmetro | Validar comportamento sem o parâmetro obrigatório |
| A05 | POST `/createAccount` | Criar conta e validar status e resposta |
| A06 | POST `/verifyLogin` válido | Autenticar com credenciais corretas |
| A07 | POST `/verifyLogin` inválido | Validar comportamento com credenciais incorretas |
| A08 | DELETE `/deleteAccount` | Remover a conta e validar o efeito da exclusão |
| A09 | PUT `/updateAccount` | Atualizar a conta e validar status e resposta |
| A10 | Validação de Schema | Validar programaticamente o schema de pelo menos um endpoint |

---

# Padrões utilizados

- Page Object Model
- BDD com Gherkin
- Reutilização de Steps
- APIRequestContext
- Boas práticas do Playwright
- Configuração por variáveis de ambiente
- Separação entre regras de negócio e implementação
- Evidências automáticas em falhas
- Execução integrada por scripts Node.js

---

# Instalação

## Clonar o projeto

```bash
git clone https://github.com/opedroamarall/automation-project.git
cd automation-project
```

## Instalar dependências

```bash
npm install
```

## Instalar navegadores

```bash
npx playwright install
```

Em ambientes Linux ou CI:

```bash
npx playwright install --with-deps chromium
```

---

# Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
BASE_URL=https://automationexercise.com
TEST_USER_PASSWORD=Password@123
```

> Em projetos reais, credenciais e informações sensíveis devem ser fornecidas por variáveis de ambiente ou serviços de gerenciamento de segredos, e não documentadas diretamente no repositório.

---

# Executando os testes

## Todos os testes

```bash
npm run test:all
```

Esse comando executa:

- testes de API;
- testes Web BDD;
- cenário de evidência proposital;
- geração dos arquivos de resultado;
- geração do dashboard consolidado.

## Apenas API

```bash
npm run test:api
```

## Apenas BDD

```bash
npm run test:bdd
```

## Validar Steps sem executar

```bash
npm run test:bdd:dry
```

## Apenas Smoke

```bash
npm run test:bdd:smoke
```

## Apenas Regression

```bash
npm run test:bdd:regression
```

## Cenário de evidência proposital

```bash
npm run test:bdd:evidence
```

Esse cenário deve falhar intencionalmente para demonstrar a geração de evidências automáticas.

---

# Relatórios

## Dashboard consolidado

Após executar todos os testes:

```bash
npm run test:all
```

abra o dashboard consolidado com:

```bash
npm run report:dashboard
```

O dashboard reúne os resultados dos testes de API e dos cenários Web BDD em uma única página, apresentando:

- total de testes e cenários executados;
- quantidade de aprovados e falhos;
- percentual de sucesso;
- resultados separados por camada;
- filtros por status e tipo de teste;
- detalhes das falhas;
- mensagens de erro;
- duração dos testes;
- evidências associadas, quando disponíveis.

O arquivo é gerado em:

```text
reports/dashboard.html
```

## Playwright — API

Para abrir o relatório detalhado dos testes de API:

```bash
npm run report:api
```

Ou diretamente:

```bash
npx playwright show-report
```

O relatório é gerado em:

```text
playwright-report/
```

## Cucumber — Web BDD

Ao final da execução BDD é gerado:

```text
cucumber-report.html
```

Para abrir:

```bash
npm run report:bdd
```

---

# Evidências

Em caso de falha durante os testes Web, o projeto gera automaticamente:

- screenshot;
- vídeo;
- trace.

As evidências ficam disponíveis em:

```text
test-results/
```

O cenário com a tag `@evidence` foi criado especificamente para demonstrar o funcionamento desse mecanismo.

Exemplo:

```gherkin
@bonus @evidence
Scenario: Registrar evidência quando a validação de autenticação falhar
```

Esse cenário realiza um fluxo real de autenticação e falha propositalmente na validação final.

---

# Organização por Tags

Exemplo:

```gherkin
@smoke
Scenario: Login com sucesso
```

```gherkin
@regression
Scenario: Checkout completo
```

```gherkin
@evidence
Scenario: Registrar evidência de falha
```

As tags permitem executar subconjuntos específicos da suíte de testes.

---

# Diferenciais do projeto

Além de atender aos requisitos obrigatórios do desafio, o projeto inclui funcionalidades adicionais voltadas para escalabilidade, manutenção, observabilidade e integração contínua.

## Execução simplificada

Toda a suíte pode ser executada utilizando apenas um comando:

```bash
npm run test:all
```

Esse comando executa as suítes, preserva os resultados e gera o dashboard consolidado.

## Dashboard de resultados

Foi desenvolvido um dashboard próprio para consolidar os resultados de Playwright e Cucumber.

Ele permite visualizar:

- total de testes;
- aprovados;
- falhos;
- percentual de sucesso;
- detalhes por camada;
- filtros por status;
- mensagens de erro;
- duração;
- evidências associadas.

## Evidências automáticas

Em caso de falha, são capturados:

- screenshot;
- vídeo;
- trace.

Essas evidências auxiliam na análise e depuração dos cenários.

## Integração Contínua

O projeto possui integração com **GitHub Actions**, permitindo executar automaticamente a suíte de testes em:

- push para a branch principal;
- pull requests;
- execução manual pela interface do GitHub.

A pipeline realiza:

- checkout do projeto;
- configuração do Node.js;
- instalação das dependências;
- instalação do Chromium;
- validação do TypeScript;
- validação das Features e Step Definitions;
- execução dos testes de API;
- execução dos testes Web BDD;
- execução separada do cenário de evidência;
- geração dos relatórios;
- publicação dos relatórios e evidências como GitHub Artifacts;
- resumo final da execução.

## Diagnóstico de falhas no CI

A pipeline também executa verificações HTTP para diagnosticar situações em que o ambiente do GitHub Actions recebe uma resposta HTML ou bloqueio no lugar da resposta esperada da API.

Os arquivos de diagnóstico são publicados como artifacts para facilitar a análise.

---

# Integração Contínua com GitHub Actions

O workflow está localizado em:

```text
.github/workflows/quality.yml
```

Para que funcione corretamente, configure no GitHub:

## Repository Variable

```text
BASE_URL=https://automationexercise.com
```

## Repository Secret

```text
TEST_USER_PASSWORD=<senha utilizada pelos testes>
```

Depois de um push para a branch `main`, acesse:

```text
Actions → Automation Quality
```

Ao final da execução, os relatórios e evidências estarão disponíveis na seção **Artifacts**.

---

# Justificativa da Stack

A combinação **Playwright + TypeScript + Cucumber** foi escolhida pelos seguintes motivos:

- permite automatizar Web e API utilizando a mesma ferramenta;
- oferece excelente desempenho;
- possui suporte nativo aos principais navegadores;
- integra-se facilmente com TypeScript;
- oferece recursos nativos para screenshots, vídeos e traces;
- facilita a manutenção por meio do Page Object Model;
- permite escrever os cenários Web em linguagem natural com Gherkin;
- aproxima os testes dos requisitos de negócio;
- facilita a comunicação entre QA, desenvolvimento e áreas não técnicas.

---

# Autor

**Pedro Amaral**