import {
  Given,
  Then,
  When,
} from '@cucumber/cucumber';

import { CadastroPage } from '../../src/pages/CadastroPage';
import { TEST_USER } from '../../src/config/users';
import { CustomWorld } from '../support/world';

function gerarEmailUnico(): string {
  return `pedro.${Date.now()}.${Math.random()
    .toString(36)
    .slice(2, 8)}@teste.com`;
}

Given('que o usuário acessou a tela de cadastro',
  async function (this: CustomWorld) {
    const cadastroPage = new CadastroPage(this.page);

    await cadastroPage.acessarTelaCadastro();
  },
);

When('preencher o formulário de cadastro com dados válidos',
  async function (this: CustomWorld) {
    const cadastroPage = new CadastroPage(this.page);

    this.email = gerarEmailUnico();

    await cadastroPage.preencherCadastro({
      name: TEST_USER.fullName,
      email: this.email,
      password: TEST_USER.password,
      title: 'Mr.',
      day: TEST_USER.birthDate,
      month: TEST_USER.birthMonth,
      year: TEST_USER.birthYear,
      firstName: TEST_USER.firstName,
      lastName: TEST_USER.lastName,
      company: TEST_USER.company,
      address: TEST_USER.address1,
      address2: TEST_USER.address2,
      country: TEST_USER.country,
      state: TEST_USER.state,
      city: TEST_USER.city,
      zipcode: TEST_USER.zipcode,
      mobileNumber: TEST_USER.mobileNumber,
    });
  },
);

Then('a conta deve ser criada com sucesso',
  async function (this: CustomWorld) {
    const cadastroPage = new CadastroPage(this.page);

    await cadastroPage.validarContaCriada();

    this.usuarioCriado = true;
  },
);

When('preencher o formulário de cadastro sem informar a senha',
  async function (this: CustomWorld) {
    const cadastroPage = new CadastroPage(this.page);

    this.email = gerarEmailUnico();

    await cadastroPage.preencherCadastroSemSenha({
      name: TEST_USER.fullName,
      email: this.email,
      title: 'Mr.',
      day: TEST_USER.birthDate,
      month: TEST_USER.birthMonth,
      year: TEST_USER.birthYear,
      firstName: TEST_USER.firstName,
      lastName: TEST_USER.lastName,
      company: TEST_USER.company,
      address: TEST_USER.address1,
      address2: TEST_USER.address2,
      country: TEST_USER.country,
      state: TEST_USER.state,
      city: TEST_USER.city,
      zipcode: TEST_USER.zipcode,
      mobileNumber: TEST_USER.mobileNumber,
    });
  },
);

When('tentar criar a conta',
  async function (this: CustomWorld) {
    const cadastroPage = new CadastroPage(this.page);

    await cadastroPage.tentarCriarConta();
  },
);

Then('o campo de senha deve impedir o cadastro',
  async function (this: CustomWorld) {
    const cadastroPage = new CadastroPage(this.page);

    await cadastroPage.validarCampoSenhaObrigatorio();
  },
);