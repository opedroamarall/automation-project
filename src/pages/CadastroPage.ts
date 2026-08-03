import { expect, Page } from "@playwright/test";

export class CadastroPage {

    constructor(private page: Page) {}

    async acessarTelaCadastro() {
        await this.page.goto(`${process.env.BASE_URL}/login`);
    }

    async preencherCadastro(dados: {
        name: string;
        email: string;
        title: string;
        password: string;
        day: string;
        month: string;
        year: string;
        firstName: string;
        lastName: string;
        company: string;
        address: string;
        address2: string;
        country: string;
        state: string;
        city: string;
        zipcode: string;
        mobileNumber: string;
    }) {

        await this.page.getByRole('textbox', { name: 'Name' }).fill(dados.name);

        await this.page
            .locator('form')
            .filter({ hasText: 'Signup' })
            .getByPlaceholder('Email Address')
            .fill(dados.email);

        await this.page.getByRole('button', { name: 'Signup' }).click();

        await expect(
            this.page.getByText('Enter Account Information')
        ).toBeVisible();

        await this.page.getByRole('radio', { name: dados.title }).check();

        await this.page.getByRole('textbox', { name: 'Password *' }).fill(dados.password);

        await this.page.locator('#days').selectOption(dados.day);
        await this.page.locator('#months').selectOption(dados.month);
        await this.page.locator('#years').selectOption(dados.year);

        await this.page.getByRole('textbox', { name: 'First name *' }).fill(dados.firstName);
        await this.page.getByRole('textbox', { name: 'Last name *' }).fill(dados.lastName);

        await this.page.getByRole('textbox', { name: 'Company', exact: true }).fill(dados.company);

        await this.page.getByRole('textbox', {
            name: 'Address * (Street address, P.'
        }).fill(dados.address);

        await this.page.getByRole('textbox', {
            name: 'Address 2'
        }).fill(dados.address2);

        await this.page.getByLabel('Country *').selectOption(dados.country);

        await this.page.getByRole('textbox', { name: 'State *' }).fill(dados.state);

        await this.page.getByRole('textbox', {
            name: 'City * Zipcode *'
        }).fill(dados.city);

        await this.page.locator('#zipcode').fill(dados.zipcode);

        await this.page.getByRole('textbox', {
            name: 'Mobile Number *'
        }).fill(dados.mobileNumber);

        await this.page.getByRole('button', {
            name: 'Create Account'
        }).click();
    }

    async preencherCadastroSemSenha(dados: {
        name: string;
        email: string;
        title: string;
        day: string;
        month: string;
        year: string;
        firstName: string;
        lastName: string;
        company: string;
        address: string;
        address2: string;
        country: string;
        state: string;
        city: string;
        zipcode: string;
        mobileNumber: string;
        }): Promise<void> {
        await this.page
            .getByRole('textbox', { name: 'Name' })
            .fill(dados.name);

        await this.page
            .locator('form')
            .filter({ hasText: 'Signup' })
            .getByPlaceholder('Email Address')
            .fill(dados.email);

        await this.page
            .getByRole('button', { name: 'Signup' })
            .click();

        await expect(
            this.page.getByText('Enter Account Information')
        ).toBeVisible();

        await this.page
            .getByRole('radio', { name: dados.title })
            .check();

        // O campo Password é propositalmente deixado vazio

        await this.page.locator('#days').selectOption(dados.day);
        await this.page.locator('#months').selectOption(dados.month);
        await this.page.locator('#years').selectOption(dados.year);

        await this.page
            .getByRole('textbox', { name: 'First name *' })
            .fill(dados.firstName);

        await this.page
            .getByRole('textbox', { name: 'Last name *' })
            .fill(dados.lastName);

        await this.page
            .getByRole('textbox', { name: 'Company', exact: true })
            .fill(dados.company);

        await this.page
            .getByRole('textbox', {
            name: 'Address * (Street address, P.',
            })
            .fill(dados.address);

        await this.page
            .getByRole('textbox', { name: 'Address 2' })
            .fill(dados.address2);

        await this.page
            .getByLabel('Country *')
            .selectOption(dados.country);

        await this.page
            .getByRole('textbox', { name: 'State *' })
            .fill(dados.state);

        await this.page
            .getByRole('textbox', { name: 'City * Zipcode *' })
            .fill(dados.city);

        await this.page
            .locator('#zipcode')
            .fill(dados.zipcode);

        await this.page
            .getByRole('textbox', { name: 'Mobile Number *' })
            .fill(dados.mobileNumber);
    }

    async tentarCriarConta(): Promise<void> {
        await this.page
            .getByRole('button', { name: 'Create Account' })
        .click();
    }

    async validarCampoSenhaObrigatorio(): Promise<void> {
        const campoSenha = this.page
            .getByRole('textbox', { name: 'Password *' });

        await expect(campoSenha).toBeVisible();

        const validationMessage = await campoSenha.evaluate(
            (element: HTMLInputElement) => element.validationMessage
        );

        expect(validationMessage).not.toBe('');

        await expect(
            this.page.getByText('Account Created!')
        ).not.toBeVisible();
    }

    async validarContaCriada() {
        await expect(
            this.page.getByText('Account Created!')
        ).toBeVisible();
    }
}