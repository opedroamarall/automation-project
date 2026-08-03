const path = require('node:path');

require('dotenv').config({
  path: path.resolve(__dirname, '.env'),
});

module.exports = {
  default: {
    paths: ['features/**/*.feature'],

    requireModule: ['ts-node/register'],

    require: [
      'features/support/**/*.ts',
      'features/step-definitions/**/*.ts',
    ],

    format: [
      'progress',
      'summary',
      'html:cucumber-report.html',
      'json:reports/raw/cucumber-results.json',
    ],
  },
};