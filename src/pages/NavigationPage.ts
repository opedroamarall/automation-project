import { expect, Page } from '@playwright/test';

export class NavigationPage {
  constructor(private readonly page: Page) {}

  async acessarPaginaInicial(): Promise<void> {
    await this.page.goto('/');
  }

  async selecionarCategoria(
    categoria: string,
    subcategoria: string,
  ): Promise<void> {
    const menuCategoria = this.page
      .locator('#accordian')
      .getByText(categoria, { exact: true });

    await expect(menuCategoria).toBeVisible();
    await menuCategoria.click();

    const linkSubcategoria = this.page
      .locator('#accordian')
      .getByRole('link', { name: subcategoria, exact: true });

    await expect(linkSubcategoria).toBeVisible();
    await linkSubcategoria.click();
  }

  async validarTituloCategoria(
    categoria: string,
    subcategoria: string,
  ): Promise<void> {
    await expect(
      this.page.getByRole('heading', {
        name: `${categoria} - ${subcategoria} Products`,
      }),
    ).toBeVisible();
  }

  async validarProdutosListados(): Promise<void> {
    const produtos = this.page.locator('.features_items .product-image-wrapper');

    await expect(produtos.first()).toBeVisible();

    const quantidade = await produtos.count();

    expect(quantidade).toBeGreaterThan(0);
  }
}