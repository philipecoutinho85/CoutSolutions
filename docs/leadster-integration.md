# Integracao Leadster

## Decisao

A captacao e o atendimento comercial do site da Cout Solutions passam a ser feitos pela Leadster.

O CRM proprio, o bot interno, o Worker comercial, o banco D1 de leads, o fluxo Telegram proprio, o kanban comercial e os paineis internos foram descontinuados.

## Implementacao

O site carrega a tag global da Leadster uma unica vez em `index.html`, dentro do `<head>`.

O identificador publico configurado na tag e:

```text
tRmjwDnssJrEcVYQFK87y6FyK
```

Esse identificador faz parte do script publico da Leadster. Nenhum secret do projeto deve ser colocado no codigo.

## Escopo

- Nao ha CRM proprio no front-end.
- Nao ha bot interno renderizado pelo React.
- Nao ha Worker/D1 proprio para leads comerciais.
- Nao ha webhook Telegram proprio.
- Nao ha rotas internas `/crm`, `/controle` ou `/atendimento`.
- O site apenas carrega a tag global da Leadster.

## Operacao

Alteracoes de fluxo, mensagens, qualificacao, regras de atendimento e destino dos leads devem ser feitas no painel da Leadster.

O site publico deve continuar preservando as rotas institucionais, paginas de servicos, artigos, paginas locais, politicas e SEO existentes.
