import { expect, test } from '@playwright/test';

test.describe('API - Lista de produtos', () => {
  test('@smoke @api GET /productsList - validar status e estrutura da resposta', async ({
    request,
  }) => {
    // WHEN
    const response = await request.get('/api/productsList');

    // THEN
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    // Valida a estrutura principal
    expect(body).toHaveProperty('responseCode');
    expect(body).toHaveProperty('products');

    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // Valida a estrutura de cada produto retornado
    for (const product of body.products) {
      expect(product).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          price: expect.any(String),
          brand: expect.any(String),
          category: expect.objectContaining({
            usertype: expect.objectContaining({
              usertype: expect.any(String),
            }),
            category: expect.any(String),
          }),
        }),
      );
    }
  });
});