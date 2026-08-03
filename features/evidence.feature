# language: pt

@bonus @evidence
Funcionalidade: Evidência automática em falha

  Contexto:
    Dado que existe um usuário cadastrado pela API
    E que o usuário acessou a tela de login

  Cenário: Registrar evidência quando a validação de autenticação falhar
    Quando realizar login com as credenciais corretas
    Então o sistema deve informar que o usuário autenticado é "Usuário Incorreto"