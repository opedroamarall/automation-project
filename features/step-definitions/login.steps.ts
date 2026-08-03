import {
  Given,
  Then,
  When,
} from '@cucumber/cucumber';

import { LoginPage } from '../../src/pages/LoginPage';
import { TEST_USER } from '../../src/config/users';
import { CustomWorld } from '../support/world';

Given('que o usuário acessou a tela de login',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    await loginPage.acessarTelaLogin();
  },
);

When('realizar login com as credenciais corretas',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    await loginPage.realizarLogin(
      this.email,
      TEST_USER.password,
    );
  },
);

Then('o usuário deve estar autenticado',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    await loginPage.validarUsuarioAutenticado(
      TEST_USER.fullName,
    );
  },
);

When('realizar login com uma senha incorreta',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    await loginPage.realizarLogin(
      this.email,
      'SenhaIncorreta@123',
    );
  },
);

Then('deve ser exibida uma mensagem de credenciais inválidas',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    await loginPage.validarErroLogin();
  },
);