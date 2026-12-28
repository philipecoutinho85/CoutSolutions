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

## Search Console e ranking inicial — etapa anterior ao login — etapa anterior ao login

Não foi possível obter dados reais nesta execução:

1. GSC Wizard recusou `list_sites` com `payment_required` / `subscription_required` (sem trial ou assinatura ativa).
2. Windsor listou as propriedades `https://coutsolutions.com.br/` e `sc-domain:coutsolutions.com.br`, mas recusou a leitura: plano Free comporta uma conta; existem cinco contas conectadas. Nenhuma conta foi desconectada e nenhum plano foi contratado.
3. O navegador abriu a página pública do Search Console, sem sessão autenticada. Não houve acesso aos relatórios de links, inspeção ou solicitação de indexação.

Portanto: presença dos backlinks nos relatórios GSC **não verificada**; posição inicial das três consultas estratégicas **não obtida**; indexação e solicitação de indexação das novas páginas **não realizadas**. Não se deve transformar ausência de acesso em posição zero, ausência de links ou ausência de indexação. O sitemap pode facilitar descoberta após a publicação, mas não equivale a solicitar indexação individual.

Consultas para acompanhamento posterior: “criação de sites em Niterói”, “agência de marketing digital Niterói” e “agência de marketing digital em Niterói”. Registrar período, país, dispositivo, página e posição média com impressões; essa posição não equivale a um rank fixo geolocalizado em Niterói.

## Validação e gate

Os logs e resultados verificáveis estão em `/workspace/evidence/`. O relatório final desta tarefa registra os resultados da versão final e as limitações. O teste de homologação mantém os pisos existentes; eles não foram reduzidos para produzir um resultado verde. A publicação de produção fica condicionada à aprovação dos critérios técnicos, incluindo o tratamento explícito de falhas anteriores fora deste escopo.


## Resultado da primeira rodada

- Build da Cout e TypeScript: passaram. Testes existentes: 11 de contato e 57 de ferramentas/consentimento/rastreamento/SEO, zero falhas.
- Homologação: 54 URLs × 2 larguras = 108 verificações, com 102 comparações de baseline. HTTP, ausência de overflow e erros de execução passaram; os campos protegidos de metadata não regrediram. Nenhuma regressão de similaridade foi encontrada.
- Gate global: **reprovado** por 14 ocorrências já existentes (sete páginas nas duas larguras). Os valores antes/depois são iguais. Agência Niterói: 71,77% frente ao piso 78%; criação de sites Niterói: 80,60% frente ao piso 91%. Cinco artigos variam de 96,55% a 96,96%, abaixo do piso 97%. A lista exata está em `validation-summary.json`.
- Novos cases: acima de 99,7% na métrica de texto global. Na versão final, comparação isolada do artigo com/sem JavaScript passou com igualdade exata de texto, title, description, H1, canonical, imagem social e schema nas seis combinações de case/largura.
- Axe WCAG 2 A/AA e 2.1 AA no conteúdo novo: zero violações automatizadas nas seis combinações; imagens carregadas, foco visível por teclado e ausência de overflow. Isso não substitui auditoria manual completa ou certificação de acessibilidade.
- Lighthouse local: SEO 100 e acessibilidade 96 nos três cases. Performance desktop 97; mobile: Pascual 71, Podology 65 e Raiz 63. Mobile LCP simulado em torno de 6,5–6,6 s. Não há dados CrUX/CWV de usuários reais para as novas URLs. Acessibilidade 96 aponta contraste no rodapé global existente (CTA e textos/links secundários), fora do artigo novo. Performance e acessibilidade globais não foram declaradas aprovadas.
- Raiz: build e validadores existentes passaram com 17 URLs. Crédito verificado na homepage estática e DOM em 375/1366, uma ocorrência por documento, sem overflow e preservando H1/title/canonical. Nenhum fluxo de conta ou pagamento foi testado ou modificado.

PR da Cout: https://github.com/philipecoutinho85/CoutSolutions/pull/147 (commit de implementação `6397047`). PR do crédito na Raiz: https://github.com/philipecoutinho85/raiz-platform-dashboard/pull/41 (commit `124501c`). Ambas permanecem sem merge.

A integração Git/Vercel gerou automaticamente um preview READY de `6397047`, deployment `dpl_CN2nBsShX3hDh9PKQNoupEuAXrie`. As três novas rotas e o sitemap responderam 200 por consulta autenticada do conector Vercel; o sitemap contém 54 URLs. Preview: https://cout-solutions-n9s7y3akv-coutsolutions-6169s-projects.vercel.app . Ele pode exigir autenticação Vercel e não equivale a publicação de produção.

Produção da Cout **não promovida**, em respeito ao gate técnico solicitado. Crédito da Raiz **não declarado publicado**. Backlinks dos dois sites de saúde existem publicamente, mas presença no relatório GSC e ranking inicial continuam indisponíveis. Nenhuma indexação foi solicitada. A publicação depende do tratamento das falhas de homologação e performance; corrigir as páginas antigas e o rodapé compartilhado amplia o escopo original e deve ser tratado explicitamente.


## Retomada autorizada pelo proprietário — aprovação técnica

Após login no Search Console, a presença dos backlinks de Pascual e Podology foi confirmada no relatório de Links, com a homepage canônica como destino. A linha de base de consultas foi registrada em arquivo privado para a entrega ao proprietário. As limitações anteriores dos conectores não impedem mais essa consulta pela interface autenticada.

O crédito de desenvolvimento da Raiz Token foi mesclado pela PR #41, merge `e47d59a82ab8156c20b3c01ef66459b4298fc3f1`, após checks do GitHub/Netlify aprovados. O HTML de produção foi consultado e contém “Desenvolvido pela” e o link https://www.coutsolutions.com.br/.

As páginas comerciais protegidas agora usam seus próprios componentes React no HTML inicial, incluindo metadata e schema. H1, title e canonical foram preservados. O validador de H1 continua exigindo o texto exato e agora aceita os spans já existentes na apresentação React. Nenhum piso de similaridade foi reduzido. A homepage passou a carregar seu runtime sob demanda; os estilos próprios de agência, advocacia e artigos são carregados nas respectivas rotas. O gerador continua incluindo o CSS necessário no HTML sem JavaScript. Foram acrescentados preloads dos módulos da rota selecionada, sem alterar formulários, consentimento ou tracking.

Contraste corrigido no CTA/itens secundários do rodapé e nas cores dos links e botão do banner de cookies. Os handlers, opções e regras de consentimento foram preservados.

**Homologação final:** 108 cenários de 54 URLs em 375/1366 px, 102 comparações de baseline, zero falhas e nenhuma regressão de similaridade. Build, TypeScript e os 68 testes existentes e dois novos testes da newsletter passaram. Valores completos em validation-summary.json.

**Performance de laboratório:** entrega local com gzip, refletindo a transferência comprimida usada em hospedagem estática, em vez do servidor local sem compressão da primeira rodada. Lighthouse: performance mobile Pascual 91, Podology 94 e Raiz 93; desktop 100/100/100; acessibilidade 100 e SEO 100 nos seis cenários. O LCP móvel simulado permanece próximo de 2,8 s e deve continuar sendo monitorado; não se declara aprovação de Core Web Vitals de usuários reais sem dados CrUX. Os relatórios anteriores não foram transformados em resultados de produção.

A divergência dos cinco artigos antigos vinha da substituição do CTA pela newsletter após o carregamento. O markup da newsletter agora é compartilhado pelo gerador e pelo script existente, sem mudar o endpoint, os campos, o consentimento ou a lógica de envio. Foram verificados dez cenários de newsletter com/sem JavaScript, sem realizar submissões. Sem JavaScript, o botão inicial fica desabilitado para impedir envio acidental por GET. O gate técnico foi aprovado com base nos resultados acima. Publicação, reenvio de sitemap e solicitações de indexação são as etapas operacionais seguintes e seus resultados serão registrados na entrega final privada, sem expor métricas do Search Console no repositório público.


## Retomada autorizada pelo proprietário — aprovação técnica

Após login no Search Console, a presença dos backlinks de Pascual e Podology foi confirmada no relatório de Links, com a homepage canônica como destino. A linha de base de consultas foi registrada em arquivo privado para a entrega ao proprietário. As limitações anteriores dos conectores não impedem mais essa consulta pela interface autenticada.

O crédito de desenvolvimento da Raiz Token foi mesclado pela PR #41, merge `e47d59a82ab8156c20b3c01ef66459b4298fc3f1`, após checks do GitHub/Netlify aprovados. O HTML de produção foi consultado e contém “Desenvolvido pela” e o link https://www.coutsolutions.com.br/.

As páginas comerciais protegidas agora usam seus próprios componentes React no HTML inicial, incluindo metadata e schema. H1, title e canonical foram preservados. O validador de H1 continua exigindo o texto exato e agora aceita os spans já existentes na apresentação React. Nenhum piso de similaridade foi reduzido. A homepage passou a carregar seu runtime sob demanda; os estilos próprios de agência, advocacia e artigos são carregados nas respectivas rotas. O gerador continua incluindo o CSS necessário no HTML sem JavaScript. Foram acrescentados preloads dos módulos da rota selecionada, sem alterar formulários, consentimento ou tracking.

Contraste corrigido no CTA/itens secundários do rodapé e nas cores dos links e botão do banner de cookies. Os handlers, opções e regras de consentimento foram preservados.

**Homologação final:** 108 cenários de 54 URLs em 375/1366 px, 102 comparações de baseline, zero falhas e nenhuma regressão de similaridade. Build, TypeScript e os 68 testes existentes e dois novos testes da newsletter passaram. Valores completos em validation-summary.json.

**Performance de laboratório:** entrega local com gzip, refletindo a transferência comprimida usada em hospedagem estática, em vez do servidor local sem compressão da primeira rodada. Lighthouse: performance mobile Pascual 91, Podology 94 e Raiz 93; desktop 100/100/100; acessibilidade 100 e SEO 100 nos seis cenários. O LCP móvel simulado permanece próximo de 2,8 s e deve continuar sendo monitorado; não se declara aprovação de Core Web Vitals de usuários reais sem dados CrUX. Os relatórios anteriores não foram transformados em resultados de produção.

A divergência dos cinco artigos antigos vinha da substituição do CTA pela newsletter após o carregamento. O markup da newsletter agora é compartilhado pelo gerador e pelo script existente, sem mudar o endpoint, os campos, o consentimento ou a lógica de envio. Foram verificados dez cenários de newsletter com/sem JavaScript, sem realizar submissões. Sem JavaScript, o botão inicial fica desabilitado para impedir envio acidental por GET. O gate técnico foi aprovado com base nos resultados acima. Publicação, reenvio de sitemap e solicitações de indexação são as etapas operacionais seguintes e seus resultados serão registrados na entrega final privada, sem expor métricas do Search Console no repositório público.
