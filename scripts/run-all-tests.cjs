const {
  existsSync,
  mkdirSync,
  rmSync,
} = require('node:fs');

const {
  spawnSync,
} = require('node:child_process');

const path = require('node:path');

const root = path.resolve(__dirname, '..');

const rawResults = path.join(
  root,
  'reports',
  'raw',
);

const dashboard = path.join(
  root,
  'reports',
  'dashboard.html',
);

function executar(nome, comando) {
  console.log('\n' + '='.repeat(65));
  console.log(`Executando: ${nome}`);
  console.log('='.repeat(65) + '\n');

  const resultado = spawnSync(comando, {
    cwd: root,
    shell: true,
    stdio: 'inherit',
    env: process.env,
  });

  const codigo =
    typeof resultado.status === 'number'
      ? resultado.status
      : 1;

  return {
    nome,
    codigo,
    passou: codigo === 0,
  };
}

function prepararPastas() {
  if (existsSync(rawResults)) {
    rmSync(rawResults, {
      recursive: true,
      force: true,
    });
  }

  if (existsSync(dashboard)) {
    rmSync(dashboard, {
      force: true,
    });
  }

  mkdirSync(rawResults, {
    recursive: true,
  });
}

function main() {
  prepararPastas();

  const resultados = [
    executar(
      'Testes de API',
      'npm run test:api',
    ),

    executar(
      'Testes Web BDD',
      'npm run test:bdd',
    ),
  ];

  const geracao = executar(
    'Geração do dashboard',
    'node scripts/generate-dashboard.cjs',
  );

  console.log('\n' + '='.repeat(65));
  console.log('RESUMO');
  console.log('='.repeat(65));

  for (const resultado of resultados) {
    console.log(
      `${resultado.passou ? '✓' : '✘'} ` +
      `${resultado.nome}: ` +
      `${resultado.passou ? 'APROVADA' : 'COM FALHAS'}`,
    );
  }

  if (geracao.passou) {
    console.log('\nDashboard: reports/dashboard.html');
    console.log(
      'Abra com: npm run report:dashboard',
    );
  }

  const houveFalha =
    resultados.some((resultado) => !resultado.passou) ||
    !geracao.passou;

  process.exitCode = houveFalha ? 1 : 0;
}

main();