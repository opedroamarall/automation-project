import { expect, test } from '@playwright/test';
import { TEST_USER } from '../../src/config/users';

test.describe('API - Criar conta', () => {
  let email: string;

  test.beforeEach(() => {
    email = `pedro.${Date.now()}.${Math.random()
      .toString(36)
      .slice(2, 8)}@teste.com`;
  });

  test.afterEach(async ({ request }) => {
    await request.delete('/api/deleteAccount', {
      form: {
        email,
        password: TEST_USER.password,
      },
    });
  });

  test('@smoke @api POST /createAccount - criar conta via API', async ({
    request,
  }) => {
    // WHEN
    const response = await request.post('/api/createAccount', {
      form: {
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
      },
    });

    const body = await response.json();

    // THEN
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe('User created!');
  });
});