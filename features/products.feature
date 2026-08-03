# language: pt

@ui @produtos @regression
Funcionalidade: Produtos e carrinho

  Contexto:
    Dado que o usuário acessou a página de produtos

  @smoke
  Cenário: Buscar um produto existente
    Quando buscar pelo produto "Blue Top"
    Então os resultados devem ser condizentes com "Blue Top"

  @smoke
  Cenário: Adicionar produto ao carrinho
    Quando buscar pelo produto "Blue Top"
    E adicionar o produto "Blue Top" ao carrinho
    E acessar o carrinho pelo modal
    Então o produto "Blue Top" deve aparecer no carrinho

  Cenário: Adicionar dois produtos e remover apenas um
    Quando buscar pelo produto "Blue Top"
    E adicionar o produto "Blue Top" ao carrinho
    E continuar comprando
    E adicionar o segundo produto "Men Tshirt" ao carrinho
    E acessar o carrinho pelo modal
    E remover o produto "Blue Top" do carrinho
    Então o produto "Blue Top" não deve aparecer no carrinho
    E o produto "Men Tshirt" deve permanecer no carrinho