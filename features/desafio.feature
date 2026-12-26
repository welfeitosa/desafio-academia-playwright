# language: pt

@desafio
Funcionalidade: Desafio     
    Como usuario
    Quero poder realizar um deposito no Banco QA
    Para guardar meu dinhero

    @ct_01
    Cenário: CT01 - Tela Depósito
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        E verifica que está na tela inicial da plataforma
        Quando abrir o "Banco QA"
        E depositaar o valor de "100" reais
        Então o usuário conofere que a mensagem de "Saldo adicionado com sucesso" apareceu na tela  

    @ct_02
    Cenário: CT02 - API Depósito
        Dado que faço login na API com o meu usuário do arquivo .env
        Quando depositar "100" pela API
        Entao confere o status "201" e a mensagem "Saldo adicionado com sucesso."
