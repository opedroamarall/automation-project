# language: pt

@ui @checkout @regression
Funcionalidade: Checkout

  Contexto:
    Dado que existe um usuário cadastrado pela API
    E que o usuário está autenticado

  @smoke
  Cenário: Realizar o fluxo completo de checkout
    Quando adicionar o produto "Blue Top" ao carrinho para checkout
    E acessar o carrinho para checkout
    E iniciar o checkout
    E informar um comentário para o pedido
    E prosseguir para o pagamento
    E preencher os dados de pagamento
    E confirmar o pedido
    Então o pedido deve ser confirmado com sucesso