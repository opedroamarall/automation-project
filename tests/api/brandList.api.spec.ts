import { expect, test } from '@playwright/test';

test.describe('API - Lista de marcas', () => {

  test('@smoke @api GET /brandsList - validar status e estrutura da resposta', async ({
    request,
  }) => {

    // WHEN
    const response = await request.get('/api/brandsList');

    // THEN
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    // Estrutura principal
    expect(body).toHaveProperty('responseCode');
    expect(body).toHaveProperty('brands');

    expect(body.responseCode).toBe(200);

    expect(Array.isArray(body.brands)).toBeTruthy();
    expect(body.brands.length).toBeGreaterThan(0);

    // Estrutura de cada marca
    for (const brand of body.brands) {
      expect(brand).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          brand: expect.any(String),
        }),
      );
    }

  });

});