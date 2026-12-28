# Cases comerciais — auditoria e critérios de publicação

Data de consulta: 28/12/2026. Base do repositório: `91c2fca` (main, PR #146). As confirmações de autoria e autorizações abaixo foram fornecidas por Philipe Coutinho nesta tarefa.

## Escopo e fonte dos fatos

- Pascual Saúde e Podology Brasil: autoria confirmada pelo proprietário da Cout Solutions; créditos verificados nas páginas públicas. Uso de logotipos autorizado. A preferência posterior do proprietário é publicar sem prints.
- Raiz Token: incluído a pedido do proprietário. Escopo confirmado: portal de crowdfunding. Philipe confirmou também que o portal é dele. O case descreve o desenvolvimento pela Cout Solutions, sem classificá-lo como cliente externo e sem inventar relação comercial.
- A autoria não demonstra, por si, ganhos de tráfego, vendas, conversões ou ranking. Nenhum desses resultados foi atribuído aos projetos.
- Não foram submetidos formulários, criadas contas, realizados pagamentos ou alterados os sites de Pascual Saúde e Podology Brasil.

## Evidências públicas

| Projeto | Resposta e URL final | Title encontrado | Canonical | H1 inicial |
|---|---|---|---|---|
| Pascual Saúde | 200, https://pascualsaude.com.br/ | Pascual Saúde – Medicina Ocupacional \| Niterói-RJ | https://pascualsaude.com.br/ | Pascual Rio Saúde Ocupacional |
| Podology Brasil | 200, https://podology.com.br/ | Podologia Niterói-RJ \| PODOLOGY BRASIL | https://podology.com.br/ | Nenhum H1 encontrado no HTML ou DOM consultados |
| Raiz Token | 200, https://raiztoken.com.br/ | Plataforma de Crowdfunding para Projetos \| Raiz Token | https://raiztoken.com.br/ | Documentado no JSON do DOM |

As duas homepages de saúde não apresentaram meta description no HTML consultado. Isso é um achado da auditoria, não uma alteração autorizada nos sites dos clientes. A Pascual apresenta conteúdo institucional, exames ocupacionais, PCMSO, audiometria, segurança do trabalho, dúvidas e contato. A Podology apresenta espaço, perguntas frequentes, produtos, blog e contatos de unidades. Contadores de clientes/atendimentos exibidos pela Podology não foram adotados como métricas de resultado do desenvolvimento.

A Raiz Token apresentou description, canonical, conteúdo institucional e seções sobre projetos, apoio, governança e FAQ. O DOM consultado contém tags de description e redes sociais repetidas pelo gerenciamento do React; não foram corrigidas nesta tarefa. A primeira consulta por urllib recebeu 403; a consulta posterior por curl respondeu 200. Nenhum desses resultados, isoladamente, foi tratado como bloqueio antiautomação.

Fontes preservadas em `docs/evidence/commercial-cases/`. Capturas e respostas integrais da auditoria estão em `/workspace/evidence/client-sites/` e não integram os assets publicados.

## Backlinks existentes

- Pascual: no HTML, dois links visíveis de crédito — “DESENVOLVIDO PELA” e “COUT SOLUTIONS” — para `https://coutsolutions.com.br/`. Sem atributo `rel` ou `target` no HTML. O DOM também expôs um link vazio para `http://coutsolutions.com.br/`; ele está registrado como observação de runtime, não como crédito visível adicional.
- Podology: no HTML, “Desenvolvido Especialmente pela ❤ cout solutions” aponta para `https://coutsolutions.com.br` (sem barra). Sem atributo `rel` ou `target`. No DOM, o destino normalizado aparece com barra final.
- Destino HTTPS: um redirecionamento até `https://www.coutsolutions.com.br/`, resposta final 200.
- Destino HTTP observado no DOM da Pascual: dois redirecionamentos até o mesmo destino canônico, resposta final 200.
- Ausência de `nofollow`, `sponsored` e `ugc` não comprova que o Google reconheceu o link nem que ele terá efeito no ranking.
- Raiz: não foi encontrado crédito/backlink para a Cout no HTML ou DOM consultados. A alteração posterior solicitada pelo proprietário para registrar autoria está em uma branch separada de `philipecoutinho85/raiz-platform-dashboard`. Só poderá ser declarada publicada após verificação no portal de produção.

## Arquitetura e preservação

React 19, React Router, TypeScript e Vite. O build gera documentos HTML e, ao final, `render-route-parity.tsx` usa os mesmos componentes React para conteúdo, metadados e schema. Os três novos cases reutilizam esse mecanismo e o shell existente, sem implementar uma segunda versão do texto.

Novas rotas: `/cases/pascual-saude`, `/cases/podology-brasil`, `/cases/raiz-token`. Integração em `/cases` e na seção de cases da homepage. Dados compartilhados em `src/data/commercialCases.ts`; apresentação em `CommercialCasePage.tsx` e CSS próprio restrito aos cases.

Cada case contém title, description, canonical próprio, WebPage, Article, BreadcrumbList, autoria, link para o projeto e links contextuais para `/criacao-de-sites-em-niteroi` e `/agencia-de-marketing-em-niteroi`. Nenhum Review, AggregateRating ou resultado comercial foi inventado. Sitemap e rewrites explícitos incluem as novas rotas. Os logos dos dois projetos de saúde foram obtidos das URLs públicas documentadas no DOM; a Raiz não usa logo de cliente nem print.

Os arquivos de GA4, GTM, consentimento, CRM, formulários e automações não foram editados. H1, title, URLs e canonicals das páginas estratégicas não foram alterados. As correções existentes das PRs #145 e #146 foram preservadas. Não houve alteração no Google Business Profile.

## Search Console e ranking inicial

Não foi possível obter dados reais nesta execução:

1. GSC Wizard recusou `list_sites` com `payment_required` / `subscription_required` (sem trial ou assinatura ativa).
2. Windsor listou as propriedades `https://coutsolutions.com.br/` e `sc-domain:coutsolutions.com.br`, mas recusou a leitura: plano Free comporta uma conta; existem cinco contas conectadas. Nenhuma conta foi desconectada e nenhum plano foi contratado.
3. O navegador abriu a página pública do Search Console, sem sessão autenticada. Não houve acesso aos relatórios de links, inspeção ou solicitação de indexação.

Portanto: presença dos backlinks nos relatórios GSC **não verificada**; posição inicial das três consultas estratégicas **não obtida**; indexação e solicitação de indexação das novas páginas **não realizadas**. Não se deve transformar ausência de acesso em posição zero, ausência de links ou ausência de indexação. O sitemap pode facilitar descoberta após a publicação, mas não equivale a solicitar indexação individual.

Consultas para acompanhamento posterior: “criação de sites em Niterói”, “agência de marketing digital Niterói” e “agência de marketing digital em Niterói”. Registrar período, país, dispositivo, página e posição média com impressões; essa posição não equivale a um rank fixo geolocalizado em Niterói.

## Validação e gate

Os logs e resultados verificáveis estão em `/workspace/evidence/`. O relatório final desta tarefa registra os resultados da versão final e as limitações. O teste de homologação mantém os pisos existentes; eles não foram reduzidos para produzir um resultado verde. A publicação de produção fica condicionada à aprovação dos critérios técnicos, incluindo o tratamento explícito de falhas anteriores fora deste escopo.
