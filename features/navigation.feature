# language: pt

@ui @navigation
Funcionalidade: Navegação por categoria

  Contexto:
    Dado que existe um usuário cadastrado pela API
    E que o usuário está autenticado
    E que o usuário está na página inicial

  Esquema do Cenário: Selecionar categoria e validar produtos listados
    Quando selecionar a categoria "<categoria>"
    E selecionar a subcategoria "<subcategoria>"
    Então deve visualizar o título "<titulo>"
    E deve visualizar produtos da categoria

    @smoke
    Exemplos: Categorias principais
      | categoria | subcategoria | titulo                 |
      | Women     | Dress        | Women - Dress Products |
      | Men       | Tshirts      | Men - Tshirts Products |

    @regression
    Exemplos: Variações adicionais
      | categoria | subcategoria | titulo                 |
      | Women     | Tops         | Women - Tops Products  |
      | Men       | Jeans        | Men - Jeans Products   |
      | Kids      | Dress        | Kids - Dress Products  |