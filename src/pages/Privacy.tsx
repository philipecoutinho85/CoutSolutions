import React, { useEffect } from 'react';
import { applySeoMeta } from '../lib/seoMeta';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    return applySeoMeta({
      title: 'Política de Privacidade | Cout Solutions',
      description: 'Política de privacidade da Cout Solutions com informações sobre coleta, uso, segurança e direitos de titulares de dados pessoais.',
      canonicalUrl: 'https://www.coutsolutions.com.br/privacy',
      robots: 'noindex, follow'
    });
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section className="bg-slate-50 px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
              Política de Privacidade
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Última atualização: 09 de Março de 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none prose-slate prose-headings:font-black prose-a:text-[#fd3661] dark:prose-invert">
            <p>
              A Cout Solutions está comprometida com a proteção dos seus dados pessoais. Esta política descreve quais informações coletamos, como as utilizamos e quais são os seus direitos, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
            </p>

            <h2>1. Quem somos</h2>
            <p>
              <strong>Razão Social:</strong> Cout Solutions — Hub de Marketing Digital com IA<br />
              <strong>Sede:</strong> Niterói, Rio de Janeiro — Brasil<br />
              <strong>Site:</strong> coutsolutions.com.br<br />
              <strong>E-mail de contato:</strong> contato@coutsolutions.com.br
            </p>

            <h2>2. Quais dados coletamos</h2>
            <p>Coletamos apenas os dados necessários para prestar nossos serviços:</p>
            <ul>
              <li>Nome completo e e-mail — fornecidos via formulário de contato</li>
              <li>Número de telefone ou WhatsApp — quando informado voluntariamente</li>
              <li>Mensagem e descrição do projeto — enviados no formulário</li>
              <li>Com sua autorização para análise, medimos páginas, interações, campanhas, tempo de engajamento, rolagem e cliques por elemento e seção. Neste navegador guardamos a primeira origem observada, a última origem identificada e até 60 ações durante uma janela de até 90 dias. Com autorização adicional no formulário, visitas futuras deste navegador podem ser associadas ao atendimento por até 90 dias, com cookie seguro e histórico no CRM. Você pode revogar nas preferências de cookies.</li>
            </ul>

            <p>Ao enviar um formulário, você pode autorizar separadamente o vínculo desse histórico ao seu contato. Nesse caso, ele acompanha a solicitação por e-mail e pode ser registrado no Brevo para contextualizar o atendimento comercial. Essa opção é facultativa.</p>
            <h2>3. Como usamos seus dados</h2>
            <p>Seus dados são utilizados exclusivamente para:</p>
            <ul>
              <li>Responder à sua solicitação de contato ou orçamento</li>
              <li>Qualificar seu perfil para indicar a solução mais adequada</li>
              <li>Enviar comunicações relacionadas aos nossos serviços (somente com seu consentimento)</li>
              <li>Analisar o desempenho do site e melhorar a experiência do usuário via Google Analytics</li>
              <li>Treinar e melhorar as respostas da COUT.IA internamente (dados anonimizados)</li>
            </ul>
            <p>Não vendemos, alugamos ou compartilhamos seus dados com terceiros para fins comerciais.</p>

            <h2>4. Base legal para o tratamento (LGPD)</h2>
            <p>O tratamento dos seus dados é realizado com base nas seguintes hipóteses legais:</p>
            <ul>
              <li>Consentimento — para envio de comunicações de marketing</li>
              <li>Execução de contrato — para atendimento de solicitações e prestação de serviços</li>
              <li>Legítimo interesse — para análise de desempenho do site e melhoria do serviço</li>
            </ul>

            <h2>5. Assistente de IA (COUT.IA)</h2>
            <p>
              Nossa assistente virtual COUT.IA é alimentada pela API da Anthropic (Claude). As conversas podem ser processadas nos servidores da Anthropic de acordo com os termos de privacidade da Anthropic.
            </p>
            <p>
              Não vinculamos o histórico de conversa da COUT.IA à sua identidade sem seu consentimento explícito. Conversas são utilizadas apenas para qualificação de leads e melhoria do serviço, de forma anonimizada.
            </p>
            <p>
              Recomendamos não compartilhar informações sensíveis (dados bancários, senhas, documentos) no chat.
            </p>

            <h2>6. Google Analytics e rastreamento</h2>
            <p>
              Utilizamos o Google Analytics para entender como os visitantes utilizam nosso site. Isso inclui coleta de cookies de desempenho e dados anonimizados de navegação.
            </p>
            <p>
              Você pode optar por não ser rastreado acessando as configurações de cookies no rodapé do site ou utilizando a extensão oficial do Google: Google Analytics Opt-out.
            </p>

            <h2>7. Por quanto tempo guardamos seus dados</h2>
            <p>Mantemos seus dados pelo tempo necessário para a finalidade declarada ou pelo prazo legal exigido:</p>
            <ul>
              <li>Dados de formulário de contato: até 2 anos após o último contato</li>
              <li>Dados de navegação (Analytics): conforme configuração do Google Analytics (padrão: 26 meses)</li>
              <li>Dados de conversa com COUT.IA: até 6 meses, salvo necessidade de retorno do lead</li>
            </ul>

            <h2>8. Seus direitos (LGPD — Art. 18)</h2>
            <p>Você tem direito a, a qualquer momento:</p>
            <ul>
              <li>Confirmar se tratamos seus dados</li>
              <li>Acessar os dados que temos sobre você</li>
              <li>Corrigir dados incompletos ou desatualizados</li>
              <li>Solicitar a anonimização, bloqueio ou eliminação dos seus dados</li>
              <li>Revogar o consentimento para comunicações de marketing</li>
              <li>Portabilidade dos dados a outro fornecedor</li>
            </ul>
            <p>
              Para exercer seus direitos, envie um e-mail para privacidade@coutsolutions.com.br com o assunto "LGPD — [seu pedido]". Respondemos em até 15 dias úteis.
            </p>

            <h2>9. Segurança dos dados</h2>
            <p>
              Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, perda ou divulgação indevida, incluindo criptografia SSL, controle de acesso e monitoramento de sistemas.
            </p>

            <h2>10. Alterações nesta política</h2>
            <p>
              Podemos atualizar esta política periodicamente. A versão mais recente estará sempre disponível nesta página com a data de atualização indicada no topo. Alterações relevantes serão comunicadas via e-mail aos usuários cadastrados.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
