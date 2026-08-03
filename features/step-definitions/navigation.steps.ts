import {
  Then,
  When,
} from '@cucumber/cucumber';

import { expect } from '@playwright/test';

import { NavigationPage } from '../../src/pages/NavigationPage';
import { CustomWorld } from '../support/world';

When('selecionar a categoria {string}',
  async function (
    this: CustomWorld,
    categoria: string,
  ) {
    this.categoria = categoria;
  },
);

When('selecionar a subcategoria {string}',
  async function (
    this: CustomWorld,
    subcategoria: string,
  ) {
    const navigationPage = new NavigationPage(this.page);

    await navigationPage.selecionarCategoria(
      this.categoria,
      subcategoria,
    );
  },
);

Then('deve visualizar o título {string}',
  async function (
    this: CustomWorld,
    titulo: string,
  ) {
    await expect(
      this.page.locator('.title.text-center'),
    ).toContainText(titulo);
  },
);

Then('deve visualizar produtos da categoria',
  async function (this: CustomWorld) {
    const navigationPage = new NavigationPage(this.page);

    await navigationPage.validarProdutosListados();
  },
);