# Sales Automation Backend

## Objetivo

Criar uma camada segura de backend para o atendimento comercial da Cout Solutions, substituindo gradualmente o armazenamento local por API, Cloudflare D1 e alertas via Telegram, sem quebrar o chat, o painel e o CRM atuais.

Nesta fase, o `localStorage` continua como fallback. O backend entra primeiro como escrita/consulta opcional e só depois passa a ser a fonte principal de dados.

## Arquitetura Proposta

- React atual: continua responsável pela interface pública, chat, painel de controle e CRM.
- Cloudflare Workers: expõe a API `/api/sales/*`, valida entradas, aplica autenticação administrativa e envia alertas.
- Cloudflare D1: persiste conversas, mensagens, leads, cards de CRM e logs de auditoria.
- Telegram Bot API: recebe alertas operacionais quando uma conversa começa, precisa de humano ou é finalizada.
- `localStorage`: permanece como fallback temporário até o backend estar validado em produção.

Fluxo geral:

1. Chat tenta criar uma conversa no Worker.
2. Se a API responder com sucesso, o front-end guarda o `conversationId` e envia mensagens ao backend.
3. Se a API falhar ou estiver desativada, o chat mantém o comportamento atual em `localStorage`.
4. Painel e CRM passam a consultar o backend quando houver sessão/token administrativo válido.
5. Durante a migração, o CRM local continua lendo `cout-sales-leads`.

## Endpoints Necessários

### Públicos controlados

- `POST /api/sales/conversations/start`
  - Cria uma conversa.
  - Registra o primeiro contexto do lead quando existir.
  - Pode disparar alerta Telegram, se as variáveis estiverem configuradas.
  - Implementado no Worker inicial.

- `POST /api/sales/conversations/message`
  - Registra mensagem do lead ou do fluxo automático.
  - Atualiza `updated_at`.
  - Pode marcar `human_requested` quando o bot não entender ou quando o lead pedir humano.
  - Implementado no Worker inicial.

### Administrativos

Todos exigem autenticação por `SALES_ADMIN_TOKEN` nesta primeira etapa, preferencialmente no header `Authorization: Bearer <token>`.

- `POST /api/sales/conversations/:id/assume`
  - Marca conversa como `human_active`.
  - Registra auditoria.

- `POST /api/sales/conversations/:id/finish`
  - Marca conversa como `finished`.
  - Cria ou atualiza card no CRM.
  - Registra auditoria.

- `GET /api/sales/conversations`
  - Lista conversas recentes com paginação simples.

- `GET /api/sales/conversations/:id`
  - Retorna conversa, lead, mensagens e logs principais.

- `GET /api/sales/crm/cards`
  - Lista cards de CRM.

- `GET /api/sales/crm/kanban`
  - Lista cards agrupados por etapa do funil comercial.

- `PATCH /api/sales/crm/cards/:id/stage`
  - Move um card entre etapas do kanban.
  - Registra auditoria em `sales_audit_logs`.

- `POST /api/sales/telegram/alert`
  - Endpoint administrativo para reenvio/teste de alerta.
  - Não deve enviar alerta real se `TELEGRAM_BOT_TOKEN` ou `TELEGRAM_CHAT_ID` estiverem ausentes.

## Tabelas D1

### `sales_conversations`

- `id` text primary key
- `status` text not null default `bot_active`
- `visitor_id` text
- `source` text default `site_chat`
- `page_url` text
- `current_intent` text
- `assigned_to` text
- `created_at` text not null
- `updated_at` text not null
- `finished_at` text

Status previstos:

- `bot_active`
- `human_requested`
- `human_active`
- `finished`

### `sales_messages`

- `id` text primary key
- `conversation_id` text not null
- `sender` text not null
- `message` text not null
- `metadata_json` text
- `created_at` text not null

`sender` previsto:

- `lead`
- `bot`
- `team`
- `system`

### `sales_leads`

- `id` text primary key
- `conversation_id` text
- `name` text
- `whatsapp` text
- `email` text
- `service_interest` text
- `service_detail` text
- `start_timeline` text
- `best_time` text
- `status_note` text
- `created_at` text not null
- `updated_at` text not null

### `sales_crm_cards`

- `id` text primary key
- `conversation_id` text not null
- `lead_id` text
- `title` text not null
- `summary` text
- `temperature` text
- `status` text not null
- `stage` text not null default `novo_lead`
- `stage_updated_at` text
- `lost_reason` text
- `won_at` text
- `next_action` text
- `owner` text
- `created_at` text not null
- `updated_at` text not null

### `sales_audit_logs`

- `id` text primary key
- `conversation_id` text
- `actor` text not null
- `action` text not null
- `details_json` text
- `created_at` text not null

## Variáveis de Ambiente

Segredos configurados no Cloudflare, nunca no React:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `SALES_ADMIN_TOKEN`
- `SESSION_SECRET`

Binding D1:

- `D1_DATABASE`

Variáveis opcionais:

- `SALES_ALLOWED_ORIGIN`
- `SALES_RATE_LIMIT_WINDOW_SECONDS`
- `SALES_RATE_LIMIT_MAX_REQUESTS`

## Configuração Real no Cloudflare

Nesta etapa não há dependência local de Wrangler no `package.json`. Use `npx wrangler` para evitar instalação global e manter o projeto sem dependências novas.

Passo a passo:

1. Entrar na conta Cloudflare que vai hospedar o Worker e o D1.
2. Criar o banco D1 `cout-sales-db`.
3. Copiar o `database_id` retornado pelo Cloudflare.
4. Substituir `REPLACE_WITH_D1_DATABASE_ID` em `workers/sales-api/wrangler.toml`.
5. Aplicar a migration local ou remota.
6. Rodar o Worker localmente.
7. Testar os endpoints públicos `start` e `message`.
8. Configurar os secrets do Telegram apenas depois que o fluxo básico estiver validado.

Criar D1:

```bash
npx wrangler d1 create cout-sales-db
```

Aplicar migration local:

```bash
cd workers/sales-api
npx wrangler d1 migrations apply cout-sales-db --local
```

Aplicar migration remota:

```bash
cd workers/sales-api
npx wrangler d1 migrations apply cout-sales-db --remote
```

Rodar Worker:

```bash
cd workers/sales-api
npx wrangler dev
```

O binding configurado no `wrangler.toml` é `D1_DATABASE`, o mesmo lido pelo Worker em `env.D1_DATABASE`.

## Secrets do Telegram

Configurar somente no Cloudflare, nunca no React e nunca no repositório:

```bash
cd workers/sales-api
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```

Enquanto esses secrets não estiverem configurados:

- os endpoints continuam funcionando;
- nenhum alerta real é enviado;
- a resposta deve retornar `telegram.attempted: false`;
- a operação principal não deve falhar por ausência de Telegram.

## Fluxo de Alerta Telegram

1. Worker recebe início de conversa ou evento relevante.
2. Worker sanitiza resumo, telefone, e-mail, interesse e status.
3. Worker verifica se `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` existem.
4. Se faltarem variáveis, grava auditoria e retorna sem enviar alerta real.
5. Se existirem, Worker chama `https://api.telegram.org/bot<TOKEN>/sendMessage`.
6. Mensagem deve conter apenas dados operacionais necessários.
7. Falha no Telegram não deve quebrar o chat; deve gerar log/auditoria.

## Fluxo de Criação de Card no CRM

1. Conversa chega ao mínimo necessário ou é finalizada por humano.
2. Worker consolida lead, mensagens e intenção.
3. Worker cria card em `sales_crm_cards`.
4. CRM consulta `GET /api/sales/crm/cards`.
5. Enquanto a API não estiver validada, CRM mantém fallback em `cout-sales-leads`.

## CRM Kanban e etapas comerciais

O CRM funciona como funil comercial em kanban. A conversa controla o atendimento; o card controla a oportunidade comercial.

Campos separados:

- `sales_conversations.status`: status do atendimento.
- `sales_crm_cards.status`: status operacional do card, mantido para compatibilidade.
- `sales_crm_cards.stage`: etapa comercial exibida como coluna do kanban.

Status de atendimento:

- `bot_active`
- `human_requested`
- `human_active`
- `finished`

Etapas comerciais do kanban:

- `novo_lead`: lead chegou, mas ainda nao foi qualificado.
- `qualificacao`: lead esta sendo analisado ou precisa de mais informacoes.
- `atendimento`: conversa assumida ou contato comercial em andamento.
- `proposta`: lead recebeu orcamento, proposta ou escopo comercial.
- `follow_up`: lead precisa de retorno, lembrete ou nova tentativa.
- `ganho`: oportunidade convertida.
- `perdido`: oportunidade perdida, recusada ou sem retorno.

Criacao do card:

1. `POST /api/sales/conversations/:id/finish` exige `SALES_ADMIN_TOKEN`.
2. O Worker marca a conversa como `finished`.
3. Se a conversa ainda nao tiver card, cria um card em `sales_crm_cards`.
4. A etapa inicial e `novo_lead`, salvo se o payload enviar uma etapa valida.
5. Se a conversa ja tiver card, o Worker retorna o card existente e nao duplica.

Payload opcional para finalizar e criar card:

```json
{
  "actor": "admin",
  "summary": "Lead interessado em landing page.",
  "temperature": "morno",
  "nextAction": "Chamar no WhatsApp",
  "owner": "Comercial",
  "stage": "novo_lead"
}
```

Mover card de etapa:

```bash
curl -X PATCH http://localhost:8787/api/sales/crm/cards/CARD_ID/stage \
  -H "Authorization: Bearer $SALES_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "proposta",
    "actor": "admin",
    "note": "Lead recebeu orcamento inicial."
  }'
```

Regras da mudanca de etapa:

- etapa invalida retorna erro claro;
- `stage_updated_at` e `updated_at` sao atualizados;
- `stage = ganho` preenche `won_at`;
- `stage = perdido` aceita `lostReason`;
- toda mudanca grava `sales_audit_logs.action = crm_stage_changed`;
- `details_json` registra etapa anterior, nova etapa e nota.

Listagens:

- `GET /api/sales/crm/cards` retorna cards com `stage`.
- `GET /api/sales/crm/kanban` retorna colunas agrupadas por etapa.

Trello nao sera usado como CRM principal agora. O funil comercial precisa ficar dentro do backend da Cout Solutions para manter dados, auditoria, permissoes, D1 e evolucao do produto sob controle interno. Integracoes externas podem ser avaliadas futuramente como espelho ou automacao, nao como fonte principal.

## Fluxo de Intervenção Humana

1. Lead pede humano, o bot não entende após tentativas ou o time ativa intervenção.
2. Worker atualiza conversa para `human_requested` ou `human_active`.
3. Worker grava log em `sales_audit_logs`.
4. Chat deve parar de conduzir automaticamente quando o estado for `human_active`.
5. Painel mostra conversas pendentes e permite assumir/finalizar.

## Plano de Migração do `localStorage`

1. Criar Worker, D1 e migrations sem conectar o front-end.
2. Validar endpoints com dados de teste.
3. Adicionar cliente de API no React com fallback local.
4. No chat, tentar backend primeiro e gravar em `localStorage` se falhar.
5. No CRM, ler backend quando autenticado e cair no `localStorage` se indisponível.
6. Migrar cards locais manualmente ou por endpoint administrativo separado.
7. Após estabilidade, reduzir dependência do `localStorage` para cache/fallback.
8. Só remover o fallback quando o backend estiver monitorado e validado.

## Checklist de Segurança

- [ ] Token do Telegram somente no Worker.
- [ ] `SALES_ADMIN_TOKEN` somente no Worker.
- [ ] Binding D1 somente no Worker.
- [ ] Nenhuma credencial sensível em `src`.
- [ ] CORS restrito ao domínio configurado.
- [ ] Endpoints administrativos exigem `Authorization: Bearer`.
- [ ] Sanitização básica de strings recebidas.
- [ ] Limite de tamanho para mensagens e campos do lead.
- [ ] Proteção simples contra spam/rate limit.
- [ ] Logs para assumir e finalizar atendimento.
- [ ] Alertas Telegram não bloqueiam a conversa em caso de falha.
- [ ] Nenhum alerta real é enviado sem variáveis configuradas.
- [ ] CRM e painel protegidos antes de expor dados reais.

## Não Escopo Desta Fase

- Remover `localStorage`.
- Enviar alertas reais sem variáveis configuradas.
- Criar autenticação completa de painel.
- Usar n8n.
- Usar Gemini.
- Alterar a interface pública sem necessidade.

## Testes Manuais com Curl

Executar localmente, dentro de `workers/sales-api`, depois de aplicar a migration local:

```bash
cd workers/sales-api
npx wrangler dev
```

START:

```bash
curl -X POST http://localhost:8787/api/sales/conversations/start \
  -H "Content-Type: application/json" \
  -d '{
    "visitorId": "visitor-test-001",
    "source": "site",
    "pageUrl": "http://localhost:3000/",
    "initialMessage": "Quero um site",
    "lead": {
      "name": "Cliente Teste",
      "whatsapp": "17999999999",
      "email": "cliente@teste.com",
      "interest": "Site ou landing page"
    }
  }'
```

MESSAGE:

```bash
curl -X POST http://localhost:8787/api/sales/conversations/message \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "COLE_AQUI_O_ID_RETORNADO",
    "sender": "lead",
    "message": "Ainda não sei quando quero começar"
  }'
```

VALIDAÇÃO:

```bash
curl -X POST http://localhost:8787/api/sales/conversations/start \
  -H "Content-Type: application/json" \
  -d '{}'
```

Sem `TELEGRAM_BOT_TOKEN` ou `TELEGRAM_CHAT_ID`, os endpoints devem continuar retornando sucesso na operação principal e `telegram.attempted: false`.
