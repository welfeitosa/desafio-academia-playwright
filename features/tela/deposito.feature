# language: pt

@desafio
Funcionalidade: Depósito    
    Como usuario
    Quero poder realizar um deposito no Banco QA
    Para guardar meu dinhero

    Cenário: CT01 - Tela Depósito
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        E verifica que está na tela inicial da plataforma
        Quando abrir o "Banco QA"
        E depositaar o valor de "100" reais
        Então o usuário conofere que a mensagem de "Saldo adicionado com sucesso" apareceu na tela  

    # Cenário: CT01 - API Depósito