import { expect, Page } from '@playwright/test';

export class ProductsPage {

    constructor(private readonly page: Page) {}

    async acessarProdutos(): Promise<void> {
        await this.page.goto('/products');
    }

    async buscarProduto(produto: string): Promise<void> {
        await this.page.locator('#search_product').fill(produto);
        await this.page.locator('#submit_search').click();
    }

    async validarResultados(produto: string): Promise<void> {
        await expect(
            this.page.getByText('Searched Products')
        ).toBeVisible();
        const produtos = this.page.locator('.productinfo p');
        const quantidade = await produtos.count();

        expect(quantidade).toBeGreaterThan(0);

        for (let i = 0; i < quantidade; i++) {

            await expect(produtos.nth(i)).toContainText(produto);
        }
    }

    async adicionarProdutoAoCarrinho(
        produto: string,
        ): Promise<void> {
        const cardProduto = this.page
            .locator('.single-products')
            .filter({ hasText: produto })
            .first();

        const productInfo = cardProduto.locator('.productinfo');
        const overlay = cardProduto.locator('.product-overlay');
        const botaoOverlay = overlay.locator('a.add-to-cart');

        await expect(cardProduto).toBeVisible();
        await cardProduto.scrollIntoViewIfNeeded();
        await productInfo.hover();
        await expect(overlay).toBeVisible();
        await expect(botaoOverlay).toBeVisible();
        await botaoOverlay.evaluate((element: HTMLElement) => {
            element.click();
        });

        await expect(
            this.page.getByText('Added!', { exact: true }),
        ).toBeVisible();
    }

    async acessarCarrinhoPeloModal(): Promise<void> {
        await this.page
        .getByRole('link', { name: 'View Cart' })
        .click();
    }

     async continuarComprando(): Promise<void> {
        await this.page
        .getByRole('button', { name: 'Continue Shopping' })
        .click();
    }

    async validarProdutoNoCarrinho(produto: string): Promise<void> {
        await expect(
        this.page.locator('.cart_description').getByText(produto)
        ).toBeVisible();
    }

    async removerProdutoDoCarrinho(produto: string): Promise<void> {
        const linhaProduto = this.page
        .locator('tr')
        .filter({ hasText: produto });

        await expect(linhaProduto).toBeVisible();

        await linhaProduto
        .locator('.cart_quantity_delete')
        .click();

        await expect(linhaProduto).toBeHidden();
    }

    async validarProdutoRemovidoDoCarrinho(
        produto: string
    ): Promise<void> {
        const linhaProduto = this.page
        .locator('tr')
        .filter({ hasText: produto });

        await expect(linhaProduto).toHaveCount(0);
    }

}