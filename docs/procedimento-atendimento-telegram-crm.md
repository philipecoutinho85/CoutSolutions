# Procedimento de Atendimento: Telegram, Controle Humano e CRM

## Objetivo

Criar um fluxo de atendimento seguro para a Cout Solutions, onde o lead inicia conversa no site, o responsável recebe alerta operacional, pode assumir o controle da conversa e, ao final, cria um card no CRM interno.

O atendimento público deve ser institucional. A interface deve usar nomes como:

- Equipe de atendimento
- Painel de Atendimento
- Cout CRM
- Central Comercial

Não usar nomes pessoais como nome técnico, rota, storage key, arquivo, componente, CRM ou painel.

## Nomes internos adotados

- Chat comercial: `SalesChat`
- Painel de atendimento: `SalesControl`
- CRM comercial: `SalesCRM`
- Página do CRM: `/crm`
- Página de controle: `/controle`
- Storage leads: `cout-sales-leads`
- Storage alertas: `cout-sales-alerts`
- Storage controle humano: `cout-sales-human-control`

## Decisão técnica da fase 1

Na primeira fase, não usar n8n e não usar Gemini.

Motivo:

- n8n adiciona mais uma camada para hospedar, manter e monitorar.
- Gemini adiciona risco de resposta variável e possível custo conforme uso.
- O problema principal agora é segurança operacional, alerta, registro e controle humano.

A fase 1 deve ser determinística, sem improviso da IA.

## Stack recomendada

- Site atual em React
- Cloudflare Workers para backend/API
- Cloudflare D1 para banco de dados
- Telegram Bot para alertas opcionais
- Painel interno protegido por token/sessão
- CRM interno protegido por token/sessão

## Fluxo operacional

1. Lead abre o chat no site.
2. O módulo `SalesChat` registra a primeira mensagem.
3. Backend cria uma conversa em aberto.
4. Backend registra lead e mensagens no D1.
5. Backend envia alerta opcional ao Telegram quando os secrets estiverem configurados.
6. O responsável acessa o Painel de Atendimento.
7. O responsável visualiza a conversa.
8. Se necessário, assume o atendimento.
9. O atendimento automático para de conduzir a conversa.
10. O responsável finaliza o atendimento.
11. O sistema cria o card no Cout CRM.

## Alerta operacional

Mensagem sugerida para o Telegram:

```text
Novo atendimento iniciado na Cout Solutions.

Origem: site
Interesse: [interesse informado]
Nome: [nome do lead]
WhatsApp: [telefone]
E-mail: [e-mail]
Mensagem: [primeira mensagem]
Conversation ID: [id da conversa]
```

O alerta não pode ser obrigatório para o funcionamento do endpoint. Se o Telegram não estiver configurado, o atendimento deve continuar normalmente.

## Botoes operacionais no Telegram

Quando `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` estao configurados no Worker, o alerta do Telegram inclui botoes inline:

- `Assumir atendimento`: envia `assume:<conversationId>` para o webhook e muda a conversa para `human_active`.
- `Encerrar atendimento`: envia `finish:<conversationId>` para o webhook, finaliza a conversa e cria card no Cout CRM se ainda nao existir.
- `Ver detalhes`: envia `details:<conversationId>` para o webhook e registra auditoria de consulta sem expor o lead completo na resposta.

O webhook usado pelos botoes e:

```text
POST /api/sales/telegram/webhook
```

Para producao, configurar `TELEGRAM_WEBHOOK_SECRET` e registrar o webhook no Telegram com `secret_token`. Quando esse secret existe, o Worker exige o header `X-Telegram-Webhook-Secret`.

Os secrets necessarios sao:

- `SALES_ADMIN_TOKEN`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `TELEGRAM_WEBHOOK_SECRET`

Nenhum desses valores deve ser salvo no repositorio ou enviado ao front-end.

## Controle humano

Estados possíveis da conversa:

- `bot_active`: o atendimento automático conduz o fluxo seguro.
- `human_requested`: atendimento precisa de humano.
- `human_active`: humano assumiu, e o atendimento automático não responde automaticamente.
- `finished`: atendimento encerrado e pronto para virar card.

Regra principal:

Se `human_active` for verdadeiro, o atendimento automático não deve conduzir a conversa. Ele apenas registra novas mensagens e informa que a equipe assumiu o atendimento.

## CRM

O card no CRM só deve ser criado ao finalizar o atendimento.

Campos mínimos do card:

- nome
- WhatsApp
- e-mail
- serviço de interesse
- resumo do atendimento
- status
- temperatura do lead
- responsável
- próxima ação
- histórico da conversa
- data de criação

## Segurança

Nenhum token deve ficar no front-end.

Variáveis sensíveis devem ficar apenas no backend/Cloudflare:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `SALES_ADMIN_TOKEN`
- `SESSION_SECRET`
- `CLOUDFLARE_API_TOKEN`

O painel interno e o CRM precisam exigir autenticação.

Regras mínimas:

- Rotas administrativas protegidas.
- Token do Telegram apenas no Worker.
- Banco sem acesso direto pelo front-end.
- Sessão administrativa com expiração.
- Logs de quem assumiu e finalizou atendimento.

## Endpoints atuais

Implementados nesta fase inicial:

- `POST /api/sales/conversations/start`
- `POST /api/sales/conversations/message`
- `GET /api/sales/conversations`
- `GET /api/sales/conversations/:id`
- `POST /api/sales/conversations/:id/assume`
- `POST /api/sales/conversations/:id/finish`
- `GET /api/sales/crm/cards`
- `GET /api/sales/crm/kanban`
- `PATCH /api/sales/crm/cards/:id/stage`
- `POST /api/sales/crm/cards/:id/stage`
- `POST /api/sales/telegram/webhook`

Atualizacao desta etapa: os endpoints de assumir, finalizar, listar conversas, listar cards, kanban, mover card de etapa e webhook do Telegram foram implementados no Worker. O endpoint operacional do Telegram passa a ser `POST /api/sales/telegram/webhook`.

## Status operacional validado em 2026-06-26

- Sem token admin, endpoints administrativos retornam `401`.
- Com token admin valido no Worker, o painel protegido pode listar conversas, ver detalhes, assumir e encerrar atendimento.
- O detalhe da conversa retorna `auditLogs`, permitindo rastrear assumir, encerrar, criar card e mover card.
- Uma conversa encerrada nao pode ser reassumida; o Worker retorna `409`.
- Uma conversa encerrada nao aceita novas mensagens; o Worker retorna `409` com `status: "finished"`.
- Encerrar atendimento cria card no Cout CRM quando ainda nao existe card para a conversa.
- O kanban suporta `novo_lead`, `qualificacao`, `atendimento`, `proposta`, `follow_up`, `ganho` e `perdido`.
- Ao mover para `ganho`, o card recebe `wonAt` e limpa `lostReason`.
- Ao mover para `perdido`, o card recebe `lostReason` e limpa `wonAt`.
- O webhook fake do Telegram processou callback local com secret de teste.
- O webhook real do Telegram ainda depende de deploy publico do Worker e configuracao dos secrets reais.
- Trello continua fora da fase atual; o CRM principal e o Cout CRM em D1.

## Banco de dados: tabelas D1

### `sales_conversations`

- id
- visitor_id
- source
- page_url
- status
- created_at
- updated_at
- finished_at

### `sales_messages`

- id
- conversation_id
- sender
- message
- metadata
- created_at

### `sales_leads`

- id
- conversation_id
- name
- whatsapp
- email
- interest
- created_at
- updated_at

### `sales_crm_cards`

- id
- conversation_id
- lead_id
- lead_name
- lead_whatsapp
- lead_email
- interest
- summary
- temperature
- status
- next_action
- owner
- created_at
- updated_at

### `sales_audit_logs`

- id
- conversation_id
- action
- actor
- metadata
- created_at

## Quando usar n8n

Não usar n8n na fase 1.

Usar n8n apenas se futuramente for necessário:

- enviar o lead para várias ferramentas externas;
- conectar com planilhas;
- criar automações entre CRM, e-mail e calendário;
- gerar fluxos que não precisam ficar dentro do backend principal.
