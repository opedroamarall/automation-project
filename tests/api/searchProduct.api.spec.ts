import { expect, test } from '@playwright/test';
import { z } from 'zod';

const productSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  price: z.string().min(1),
  brand: z.string().min(1),
  category: z.object({
    usertype: z.object({
      usertype: z.string().min(1),
    }),
    category: z.string().min(1),
  }),
});

const searchProductResponseSchema = z.object({
  responseCode: z.literal(200),
  products: z.array(productSchema),
});

test.describe('API - Busca de produtos', () => {
  test('@smoke @api POST /searchProduct - buscar produto com parâmetro válido', async ({
    request,
  }) => {
    // GIVEN
    const termoBusca = 'top';

    // WHEN
    const response = await request.post('/api/searchProduct', {
      form: {
        search_product: termoBusca,
      },
    });

    const body = await response.json();

    // THEN
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    for (const product of body.products) {
      const conteudoPesquisavel = [
        product.name,
        product.brand,
        product.category?.category,
        product.category?.usertype?.usertype,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      expect(conteudoPesquisavel).toContain(
        termoBusca.toLowerCase(),
      );
    }

    const schemaResult =
      searchProductResponseSchema.safeParse(body);

    expect(
      schemaResult.success,
      schemaResult.success
        ? undefined
        : JSON.stringify(
            schemaResult.error.format(),
            null,
            2,
          ),
    ).toBeTruthy();
  });

  test('@regression @api POST /searchProduct - validar ausência do parâmetro obrigatório', async ({
    request,
  }) => {
    const response = await request.post('/api/searchProduct');

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe(
      'Bad request, search_product parameter is missing in POST request.',
    );
  });
});