import { expect, Page } from '@playwright/test';

export class CheckoutPage {
    constructor(private readonly page: Page) { }

    async iniciarCheckout(): Promise<void> {
        await this.page
            .getByText('Proceed To Checkout')
            .click();
    }

    async validarEnderecoDeEntrega(): Promise<void> {
        await expect(
            this.page.getByText('Address Details')
        ).toBeVisible();

        await expect(
            this.page.getByText('Review Your Order')
        ).toBeVisible();
    }

    async prosseguirParaPagamento(): Promise<void> {
        await this.page
            .getByRole('link', { name: 'Place Order' })
            .click();
    }

    async preencherPagamento(dados: {
        nameOnCard: string;
        cardNumber: string;
        cvc: string;
        expirationMonth: string;
        expirationYear: string;
    }): Promise<void> {
        await this.page
            .locator('[name="name_on_card"]')
            .fill(dados.nameOnCard);

        await this.page
            .locator('[name="card_number"]')
            .fill(dados.cardNumber);

        await this.page
            .locator('[name="cvc"]')
            .fill(dados.cvc);

        await this.page
            .locator('[name="expiry_month"]')
            .fill(dados.expirationMonth);

        await this.page
            .locator('[name="expiry_year"]')
            .fill(dados.expirationYear);
    }

    async confirmarPedido(): Promise<void> {
        await this.page
            .getByRole('button', { name: 'Pay and Confirm Order' })
            .click();
    }

    async validarPedidoConfirmado(): Promise<void> {
        await expect(
            this.page.getByText('Order Placed!')
        ).toBeVisible();

        await expect(
            this.page.getByText(
                'Congratulations! Your order has been confirmed!'
            )
        ).toBeVisible();
    }

    async informarComentario(comentario: string): Promise<void> {
        await this.page
            .locator('textarea[name="message"]')
            .fill(comentario);
    }
}