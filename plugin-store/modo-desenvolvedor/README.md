# Modo Desenvolvedor

Editor JavaScript para criar, executar e testar protótipos de extensões diretamente na página do ANOTADO.

## Recursos
- Editor JavaScript com exemplo inicial.
- Execução no contexto real da página hospedeira.
- Saída de execução e exibição de erros.
- Rascunho salvo localmente no navegador.
- Atalho `Ctrl + Enter` (ou `Cmd + Enter`) para executar.

## Segurança: leia antes de executar

Este plugin executa o código com acesso ao contexto da página do ANOTADO. Isso é necessário para testar protótipos que interagem com o DOM e com os recursos globais disponíveis, mas significa que o código **não está isolado**.

Um script pode alterar ou excluir elementos, modificar o estado da aplicação, acessar dados disponíveis à página e realizar ações em nome do usuário. Não execute código de terceiros sem revisar. Faça testes em uma cópia/ambiente descartável e mantenha backup dos dados importantes.

O botão de limpar console apaga apenas a saída exibida. Ele não desfaz alterações realizadas pelo código. Recarregar a página também não garante reversão de dados persistidos.

## Uso
1. Instale e abra a extensão.
2. Escreva ou cole seu JavaScript.
3. Clique em **Executar código** ou use `Ctrl + Enter`.
4. Leia o console para verificar o resultado ou os erros.
5. Salve o rascunho para continuar depois no mesmo navegador.

## Contrato
Registra `window.ANOTADO_PLUGINS["modo-desenvolvedor"]` e implementa `mount(container)`, retornando `{ unmount() }`.
