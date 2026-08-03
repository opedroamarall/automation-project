import {
  Given,
} from '@cucumber/cucumber';

import { expect } from '@playwright/test';

import { LoginPage } from '../../src/pages/LoginPage';
import { NavigationPage } from '../../src/pages/NavigationPage';
import { TEST_USER } from '../../src/config/users';
import { CustomWorld } from '../support/world';

function gerarEmailUnico(): string {
  return `pedro.${Date.now()}.${Math.random()
    .toString(36)
    .slice(2, 8)}@teste.com`;
}

Given('que existe um usuário cadastrado pela API',
  async function (this: CustomWorld) {
    this.email = gerarEmailUnico();

    const response = await this.request.post(
      '/api/createAccount',
      {
        form: {
          name: TEST_USER.fullName,
          email: this.email,
          password: TEST_USER.password,
          title: TEST_USER.title,
          birth_date: TEST_USER.birthDate,
          birth_month: TEST_USER.birthMonth,
          birth_year: TEST_USER.birthYear,
          firstname: TEST_USER.firstName,
          lastname: TEST_USER.lastName,
          company: TEST_USER.company,
          address1: TEST_USER.address1,
          address2: TEST_USER.address2,
          country: TEST_USER.country,
          zipcode: TEST_USER.zipcode,
          state: TEST_USER.state,
          city: TEST_USER.city,
          mobile_number: TEST_USER.mobileNumber,
        },
      },
    );

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe('User created!');

    this.usuarioCriado = true;
  },
);

Given('que o usuário está autenticado',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page);

    await loginPage.acessarTelaLogin();

    await loginPage.realizarLogin(
      this.email,
      TEST_USER.password,
    );

    await loginPage.validarUsuarioAutenticado(
      TEST_USER.fullName,
    );
  },
);

Given('que o usuário está na página inicial',
  async function (this: CustomWorld) {
    const navigationPage = new NavigationPage(this.page);

    await navigationPage.acessarPaginaInicial();
  },
);