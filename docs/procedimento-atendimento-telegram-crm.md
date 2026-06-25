# Procedimento de Atendimento: Telegram, Controle Humano e CRM

## Objetivo

Criar um fluxo de atendimento seguro para a Cout Solutions, onde o lead inicia contato no site, a equipe recebe alerta imediato no Telegram, pode assumir o controle da conversa e, ao final, cria um card no CRM interno.

O atendimento, o CRM, as rotas, os arquivos, as chaves de storage e a documentação técnica devem usar nomes institucionais e neutros. O botão público deve aparecer como Equipe de atendimento.

## Nomes internos recomendados

- Painel de atendimento: Cout Sales Desk
- CRM comercial: Cout CRM
- Página de atendimento: /atendimento
- Página do CRM: /crm
- Página de controle: /controle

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
- Telegram Bot para alertas
- Painel interno protegido por login ou token
- CRM interno protegido por login ou token

## Fluxo operacional

1. Lead abre o chat no site.
2. O fluxo automático registra a primeira mensagem.
3. Backend cria uma conversa em aberto.
4. Backend envia alerta imediato no Telegram.
5. O responsável acessa o painel de atendimento.
6. O responsável visualiza a conversa.
7. Se necessário, clica em Assumir atendimento.
8. O fluxo automático para de conduzir automaticamente.
9. O responsável finaliza o atendimento.
10. O sistema cria o card no CRM.

## Alerta no Telegram

Mensagem sugerida:

Novo atendimento iniciado na Cout Solutions.

Primeira mensagem: [mensagem do lead]
Status: aguardando análise
Ações: ver atendimento, assumir atendimento, finalizar atendimento

## Controle humano

Estados possíveis da conversa:

- bot_active: fluxo automático conduz o atendimento seguro.
- human_requested: atendimento precisa de humano.
- human_active: humano assumiu e o fluxo automático não responde.
- finished: atendimento encerrado e pronto para virar card.

Regra principal:

Se human_active for verdadeiro, o fluxo automático não deve conduzir a conversa. Ele apenas registra novas mensagens e informa que o time assumiu o atendimento.

## CRM

O card no CRM só deve ser criado ao finalizar o atendimento.

O CRM deve funcionar como kanban comercial, nao como lista simples. Nao confundir status da conversa com etapa do card:

- `sales_conversations.status` controla atendimento: `bot_active`, `human_requested`, `human_active`, `finished`.
- `sales_crm_cards.stage` controla o funil: `novo_lead`, `qualificacao`, `atendimento`, `proposta`, `follow_up`, `ganho`, `perdido`.
- `sales_crm_cards.status` fica como campo operacional/compatibilidade, nao como coluna principal do kanban.

Campos mínimos do card:

- nome
- WhatsApp
- e-mail
- serviço de interesse
- resumo do atendimento
- status operacional
- etapa do kanban
- temperatura do lead
- responsável
- próxima ação
- histórico da conversa
- data de criação

Movimentacao do card:

1. O responsavel finaliza o atendimento.
2. O backend cria o card em `novo_lead`, ou na etapa valida enviada no payload.
3. O responsavel move o card pelo endpoint protegido `PATCH /api/sales/crm/cards/:id/stage`.
4. Toda mudanca de etapa grava auditoria em `sales_audit_logs`.
5. `ganho` preenche `won_at`; `perdido` pode gravar `lost_reason`.

## Segurança

Nenhum token deve ficar no front-end.

Variáveis sensíveis devem ficar apenas no backend:

- TELEGRAM_BOT_TOKEN
- TELEGRAM_CHAT_ID
- ADMIN_TOKEN
- SESSION_SECRET
- DATABASE_BINDING

O painel interno e o CRM precisam exigir autenticação.

Regras mínimas:

- Rotas administrativas protegidas.
- Token do Telegram apenas no Worker.
- Banco sem acesso direto pelo front-end.
- Sessão administrativa com expiração.
- Logs de quem assumiu e finalizou atendimento.

## Endpoints sugeridos

- POST /api/chat/start
- POST /api/chat/message
- POST /api/chat/assume
- POST /api/chat/finish
- GET /api/conversations
- GET /api/conversations/:id
- GET /api/crm/cards
- POST /api/telegram/alert

## Banco de dados: tabelas sugeridas

### conversations

- id
- status
- visitor_id
- lead_name
- lead_phone
- lead_email
- interest
- assigned_to
- created_at
- updated_at
- finished_at

### messages

- id
- conversation_id
- sender
- message
- created_at

### crm_cards

- id
- conversation_id
- lead_name
- lead_phone
- lead_email
- interest
- summary
- temperature
- status
- next_action
- owner
- created_at

### audit_logs

- id
- conversation_id
- action
- actor
- created_at

## Quando usar n8n

Não usar n8n na fase 1.

Usar n8n apenas se futuramente for necessário:

- enviar o lead para várias ferramentas externas;
- conectar com planilhas;
- criar automações entre CRM, e-mail e calendário;
- criar fluxos internos sem mexer em código.

## Quando usar Gemini

Não usar Gemini na fase 1.

Usar Gemini apenas depois que o fluxo estiver estável, para:

- resumir atendimento final;
- sugerir temperatura do lead;
- classificar intenção;
- sugerir próxima ação.

Gemini não deve decidir preço, prazo, promessa comercial ou conduzir atendimento livremente.

## Ordem de execução

1. Criar bot no Telegram.
2. Pegar TELEGRAM_BOT_TOKEN.
3. Descobrir TELEGRAM_CHAT_ID.
4. Criar Cloudflare Worker.
5. Criar banco D1.
6. Criar tabelas.
7. Criar endpoint de start/message.
8. Disparar alerta no Telegram.
9. Criar painel Cout Sales Desk.
10. Criar botão Assumir atendimento.
11. Criar botão Finalizar atendimento.
12. Criar card no Cout CRM.
13. Proteger painel e CRM.
