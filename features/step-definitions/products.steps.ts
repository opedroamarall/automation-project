import {
  Given,
  Then,
  When,
} from '@cucumber/cucumber';

import { ProductsPage } from '../../src/pages/ProductsPage';
import { CustomWorld } from '../support/world';

Given('que o usuário acessou a página de produtos',
  async function (this: CustomWorld) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.acessarProdutos();
  },
);

When('buscar pelo produto {string}',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.buscarProduto(produto);
  },
);

Then('os resultados devem ser condizentes com {string}',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.validarResultados(produto);
  },
);

When('adicionar o produto {string} ao carrinho',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.adicionarProdutoAoCarrinho(produto);
  },
);

When('continuar comprando',
  async function (this: CustomWorld) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.continuarComprando();
  },
);

When('adicionar o segundo produto {string} ao carrinho',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.acessarProdutos();
    await productsPage.buscarProduto(produto);
    await productsPage.adicionarProdutoAoCarrinho(produto);
  },
);

When('acessar o carrinho pelo modal',
  async function (this: CustomWorld) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.acessarCarrinhoPeloModal();
  },
);

Then('o produto {string} deve aparecer no carrinho',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.validarProdutoNoCarrinho(produto);
  },
);

When('remover o produto {string} do carrinho',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.removerProdutoDoCarrinho(produto);
  },
);

Then('o produto {string} não deve aparecer no carrinho',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.validarProdutoRemovidoDoCarrinho(
      produto,
    );
  },
);

Then('o produto {string} deve permanecer no carrinho',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.validarProdutoNoCarrinho(produto);
  },
);