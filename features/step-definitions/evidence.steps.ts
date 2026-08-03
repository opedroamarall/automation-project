import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { CustomWorld } from '../support/world';

Then('o sistema deve informar que o usuário autenticado é {string}',
  async function (
    this: CustomWorld,
    nomeEsperado: string,
  ): Promise<void> {
    await expect(
      this.page.getByText(`Logged in as ${nomeEsperado}`),
    ).toBeVisible();
  },
);