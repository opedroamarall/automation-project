import {
  Then,
  When,
} from '@cucumber/cucumber';

import { CheckoutPage } from '../../src/pages/CheckoutPage';
import { ProductsPage } from '../../src/pages/ProductsPage';
import { TEST_USER } from '../../src/config/users';
import { CustomWorld } from '../support/world';

When('adicionar o produto {string} ao carrinho para checkout',
  async function (
    this: CustomWorld,
    produto: string,
  ) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.acessarProdutos();
    await productsPage.buscarProduto(produto);
    await productsPage.validarResultados(produto);
    await productsPage.adicionarProdutoAoCarrinho(produto);
  },
);

When('acessar o carrinho para checkout',
  async function (this: CustomWorld) {
    const productsPage = new ProductsPage(this.page);

    await productsPage.acessarCarrinhoPeloModal();
  },
);

When('iniciar o checkout',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.iniciarCheckout();
    await checkoutPage.validarEnderecoDeEntrega();
  },
);

When('informar um comentário para o pedido',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.informarComentario(
      'Pedido realizado pela automação BDD.',
    );
  },
);

When('prosseguir para o pagamento',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.prosseguirParaPagamento();
  },
);

When('preencher os dados de pagamento',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.preencherPagamento({
      nameOnCard: TEST_USER.fullName,
      cardNumber: '4111111111111111',
      cvc: '123',
      expirationMonth: '12',
      expirationYear: '2030',
    });
  },
);

When('confirmar o pedido',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.confirmarPedido();
  },
);

Then('o pedido deve ser confirmado com sucesso',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page);

    await checkoutPage.validarPedidoConfirmado();
  },
);