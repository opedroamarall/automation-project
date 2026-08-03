# language: pt

@ui @cadastro @regression
Funcionalidade: Cadastro de usuário

  Contexto:
    Dado que o usuário acessou a tela de cadastro

  @smoke
  Cenário: Cadastrar um novo usuário com dados válidos
    Quando preencher o formulário de cadastro com dados válidos
    Então a conta deve ser criada com sucesso

  Cenário: Não cadastrar usuário sem preencher a senha
    Quando preencher o formulário de cadastro sem informar a senha
    E tentar criar a conta
    Então o campo de senha deve impedir o cadastro