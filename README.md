# Controle de Gastos Pessoais

Atividade 2 de Tecnologias para Interfaces de Aplicações Web (ADS - IFTM Uberaba).

App para registrar as receitas e despesas do mês, com resumo e filtros. Usei React, TypeScript e Tailwind CSS 4, com as cores azul e branco do Cruzeiro.

![Print da aplicação](print.jpg)

## Como rodar

```
npm install
npm run dev
```

Depois é só abrir o endereço que aparece no terminal (geralmente http://localhost:5173).

## O que eu fiz

- Tipo `Transacao` com `tipo` sendo 'receita' ou 'despesa' e `categoria` com as minhas categorias: trabalho, transporte, lanche, games, futebol, faculdade e outros.
- Formulário controlado com validação: a descrição precisa ter pelo menos 3 letras e o valor precisa ser maior que zero. As mensagens de erro aparecem embaixo dos campos.
- Dá para marcar uma transação como paga (ou recebida) e remover. Tudo feito sem alterar o array direto, usando `map`, `filter` e `...`.
- O resumo de receitas, despesas e saldo é calculado a partir da lista, sem useState para os totais. O saldo fica vermelho quando é negativo.
- Filtro por tipo e por categoria. Quando o filtro não encontra nada aparece "Nenhuma transação encontrada."
- O estado fica no App e desce pelas props para os componentes, junto com as funções.
- Valores em reais com `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`.
- No computador o formulário fica ao lado da lista; no celular fica tudo empilhado.

## Componentes

- `FormTransacao`: formulário de nova transação. Recebe `onAdicionar` do App.
- `Resumo`: mostra receitas, despesas e saldo. Recebe os totais prontos.
- `Filtros`: botões de filtro por tipo e categoria. Recebe o filtro atual e as funções para trocar.
- `ListaTransacoes`: lista as transações filtradas. Recebe `onAlternarPaga` e `onRemover`.
