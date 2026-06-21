import React, { useEffect } from 'react';
import { applySeoMeta } from '../lib/seoMeta';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    return applySeoMeta({
      title: 'Termos de Uso | Cout Solutions',
      description: 'Termos de uso do site da Cout Solutions, incluindo regras de navegação, contato, assistente de IA, propriedade intelectual e responsabilidades.',
      canonicalUrl: 'https://www.coutsolutions.com.br/terms',
      robots: 'noindex, follow'
    });
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section className="bg-slate-50 px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
              Termos de Uso
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Última atualização: 09 de março de 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none prose-slate prose-headings:font-black prose-a:text-[#fd3661] dark:prose-invert">
            <p>
              Ao acessar e utilizar o site da Cout Solutions (coutsolutions.com.br), você concorda com os presentes Termos de Uso. Leia com atenção antes de continuar. Se não concordar com algum ponto, recomendamos que não utilize nossos serviços.
            </p>

            <h2>1. Sobre a Cout Solutions</h2>
            <p>
              A Cout Solutions é um hub de soluções digitais com IA, oferecendo serviços de marketing digital, SEO, tráfego pago, desenvolvimento web, design UX/UI, consultoria digital e automação com inteligência artificial.
            </p>
            <p>
              <strong>Sede:</strong> Niterói, Rio de Janeiro — Brasil. Atendimento em todo o território nacional.
            </p>

            <h2>2. Uso do site</h2>
            <p>Ao acessar este site, você declara que:</p>
            <ul>
              <li>Tem capacidade legal para celebrar contratos (maior de 18 anos ou representado legalmente)</li>
              <li>Utilizará o site apenas para fins lícitos e de acordo com a legislação brasileira</li>
              <li>Não tentará acessar áreas restritas, comprometer a segurança ou sobrecarregar os servidores</li>
              <li>Não reproduzirá, copiará ou distribuirá conteúdos do site sem autorização prévia</li>
            </ul>

            <h2>3. Assistente de IA — COUT.IA</h2>
            <p>
              O site disponibiliza a COUT.IA, um assistente virtual desenvolvido com tecnologia de inteligência artificial. Ao interagir com a COUT.IA, você reconhece que:
            </p>
            <ul>
              <li>As respostas são geradas por IA e têm caráter informativo e orientativo, não constituindo proposta comercial vinculante</li>
              <li>A COUT.IA pode cometer erros ou fornecer informações imprecisas — sempre confirme detalhes com nossa equipe</li>
              <li>Não compartilhe informações sensíveis (dados bancários, senhas, documentos pessoais) no chat</li>
              <li>As conversas podem ser utilizadas de forma anonimizada para melhoria do serviço</li>
              <li>A IA é alimentada pela API da Anthropic, sujeita aos termos de uso da Anthropic Inc.</li>
            </ul>

            <h2>4. Formulário de contato</h2>
            <p>
              Ao preencher nosso formulário de contato, você autoriza a Cout Solutions a utilizar seus dados para responder à sua solicitação e enviar comunicações relacionadas aos nossos serviços.
            </p>
            <p>
              Não utilizamos seus dados para fins não relacionados à solicitação sem seu consentimento explícito. Consulte nossa Política de Privacidade para mais detalhes.
            </p>

            <h2>5. Propriedade intelectual</h2>
            <p>
              Todo o conteúdo deste site — incluindo textos, imagens, logotipos, código-fonte, layout, animações e materiais — é de propriedade exclusiva da Cout Solutions ou licenciado por terceiros, protegido pela legislação de direitos autorais (Lei nº 9.610/98).
            </p>
            <p>
              É proibida a reprodução, distribuição, modificação ou uso comercial de qualquer conteúdo sem autorização prévia e por escrito da Cout Solutions.
            </p>

            <h2>6. Serviços e contratação</h2>
            <p>
              As informações sobre serviços e preços disponíveis no site têm caráter meramente informativo. A contratação efetiva está sujeita a proposta formal, análise do projeto e assinatura de contrato específico entre as partes.
            </p>
            <p>
              Nenhuma interação com a COUT.IA ou envio de formulário constitui contrato ou compromisso de prestação de serviços.
            </p>

            <h2>7. Limitação de responsabilidade</h2>
            <p>A Cout Solutions não se responsabiliza por:</p>
            <ul>
              <li>Danos decorrentes do uso inadequado das informações disponíveis no site</li>
              <li>Indisponibilidade temporária do site por manutenção ou fatores externos</li>
              <li>Conteúdo de sites de terceiros acessados através de links presentes em nossas páginas</li>
              <li>Respostas geradas pela COUT.IA interpretadas como orientação profissional formal</li>
            </ul>

            <h2>8. Links externos</h2>
            <p>
              Nosso site pode conter links para sites de terceiros (como redes sociais, parceiros ou ferramentas). Esses links são fornecidos para conveniência e não representam endosso ao conteúdo externo. A Cout Solutions não tem controle sobre e não se responsabiliza pelo conteúdo, políticas de privacidade ou práticas de sites de terceiros.
            </p>

            <h2>9. Modificações dos termos</h2>
            <p>
              Reservamo-nos o direito de atualizar estes Termos de Uso a qualquer momento. A versão vigente estará sempre disponível nesta página com a data de atualização. O uso continuado do site após alterações implica aceitação dos novos termos.
            </p>

            <h2>10. Lei aplicável e foro</h2>
            <p>
              Estes Termos de Uso são regidos pela legislação brasileira. Fica eleito o foro da Comarca de Niterói, Estado do Rio de Janeiro, para dirimir quaisquer controvérsias decorrentes deste instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
            </p>

            <h2>11. Contato</h2>
            <p>
              Dúvidas sobre estes termos? Entre em contato: <a href="mailto:contato@coutsolutions.com.br">contato@coutsolutions.com.br</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
