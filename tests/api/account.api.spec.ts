import { expect, test } from '@playwright/test';
import { TEST_USER } from '../../src/config/users';

function gerarEmail(): string {
  return `pedro.${Date.now()}.${Math.random()
    .toString(36)
    .slice(2, 8)}@teste.com`;
}

function montarDadosUsuario(
  email: string,
  sobrescritas: Record<string, string> = {},
) {
  return {
    name: TEST_USER.fullName,
    email,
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
    ...sobrescritas,
  };
}

test.describe('API - Conta de usuário', () => {
  test('@smoke @api POST /verifyLogin - autenticar com credenciais válidas', async ({
    request,
  }) => {
    const email = gerarEmail();

    try {
      // GIVEN
      const createResponse = await request.post(
        '/api/createAccount',
        {
          form: montarDadosUsuario(email),
        },
      );

      const createBody = await createResponse.json();

      expect(createBody.responseCode).toBe(201);
      expect(createBody.message).toBe('User created!');

      // WHEN
      const loginResponse = await request.post(
        '/api/verifyLogin',
        {
          form: {
            email,
            password: TEST_USER.password,
          },
        },
      );

      const loginBody = await loginResponse.json();

      // THEN
      expect(loginResponse.status()).toBe(200);
      expect(loginBody.responseCode).toBe(200);
      expect(loginBody.message).toBe('User exists!');
    } finally {
      await request.delete('/api/deleteAccount', {
        form: {
          email,
          password: TEST_USER.password,
        },
      });
    }
  });

  test('@regression @api POST /verifyLogin - autenticar com credenciais inválidas', async ({
    request,
  }) => {
    // GIVEN
    const credenciaisInvalidas = {
      email: `inexistente.${Date.now()}@teste.com`,
      password: 'SenhaIncorreta@123',
    };

    // WHEN
    const response = await request.post('/api/verifyLogin', {
      form: credenciaisInvalidas,
    });

    const body = await response.json();

    // THEN
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('@regression @api DELETE /deleteAccount - remover conta e validar efeito da exclusão', async ({
    request,
  }) => {
    const email = gerarEmail();

    // GIVEN
    const createResponse = await request.post(
      '/api/createAccount',
      {
        form: montarDadosUsuario(email),
      },
    );

    const createBody = await createResponse.json();

    expect(createBody.responseCode).toBe(201);
    expect(createBody.message).toBe('User created!');

    // WHEN
    const deleteResponse = await request.delete(
      '/api/deleteAccount',
      {
        form: {
          email,
          password: TEST_USER.password,
        },
      },
    );

    const deleteBody = await deleteResponse.json();

    // THEN - valida status e resposta da exclusão
    expect(deleteResponse.status()).toBe(200);
    expect(deleteBody.responseCode).toBe(200);
    expect(deleteBody.message).toBe('Account deleted!');

    // AND - valida o efeito da operação
    const loginResponse = await request.post(
      '/api/verifyLogin',
      {
        form: {
          email,
          password: TEST_USER.password,
        },
      },
    );

    const loginBody = await loginResponse.json();

    expect(loginResponse.status()).toBe(200);
    expect(loginBody.responseCode).toBe(404);
    expect(loginBody.message).toBe('User not found!');
  });

  test('@regression @api PUT /updateAccount - atualizar dados da conta', async ({
    request,
  }) => {
    const email = gerarEmail();
    const novoSobrenome = 'Silva';
    const novoNomeCompleto = `${TEST_USER.firstName} ${novoSobrenome}`;

    try {
      // GIVEN
      const createResponse = await request.post(
        '/api/createAccount',
        {
          form: montarDadosUsuario(email),
        },
      );

      const createBody = await createResponse.json();

      expect(createBody.responseCode).toBe(201);
      expect(createBody.message).toBe('User created!');

      // WHEN
      const updateResponse = await request.put(
        '/api/updateAccount',
        {
          form: montarDadosUsuario(email, {
            name: novoNomeCompleto,
            lastname: novoSobrenome,
            company: 'Empresa Atualizada',
          }),
        },
      );

      const updateBody = await updateResponse.json();

      // THEN - valida status e resposta
      expect(updateResponse.status()).toBe(200);
      expect(updateBody.responseCode).toBe(200);
      expect(updateBody.message).toBe('User updated!');

      // AND - consulta a conta para validar a alteração
      const detailsResponse = await request.get(
        '/api/getUserDetailByEmail',
        {
          params: {
            email,
          },
        },
      );

      const detailsBody = await detailsResponse.json();

      expect(detailsResponse.status()).toBe(200);
      expect(detailsBody.responseCode).toBe(200);

      expect(detailsBody.user).toMatchObject({
        name: novoNomeCompleto,
        email,
        first_name: TEST_USER.firstName,
        last_name: novoSobrenome,
        company: 'Empresa Atualizada',
      });
    } finally {
      await request.delete('/api/deleteAccount', {
        form: {
          email,
          password: TEST_USER.password,
        },
      });
    }
  });
});