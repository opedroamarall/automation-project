# language: pt

@ui @login @regression
Funcionalidade: Login

  Contexto:
    Dado que existe um usuário cadastrado pela API
    E que o usuário acessou a tela de login

  @smoke
  Cenário: Realizar login com credenciais válidas
    Quando realizar login com as credenciais corretas
    Então o usuário deve estar autenticado

  Cenário: Tentar login com senha incorreta
    Quando realizar login com uma senha incorreta
    Então deve ser exibida uma mensagem de credenciais inválidas