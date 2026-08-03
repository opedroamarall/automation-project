const {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} = require('node:fs');

const path = require('node:path');

const root = path.resolve(__dirname, '..');

const playwrightJsonPath = path.join(
  root,
  'reports',
  'raw',
  'playwright-results.json',
);

const cucumberJsonPath = path.join(
  root,
  'reports',
  'raw',
  'cucumber-results.json',
);

const dashboardPath = path.join(
  root,
  'reports',
  'dashboard.html',
);

function lerJson(caminho, valorPadrao) {
  if (!existsSync(caminho)) {
    return valorPadrao;
  }

  try {
    return JSON.parse(readFileSync(caminho, 'utf8'));
  } catch (error) {
    console.error(`Erro ao ler ${caminho}:`, error);
    return valorPadrao;
  }
}

function removerAnsi(texto = '') {
  return String(texto).replace(
    // eslint-disable-next-line no-control-regex
    /\u001b\[[0-9;]*m/g,
    '',
  );
}

function escaparHtml(valor = '') {
  return String(valor)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function extrairTestesPlaywright(relatorio) {
  const testes = [];

  function percorrerSuite(suite, caminho = []) {
    const caminhoAtual = suite.title
      ? [...caminho, suite.title]
      : caminho;

    for (const spec of suite.specs || []) {
      for (const teste of spec.tests || []) {
        const resultados = teste.results || [];
        const ultimoResultado =
          resultados[resultados.length - 1] || {};

        let status = ultimoResultado.status || 'unknown';

        if (status === 'expected') {
          status = 'passed';
        }

        if (status === 'unexpected') {
          status = 'failed';
        }

        const erro =
          ultimoResultado.error?.message ||
          ultimoResultado.errors?.[0]?.message ||
          '';

        testes.push({
          camada: 'API',
          nome: spec.title || teste.title || 'Teste sem nome',
          grupo: caminhoAtual.join(' › '),
          arquivo: spec.file || '',
          status,
          duracao: ultimoResultado.duration || 0,
          erro: removerAnsi(erro),
        });
      }
    }

    for (const filha of suite.suites || []) {
      percorrerSuite(filha, caminhoAtual);
    }
  }

  for (const suite of relatorio.suites || []) {
    percorrerSuite(suite);
  }

  return testes;
}

function extrairCenariosCucumber(features) {
  const cenarios = [];

  for (const feature of features || []) {
    for (const elemento of feature.elements || []) {
      if (
        elemento.type !== 'scenario' &&
        elemento.type !== 'scenario_outline'
      ) {
        continue;
      }

      const steps = elemento.steps || [];

      const stepComFalha = steps.find(
        (step) => step.result?.status === 'failed',
      );

      const ignorado = steps.some(
        (step) =>
          step.result?.status === 'skipped' ||
          step.result?.status === 'undefined',
      );

      let status = 'passed';

      if (stepComFalha) {
        status = 'failed';
      } else if (ignorado) {
        status = 'skipped';
      }

      const duracaoNanos = steps.reduce(
        (total, step) => total + (step.result?.duration || 0),
        0,
      );

      cenarios.push({
        camada: 'Web BDD',
        nome: elemento.name || 'Cenário sem nome',
        grupo: feature.name || 'Feature sem nome',
        arquivo: feature.uri || '',
        status,
        duracao: duracaoNanos / 1_000_000,
        erro: removerAnsi(
          stepComFalha?.result?.error_message || '',
        ),
        tags: (elemento.tags || [])
          .map((tag) => tag.name)
          .join(' '),
      });
    }
  }

  return cenarios;
}

const playwright = lerJson(playwrightJsonPath, {
  suites: [],
});

const cucumber = lerJson(cucumberJsonPath, []);

const testes = [
  ...extrairTestesPlaywright(playwright),
  ...extrairCenariosCucumber(cucumber),
];

const total = testes.length;

const aprovados = testes.filter(
  (teste) => teste.status === 'passed',
).length;

const falhos = testes.filter(
  (teste) => teste.status === 'failed',
).length;

const ignorados = testes.filter(
  (teste) =>
    teste.status === 'skipped' ||
    teste.status === 'pending',
).length;

const outros = Math.max(
  total - aprovados - falhos - ignorados,
  0,
);

const percentual =
  total === 0
    ? 0
    : Number(((aprovados / total) * 100).toFixed(1));

const duracaoTotal = testes.reduce(
  (totalAtual, teste) =>
    totalAtual + Number(teste.duracao || 0),
  0,
);

const api = testes.filter(
  (teste) => teste.camada === 'API',
);

const bdd = testes.filter(
  (teste) => teste.camada === 'Web BDD',
);

const dadosDashboard = {
  geradoEm: new Date().toLocaleString('pt-BR'),
  total,
  aprovados,
  falhos,
  ignorados,
  outros,
  percentual,
  duracaoTotal,
  api: {
    total: api.length,
    aprovados: api.filter(
      (teste) => teste.status === 'passed',
    ).length,
    falhos: api.filter(
      (teste) => teste.status === 'failed',
    ).length,
  },
  bdd: {
    total: bdd.length,
    aprovados: bdd.filter(
      (teste) => teste.status === 'passed',
    ).length,
    falhos: bdd.filter(
      (teste) => teste.status === 'failed',
    ).length,
  },
  testes,
};

const dadosSerializados = JSON.stringify(
  dadosDashboard,
).replaceAll('</script>', '<\\/script>');

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <title>Automation Exercise — Dashboard</title>

  <style>
    :root {
      --background: #f4f7fb;
      --surface: #ffffff;
      --border: #dfe5ec;
      --text: #18212f;
      --muted: #667085;
      --primary: #2563eb;
      --passed: #15803d;
      --passed-bg: #dcfce7;
      --failed: #b91c1c;
      --failed-bg: #fee2e2;
      --skipped: #a16207;
      --skipped-bg: #fef3c7;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family:
        Inter,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        sans-serif;
      background: var(--background);
      color: var(--text);
    }

    .container {
      width: min(1280px, calc(100% - 32px));
      margin: 32px auto;
    }

    header {
      margin-bottom: 24px;
    }

    h1,
    h2,
    p {
      margin-top: 0;
    }

    h1 {
      margin-bottom: 8px;
    }

    .muted {
      color: var(--muted);
    }

    .metrics {
      display: grid;
      grid-template-columns:
        repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 20px;
    }

    .metric-label {
      color: var(--muted);
      margin-bottom: 8px;
    }

    .metric-value {
      font-size: 32px;
      font-weight: 700;
    }

    .passed-text {
      color: var(--passed);
    }

    .failed-text {
      color: var(--failed);
    }

    .skipped-text {
      color: var(--skipped);
    }

    .content-grid {
      display: grid;
      grid-template-columns: minmax(280px, 380px) 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }

    .chart-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 260px;
    }

    .donut {
      --percent: 0;
      width: 210px;
      height: 210px;
      border-radius: 50%;
      background:
        conic-gradient(
          var(--passed) 0 calc(var(--percent) * 1%),
          var(--failed)
            calc(var(--percent) * 1%)
            100%
        );
      display: grid;
      place-items: center;
    }

    .donut::before {
      content: "";
      width: 145px;
      height: 145px;
      border-radius: 50%;
      background: var(--surface);
      position: absolute;
    }

    .donut-content {
      position: relative;
      text-align: center;
      z-index: 1;
    }

    .donut-value {
      font-size: 32px;
      font-weight: 700;
    }

    .layer-list {
      display: grid;
      gap: 16px;
    }

    .layer {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
    }

    .layer-header {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 12px;
    }

    .progress {
      height: 10px;
      border-radius: 999px;
      background: #e9edf3;
      overflow: hidden;
    }

    .progress-value {
      height: 100%;
      background: var(--passed);
    }

    .filters {
      display: grid;
      grid-template-columns:
        minmax(220px, 1fr)
        minmax(160px, 220px)
        minmax(160px, 220px);
      gap: 12px;
      margin-bottom: 16px;
    }

    input,
    select {
      width: 100%;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 11px 12px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
    }

    .results {
      display: grid;
      gap: 12px;
    }

    .test-item {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      background: var(--surface);
    }

    .test-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
    }

    .test-title {
      font-weight: 650;
      margin-bottom: 6px;
    }

    .test-meta {
      color: var(--muted);
      font-size: 14px;
      overflow-wrap: anywhere;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
      padding: 5px 10px;
      font-size: 13px;
      font-weight: 700;
      white-space: nowrap;
    }

    .badge-passed {
      color: var(--passed);
      background: var(--passed-bg);
    }

    .badge-failed {
      color: var(--failed);
      background: var(--failed-bg);
    }

    .badge-skipped {
      color: var(--skipped);
      background: var(--skipped-bg);
    }

    details {
      margin-top: 12px;
    }

    summary {
      cursor: pointer;
      color: var(--primary);
    }

    pre {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      background: #111827;
      color: #f9fafb;
      border-radius: 10px;
      padding: 14px;
      font-size: 13px;
    }

    .report-links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 16px;
    }

    .report-link {
      display: inline-flex;
      border-radius: 10px;
      padding: 10px 14px;
      background: var(--primary);
      color: white;
      text-decoration: none;
      font-weight: 600;
    }

    .empty {
      text-align: center;
      color: var(--muted);
      padding: 32px;
    }

    @media (max-width: 800px) {
      .content-grid {
        grid-template-columns: 1fr;
      }

      .filters {
        grid-template-columns: 1fr;
      }

      .test-header {
        flex-direction: column;
      }
    }
  </style>
</head>

<body>
  <main class="container">
    <header>
      <h1>Automation Exercise — Dashboard</h1>

      <p class="muted">
        Resultado consolidado dos testes de API e Web BDD.
        Gerado em <span id="generated-at"></span>.
      </p>
    </header>

    <section class="metrics">
      <article class="card">
        <div class="metric-label">Total</div>
        <div class="metric-value" id="metric-total"></div>
      </article>

      <article class="card">
        <div class="metric-label">Aprovados</div>
        <div
          class="metric-value passed-text"
          id="metric-passed"
        ></div>
      </article>

      <article class="card">
        <div class="metric-label">Falhos</div>
        <div
          class="metric-value failed-text"
          id="metric-failed"
        ></div>
      </article>

      <article class="card">
        <div class="metric-label">Taxa de sucesso</div>
        <div class="metric-value" id="metric-rate"></div>
      </article>
    </section>

    <section class="content-grid">
      <article class="card">
        <h2>Visão geral</h2>

        <div class="chart-wrapper">
          <div class="donut" id="donut">
            <div class="donut-content">
              <div class="donut-value" id="donut-value"></div>
              <div class="muted">aprovados</div>
            </div>
          </div>
        </div>
      </article>

      <article class="card">
        <h2>Resultado por camada</h2>

        <div class="layer-list" id="layers"></div>

        <div class="report-links">
          <a
            class="report-link"
            href="../playwright-report/index.html"
          >
            Relatório da API
          </a>

          <a
            class="report-link"
            href="../cucumber-report.html"
          >
            Relatório BDD
          </a>
        </div>
      </article>
    </section>

    <section class="card">
      <h2>Resultados detalhados</h2>

      <div class="filters">
        <label>
          <span class="muted">Pesquisar</span>
          <input
            type="search"
            id="search"
            placeholder="Nome, arquivo ou feature"
          >
        </label>

        <label>
          <span class="muted">Status</span>
          <select id="status-filter">
            <option value="all">Todos</option>
            <option value="passed">Aprovados</option>
            <option value="failed">Falhos</option>
            <option value="skipped">Ignorados</option>
          </select>
        </label>

        <label>
          <span class="muted">Camada</span>
          <select id="layer-filter">
            <option value="all">Todas</option>
            <option value="API">API</option>
            <option value="Web BDD">Web BDD</option>
          </select>
        </label>
      </div>

      <div class="results" id="results"></div>
    </section>
  </main>

  <script>
    window.__DASHBOARD_DATA__ = ${dadosSerializados};
  </script>

  <script>
    const data = window.__DASHBOARD_DATA__;

    const elements = {
      generatedAt: document.querySelector('#generated-at'),
      metricTotal: document.querySelector('#metric-total'),
      metricPassed: document.querySelector('#metric-passed'),
      metricFailed: document.querySelector('#metric-failed'),
      metricRate: document.querySelector('#metric-rate'),
      donut: document.querySelector('#donut'),
      donutValue: document.querySelector('#donut-value'),
      layers: document.querySelector('#layers'),
      search: document.querySelector('#search'),
      statusFilter: document.querySelector('#status-filter'),
      layerFilter: document.querySelector('#layer-filter'),
      results: document.querySelector('#results'),
    };

    elements.generatedAt.textContent = data.geradoEm;
    elements.metricTotal.textContent = data.total;
    elements.metricPassed.textContent = data.aprovados;
    elements.metricFailed.textContent = data.falhos;
    elements.metricRate.textContent = data.percentual + '%';
    elements.donut.style.setProperty(
      '--percent',
      data.percentual,
    );
    elements.donutValue.textContent = data.percentual + '%';

    function criarCamada(nome, valores) {
      const percentual = valores.total === 0
        ? 0
        : Math.round(
            (valores.aprovados / valores.total) * 100,
          );

      return \`
        <div class="layer">
          <div class="layer-header">
            <div>
              <strong>\${nome}</strong>
              <div class="muted">
                \${valores.total} testes/cenários
              </div>
            </div>

            <div>
              <span class="passed-text">
                \${valores.aprovados} aprovados
              </span>
              ·
              <span class="failed-text">
                \${valores.falhos} falhos
              </span>
            </div>
          </div>

          <div class="progress">
            <div
              class="progress-value"
              style="width: \${percentual}%"
            ></div>
          </div>
        </div>
      \`;
    }

    elements.layers.innerHTML =
      criarCamada('API', data.api) +
      criarCamada('Web BDD', data.bdd);

    function classeStatus(status) {
      if (status === 'passed') {
        return 'badge badge-passed';
      }

      if (status === 'failed') {
        return 'badge badge-failed';
      }

      return 'badge badge-skipped';
    }

    function textoStatus(status) {
      if (status === 'passed') {
        return 'APROVADO';
      }

      if (status === 'failed') {
        return 'FALHOU';
      }

      return 'IGNORADO';
    }

    function escaparHtml(valor = '') {
      const elemento = document.createElement('div');
      elemento.textContent = valor;
      return elemento.innerHTML;
    }

    function renderizar() {
      const pesquisa =
        elements.search.value.trim().toLowerCase();

      const statusSelecionado =
        elements.statusFilter.value;

      const camadaSelecionada =
        elements.layerFilter.value;

      const filtrados = data.testes.filter((teste) => {
        const texto = [
          teste.nome,
          teste.grupo,
          teste.arquivo,
          teste.tags,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        const correspondePesquisa =
          !pesquisa || texto.includes(pesquisa);

        const correspondeStatus =
          statusSelecionado === 'all' ||
          teste.status === statusSelecionado;

        const correspondeCamada =
          camadaSelecionada === 'all' ||
          teste.camada === camadaSelecionada;

        return (
          correspondePesquisa &&
          correspondeStatus &&
          correspondeCamada
        );
      });

      if (filtrados.length === 0) {
        elements.results.innerHTML =
          '<div class="empty">Nenhum resultado encontrado.</div>';

        return;
      }

      elements.results.innerHTML = filtrados
        .map((teste) => {
          const erro = teste.erro
            ? \`
              <details>
                <summary>Visualizar erro</summary>
                <pre>\${escaparHtml(teste.erro)}</pre>
              </details>
            \`
            : '';

          const duracao = Number(teste.duracao || 0)
            .toFixed(0);

          return \`
            <article class="test-item">
              <div class="test-header">
                <div>
                  <div class="test-title">
                    \${escaparHtml(teste.nome)}
                  </div>

                  <div class="test-meta">
                    \${escaparHtml(teste.camada)}
                    ·
                    \${escaparHtml(teste.grupo || '')}
                  </div>

                  <div class="test-meta">
                    \${escaparHtml(teste.arquivo || '')}
                    ·
                    \${duracao} ms
                  </div>

                  \${
                    teste.tags
                      ? \`
                        <div class="test-meta">
                          \${escaparHtml(teste.tags)}
                        </div>
                      \`
                      : ''
                  }
                </div>

                <span class="\${classeStatus(teste.status)}">
                  \${textoStatus(teste.status)}
                </span>
              </div>

              \${erro}
            </article>
          \`;
        })
        .join('');
    }

    elements.search.addEventListener('input', renderizar);
    elements.statusFilter.addEventListener(
      'change',
      renderizar,
    );
    elements.layerFilter.addEventListener(
      'change',
      renderizar,
    );

    renderizar();
  </script>
</body>
</html>`;

mkdirSync(path.dirname(dashboardPath), {
  recursive: true,
});

writeFileSync(dashboardPath, html, 'utf8');

console.log(
  `Dashboard gerado em: ${dashboardPath}`,
);