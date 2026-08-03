import { expect, Page } from '@playwright/test';

export class LoginPage {
    constructor(private readonly page: Page) { }

    async acessarTelaLogin(): Promise<void> {
        await this.page.goto('/login');
    }

    async realizarLogin(email: string, password: string): Promise<void> {
        const formularioLogin = this.page
            .locator('form')
            .filter({ has: this.page.getByRole('button', { name: 'Login' }) });

        await formularioLogin
            .getByPlaceholder('Email Address')
            .fill(email);

        await formularioLogin
            .getByPlaceholder('Password')
            .fill(password);

        await formularioLogin
            .getByRole('button', { name: 'Login' })
            .click();
    }

    async validarErroLogin(): Promise<void> {
        await expect(
            this.page.getByText('Your email or password is incorrect!')
        ).toBeVisible();
    }

    async validarUsuarioAutenticado(nome: string): Promise<void> {
        await expect(
            this.page.getByText(`Logged in as ${nome}`)
        ).toBeVisible();
    }

    async sair(): Promise<void> {
        await this.page.getByRole('link', { name: 'Logout' }).click();

        await expect(
            this.page.getByRole('heading', {
                name: 'Login to your account',
            })
        ).toBeVisible();
    }
}